import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { lights, daylight, type Lighting, sameLighting } from './appearance'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'
import { units, type Result } from './engine/compile'
import { type Change, type Part, type Design, type Vec, num } from './scene'

export type Tool = 'select' | 'translate' | 'rotate' | 'scale'
export type CameraPose = 'iso' | 'front' | 'top' | 'right'
const directions = {
  iso: [0.87, -1.53, 0.85],
  front: [0, -1, 0.00001],
  top: [0, -0.0001, 1],
  right: [1, 0, 0.00001],
}
type Mesh = T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>
type Callbacks = {
  pick: (name: string) => void
  move: (name: string, next: Change, final: boolean) => void
}
type Item = { parent: T.Group; part: Part; meshes: Mesh[]; base: T.MeshStandardMaterial[] }
export function release(model: T.Object3D) {
  model.traverse((o) => {
    if (o instanceof T.Mesh || o instanceof T.Line) {
      o.geometry?.dispose()
      for (const m of [o.material].flat()) {
        m?.dispose()
      }
    }
  })
}
const vec = (p: T.Vector3) => p.toArray().map(num) as Vec
const rotation = new T.Matrix4().makeRotationX(Math.PI / 2)
export async function decode(result: Result) {
  const gltf = await new GLTFLoader().parseAsync(result.bytes.buffer, '')
  const scene = gltf.scene
  scene.updateMatrixWorld(true)
  const factor = 1 / units[result.unit]
  const items = new Map<string, Item>()
  const bounds = new T.Box3()
  const conversion = new T.Matrix4().makeScale(factor, factor, factor).multiply(rotation)
  for (const [idx, node] of gltf.parser.json.nodes.entries()) {
    if (node.mesh == null) continue
    const obj = (await gltf.parser.getDependency('node', idx)) as T.Object3D
    const id = node.name
    if (
      typeof id !== 'string' ||
      !Object.hasOwn(result.parts, id) ||
      Object.hasOwn(Object.prototype, id) ||
      items.has(id)
    )
      throw Error('请使用名称唯一的普通部件，暂不支持 inst 实例或保留名称：' + String(id))
    const parent = new T.Group()
    const meshes: Mesh[] = []
    const box = new T.Box3()
    obj.traverse((m) => {
      if (!(m instanceof T.Mesh)) return
      const world = new T.Matrix4().multiplyMatrices(conversion, m.matrixWorld)
      const geo = m.geometry.clone().applyMatrix4(world)
      geo.computeBoundingBox()
      box.union(geo.boundingBox!)
      const mesh: Mesh = new T.Mesh(geo, m.material.clone())
      mesh.castShadow = !mesh.material.transparent
      mesh.receiveShadow = true
      mesh.userData.id = id
      if (mesh.material.transparent) mesh.material.depthWrite = false
      meshes.push(mesh)
      parent.add(mesh)
    })
    if (!meshes.length) throw Error('无法读取部件 ' + id)
    bounds.union(box)
    const center = box.getCenter(new T.Vector3())
    meshes.forEach((m) => m.geometry.translate(-center.x, -center.y, -center.z))
    parent.position.copy(center)
    parent.rotation.order = 'ZYX'
    const mat = meshes[0].material,
      stat = result.parts[id]
    const groups: string[] = []
    for (let p = obj.parent; p && p !== scene; p = p.parent) if (p.name) groups.unshift(p.name)
    const part: Part = {
      id,
      group: groups.join('/') || 'Scene',
      position: stat
        ? (stat.bbox_min.map((v, i) => num((v + stat.bbox_max[i]) * 0.5)) as Vec)
        : vec(center),
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      color: '#' + mat.color.getHexString(),
      metal: num(mat.metalness),
      rough: num(mat.roughness),
      triangles:
        stat?.tris ??
        meshes.reduce(
          (acc, m) => acc + (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3,
          0,
        ),
      vertices: stat?.verts ?? meshes.reduce((acc, m) => acc + m.geometry.attributes.position.count, 0),
      size: stat?.size ?? vec(box.getSize(new T.Vector3())),
    }
    items.set(id, { parent, meshes, part, base: meshes.map((m) => m.material.clone()) })
  }
  release(scene)
  if (!items.size || items.size !== Object.keys(result.parts).length)
    throw Error('部分部件未生成可编辑的网格')
  return {
    items,
    bounds,
    parts: [...items.values()].map((t) => t.part),
    unit: result.unit,
    time: result.time,
    warnings: result.warnings,
  }
}
export type Model = Awaited<ReturnType<typeof decode>>
export class Viewport {
  scene = new T.Scene()
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 1000)
  renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  controls: OrbitControls
  transform: TransformControls
  items = new Map<string, Item>()
  private meshes: Mesh[] = []
  private selected = ''
  private tool: Tool = 'select'
  private grid: T.GridHelper | undefined
  private ground = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.ShadowMaterial({ opacity: 0.17, color: 0x483927 }),
  )
  private sky = new T.HemisphereLight()
  private reflection?: T.WebGLRenderTarget
  private lighting = daylight
  private key = new T.DirectionalLight(0xffead1, 2.25)
  private fill = new T.DirectionalLight(0xfff6e5, 0.79)
  private bounds = new T.Box3()
  private extent = 10
  private id = 0
  private active = false
  private outline = new T.Group()
  private visibleGrid = true
  private center = new T.Vector3()
  private resize: ResizeObserver
  private click?: [number, number]
  private captured?: Change
  private cb: Callbacks
  private moving = false
  constructor(
    private el: HTMLElement,
    cb: Callbacks,
  ) {
    this.cb = cb
    const { camera, renderer: r, scene } = this,
      canvas = r.domElement
    r.setPixelRatio(Math.min(2, Math.max(1.25, window.devicePixelRatio)))
    r.toneMapping = T.ACESFilmicToneMapping
    r.toneMappingExposure = 1.04
    r.shadowMap.enabled = true
    r.shadowMap.type = T.PCFSoftShadowMap
    r.shadowMap.autoUpdate = false
    canvas.setAttribute('aria-label', '三维场景')
    el.prepend(canvas)
    camera.up.set(0, 0, 1)
    camera.position.set(8, -14, 9)
    this.controls = new OrbitControls(camera, canvas)
    this.controls.minZoom = 0.08
    this.controls.maxZoom = 80
    this.controls.zoomToCursor = true
    this.controls.addEventListener('change', () => {
      this.camera.updateMatrixWorld()
      this.frame()
    })
    this.transform = new TransformControls(camera, canvas)
    this.transform.setSpace('world')
    this.transform.setSize(0.86)
    this.transform.addEventListener('dragging-changed', (event) => {
      this.controls.enabled = !event.value
      if (event.value) {
        this.moving = true
        this.click = undefined
      }
    })
    this.transform.addEventListener('objectChange', () => this.onMove(false))
    this.transform.addEventListener('mouseUp', () => this.onMove(true))
    this.transform.addEventListener('change', this.frame)
    scene.add(this.transform.getHelper())
    // A small studio reflection map is generated locally and shared by all
    // materials. Metals otherwise reflect only the two small direct lights.
    if (r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float')) {
      const room = new RoomEnvironment()
      const pmrem = new T.PMREMGenerator(r)
      try {
        this.reflection = pmrem.fromScene(room, 0.025, 0.1, 100, { size: 128 })
        scene.environment = this.reflection.texture
        scene.environmentRotation.x = Math.PI / 2
      } finally {
        room.dispose()
        pmrem.dispose()
      }
    }
    this.key.castShadow = true
    this.key.shadow.mapSize.set(2048, 2048)
    this.key.shadow.bias = -0.00012
    scene.add(this.sky, this.key, this.key.target, this.fill, this.fill.target)
    this.ground.receiveShadow = true
    scene.add(this.ground)
    canvas.addEventListener('pointerdown', this.begin)
    canvas.addEventListener('pointerup', this.end)
    canvas.addEventListener('dblclick', this.dbl)
    this.resize = new ResizeObserver(() => this.layout())
    this.resize.observe(el)
    this.layout()
  }
  private begin = (e: PointerEvent) => {
    this.click = e.button === 0 && !this.transform.dragging ? [e.clientX, e.clientY] : undefined
  }
  private end = (e: PointerEvent) => {
    if (!this.click || Math.hypot(e.clientX - this.click[0], e.clientY - this.click[1]) > 4) return
    this.click = undefined
    const rect = this.renderer.domElement.getBoundingClientRect()
    const pointer = new T.Vector2(
      (2 * (e.clientX - rect.x)) / rect.width - 1,
      1 - (2 * (e.clientY - rect.y)) / rect.height,
    )
    // Picking can run between a camera reset and the next animation frame.
    this.camera.updateMatrixWorld()
    this.scene.updateMatrixWorld()
    const ray = new T.Raycaster()
    ray.setFromCamera(pointer, this.camera)
    const picked = ray.intersectObjects(this.meshes, false).find((i) => i.object.parent?.visible)
    this.cb.pick(picked?.object.userData.id || '')
  }
  private dbl = () => this.focus(this.selected)
  private onMove(final: boolean) {
    const item = this.items.get(this.selected)
    if (!item || !this.captured) return
    const o = item.parent
    o.scale.clampScalar(0.001, 1e4)
    const value = {
      ...this.captured,
      position: vec(o.position),
      scale: vec(o.scale),
      rotation: [o.rotation.x, o.rotation.y, o.rotation.z].map((v) =>
        num(T.MathUtils.radToDeg(v)),
      ) as Vec,
    }
    this.renderer.shadowMap.needsUpdate = true
    if (final) this.moving = false
    this.cb.move(this.selected, value, final)
    this.frame()
  }
  private layout() {
    const w = this.el.clientWidth,
      h = this.el.clientHeight
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    const aspect = w / h
    const bottom = parseFloat(getComputedStyle(this.el).getPropertyValue('--bottom'))
    const top = h > 500 ? 65 : 52
    const half = ((this.extent / 2) * h) / Math.max(1, Math.min(w, (h - bottom - top) * 1.26))
    this.camera.setViewOffset(w, h, 0, (bottom - top) / 2 + Math.min(w, h) * 0.04, w, h)
    Object.assign(this.camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half })
    this.camera.updateProjectionMatrix()
    this.frame()
  }
  frame = () => {
    if (this.id) return
    this.id = requestAnimationFrame(() => {
      this.id = 0
      this.renderer.render(this.scene, this.camera)
      const axes = [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ].map((a) => new T.Vector3(...a).transformDirection(this.camera.matrixWorldInverse))
      axes.forEach((a, i) => {
        const node = this.el.querySelector<HTMLElement>('[data-axis="' + i + '"]')
        if (!node) return
        const x = a.x * 34,
          y = -a.y * 34
        node.style.transform = 'translate(' + x + 'px,' + y + 'px)'
        node.style.zIndex = String(Math.round(100 + a.z * 100))
        const line = node.firstElementChild as HTMLElement
        line.style.width = Math.hypot(x, y) + 'px'
        line.style.transform = 'rotate(' + Math.atan2(-y, -x) + 'rad)'
      })
    })
  }
  private clearSelection() {
    this.transform.detach()
    this.outline.removeFromParent()
    release(this.outline)
    this.outline.clear()
  }
  setModel(model: Model, reset: boolean) {
    this.clearSelection()
    this.selected = ''
    for (const item of this.items.values()) {
      item.parent.removeFromParent()
      release(item.parent)
      item.base.forEach((m) => m.dispose())
    }
    this.items = model.items
    this.meshes = [...this.items.values()].flatMap((t) => t.meshes)
    this.items.forEach((o) => this.scene.add(o.parent))
    this.bounds = model.bounds
    const size = this.bounds.getSize(new T.Vector3()),
      center = this.bounds.getCenter(new T.Vector3())
    const len = Math.max(0.0001, size.length())
    if (
      !this.active ||
      reset ||
      len > this.extent * 1.7 ||
      len < this.extent * 0.5 ||
      this.center.distanceTo(center) > len
    ) {
      reset = true
    }
    if (!this.active || reset) {
      this.extent = len * 0.99
      this.center.copy(center)
      this.camera.near = len * 0.001
      this.camera.far = len * 250
      this.layout()
      this.view('iso')
      this.active = true
    }
    const floorZ = this.bounds.min.z - 0.0007 * len
    this.ground.position.set(center.x, center.y, floorZ)
    this.ground.scale.setScalar(len * 40)
    if (this.grid) {
      this.scene.remove(this.grid)
      this.grid.dispose()
    }
    const step = 10 ** Math.floor(Math.log10(len / 10))
    const cell = len / step > 37 ? step * 5 : len / step > 18 ? step * 2 : step
    this.grid = new T.GridHelper(cell * 200, 200, 0xa4acc1, 0xc4cad9)
    this.grid.rotation.x = Math.PI / 2
    this.grid.position.z = floorZ - 0.0002 * len
    this.grid.material.transparent = true
    this.grid.material.opacity = 0.29
    this.grid.material.depthWrite = false
    this.grid.visible = this.visibleGrid
    this.scene.add(this.grid)
    this.illuminate(this.lighting)
  }
  private illuminate(value: Lighting) {
    const { preset, angle, height, exposure, shadows, background } = value
    const tone = lights[preset]
    const center = this.bounds.getCenter(new T.Vector3())
    const len = Math.max(0.0001, this.bounds.getSize(new T.Vector3()).length())
    const a = T.MathUtils.degToRad(angle),
      elev = T.MathUtils.degToRad(height)
    this.lighting = value
    this.el.style.background =
      background || 'linear-gradient(180deg, ' + tone.top + ', ' + tone.base + ')'
    this.el.classList.toggle(
      'dark-backdrop',
      background
        ? new T.Color(background).getHSL({ h: 0, s: 0, l: 0 }, T.SRGBColorSpace).l < 0.47
        : preset === 'dusk',
    )
    this.scene.environmentIntensity = tone.reflection
    this.scene.environmentRotation.z = a
    this.renderer.toneMappingExposure = exposure
    this.sky.color.setHex(tone.sky)
    this.sky.groundColor.setHex(tone.bounce)
    this.sky.intensity = tone.ambient + (this.reflection ? 0 : tone.reflection)
    this.key.color.setHex(tone.sun)
    this.key.intensity = tone.key
    this.key.castShadow = shadows
    this.fill.color.setHex(tone.fill)
    this.fill.intensity = tone.rim
    this.ground.visible = shadows
    this.ground.material.color.set(tone.shadow)
    this.ground.material.opacity = tone.opacity
    this.key.target.position.copy(center)
    this.fill.target.position.copy(center)
    this.key.position
      .set(Math.sin(a) * Math.cos(elev), -Math.cos(a) * Math.cos(elev), Math.sin(elev))
      .multiplyScalar(len * 2.3)
      .add(center)
    this.fill.position
      .set(-Math.sin(a - 0.53), Math.cos(a - 0.53), 0.48)
      .multiplyScalar(len)
      .add(center)
    Object.assign(this.key.shadow.camera, {
      left: -len * 0.6,
      right: len * 0.6,
      top: len * 0.6,
      bottom: -len * 0.6,
      near: 0.01 * len,
      far: len * 5,
    })
    this.key.shadow.camera.updateProjectionMatrix()
    this.key.shadow.normalBias = len * 0.00051
    this.renderer.shadowMap.needsUpdate = true
    this.frame()
  }
  view(pose: CameraPose) {
    this.controls.target.copy(this.center)
    this.camera.position
      .copy(this.center)
      .addScaledVector(new T.Vector3(...directions[pose]).normalize(), this.extent * 3)
    this.camera.zoom = 1
    this.camera.updateProjectionMatrix()
    this.controls.update()
    this.frame()
  }
  focus(id: string) {
    const o = this.items.get(id)
    if (!o) {
      this.view('iso')
      return
    }
    const offset = this.camera.position.clone().sub(this.controls.target)
    this.controls.target.copy(o.parent.position)
    this.camera.position.copy(o.parent.position).add(offset)
    this.camera.zoom = T.MathUtils.clamp(
      this.extent / (new T.Vector3(...o.part.size).multiply(o.parent.scale).length() * 1.35),
      0.1,
      60,
    )
    this.camera.updateProjectionMatrix()
    this.controls.update()
    this.frame()
  }
  // Render without editor chrome. Use an independent orthographic camera
  // so saved covers include every visible part even when the user is zoomed in.
  private photograph(width: number, height: number, transparent = false, large = false) {
    const r = this.renderer
    const size = r.getSize(new T.Vector2())
    const ratio = r.getPixelRatio()
    const hidden = [
      this.grid,
      this.outline,
      this.transform.getHelper(),
      ...(transparent ? [this.ground] : []),
    ].filter((o) => o !== undefined)
    const visible = hidden.map((o) => o.visible)
    if (!this.meshes.some((m) => m.parent?.visible)) throw Error('请先显示至少一个部件')
    const image = document.createElement('canvas')
    image.width = width
    image.height = height
    const ctx = image.getContext('2d')!
    const camera = this.camera.clone()
    camera.clearViewOffset()
    const aspect = width / height
    try {
      hidden.forEach((o) => (o.visible = false))
      this.scene.updateMatrixWorld()
      // Fit in camera space. A transformed local box avoids inspecting every vertex.
      const bounds = new T.Box3()
      const local = new T.Matrix4()
      camera.updateMatrixWorld()
      for (const mesh of this.meshes) {
        if (!mesh.parent?.visible) continue
        if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
        local.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld)
        bounds.union(mesh.geometry.boundingBox!.clone().applyMatrix4(local))
      }
      const frame = bounds.getSize(new T.Vector3())
      const half = Math.max(frame.x / aspect, frame.y, 0.00001) * 0.565
      const center = bounds.getCenter(new T.Vector3()).applyMatrix4(camera.matrixWorld)
      const len = Math.max(frame.length(), 0.0001)
      camera.position.copy(center).addScaledVector(camera.getWorldDirection(new T.Vector3()), -len * 3)
      const screenAspect = large ? aspect : size.x / size.y
      const vertical = half * Math.max(1, aspect / screenAspect)
      Object.assign(camera, {
        zoom: 1,
        near: len * 0.001,
        far: len * 100,
        top: vertical,
        bottom: -vertical,
        left: -vertical * screenAspect,
        right: vertical * screenAspect,
      })
      camera.updateProjectionMatrix()
      if (large) {
        r.setPixelRatio(1)
        r.setSize(width, height, false)
      }
      r.render(this.scene, camera)
      const source = r.domElement
      const cropW = Math.min(source.width, source.height * aspect)
      const cropH = cropW / aspect
      if (!transparent) {
        const gradient = ctx.createLinearGradient(0, 0, 0, height)
        const { preset, background } = this.lighting
        gradient.addColorStop(0, background || lights[preset].top)
        gradient.addColorStop(1, background || lights[preset].base)
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, width, height)
      }
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(
        source,
        (source.width - cropW) / 2,
        (source.height - cropH) / 2,
        cropW,
        cropH,
        0,
        0,
        width,
        height,
      )
      return image
    } finally {
      hidden.forEach((o, i) => (o.visible = visible[i]))
      if (large) {
        r.setSize(size.x, size.y, false)
        r.setPixelRatio(ratio)
      }
      r.render(this.scene, this.camera)
    }
  }
  reference() {
    return this.photograph(1280, 960, false, true)
  }
  cover() {
    return this.photograph(320, 210).toDataURL('image/webp', 0.85)
  }
  png(transparent = false) {
    const canvas = this.photograph(2400, 1800, transparent, true)
    return new Promise<Blob>((resolve, reject) =>
      canvas.toBlob((blob) => {
        if (blob) resolve(blob)
        else reject(Error('当前浏览器无法生成 PNG'))
      }, 'image/png'),
    )
  }
  sync(doc: Design, id: string, tool: Tool, grid: boolean) {
    if (this.moving) return
    if (!sameLighting(this.lighting, doc.lighting ?? daylight)) this.illuminate(doc.lighting ?? daylight)
    const select = this.items.get(id)
    const target = select && !doc.hidden.includes(id) ? id : ''
    const changed = target !== this.selected || this.tool !== tool
    if (changed) this.clearSelection()
    this.tool = tool
    this.selected = target
    this.visibleGrid = grid
    if (this.grid) this.grid.visible = grid
    for (const { part, parent, base, meshes } of this.items.values()) {
      const value = doc.edits[part.id] ?? part
      parent.position.fromArray(value.position)
      parent.rotation.set(...(value.rotation.map(T.MathUtils.degToRad) as Vec), 'ZYX')
      parent.scale.fromArray(value.scale)
      parent.visible = !doc.hidden.includes(part.id)
      meshes.forEach((m, i) => {
        const edited =
          value.color !== part.color || value.metal !== part.metal || value.rough !== part.rough
        if (edited) {
          m.material.color.set(value.color)
          m.material.metalness = value.metal
          m.material.roughness = value.rough
        } else {
          m.material.color.copy(base[i].color)
          m.material.metalness = base[i].metalness
          m.material.roughness = base[i].roughness
        }
      })
      if (part.id === target) {
        this.captured = value
        if (changed) {
          meshes.forEach((m) => {
            const lines = new T.LineSegments(
              new T.EdgesGeometry(m.geometry, 34),
              new T.LineBasicMaterial({
                color: 0x5450ed,
                transparent: true,
                opacity: 0.86,
                toneMapped: false,
              }),
            )
            lines.scale.setScalar(1.0012)
            this.outline.add(lines)
          })
          parent.add(this.outline)
          if (tool !== 'select') {
            this.transform.setMode(tool)
            this.transform.attach(parent)
            this.transform.getHelper().updateMatrixWorld(true)
          }
        }
      }
    }
    this.renderer.shadowMap.needsUpdate = true
    this.frame()
  }
  dispose() {
    this.resize.disconnect()
    this.clearSelection()
    this.transform.dispose()
    this.controls.dispose()
    cancelAnimationFrame(this.id)
    this.renderer.domElement.remove()
    this.key.shadow.dispose()
    this.reflection?.dispose()
    release(this.scene)
    this.renderer.dispose()
  }
}
