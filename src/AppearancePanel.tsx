import { useRef, type CSSProperties } from 'react'
import { Check, Sun, Moon, Sunrise, CloudSun, RotateCcw, Palette } from 'lucide-react'
import { daylight, lights, materials, presetLighting, type Lighting, type Preset } from './appearance'
import type { Change } from './scene'
import './appearance.css'

type Relight = (settings: Lighting, preview?: boolean) => void
const symbols = { daylight: Sun, sunset: Sunrise, studio: CloudSun, dusk: Moon }

export function MaterialPicker({ value, apply }: { value: Change; apply: (v: Change) => void }) {
  return (
    <div className="material-picks" aria-label="材质预设">
      {materials.map(({ name, color, rough, metal }) => {
        const active = color === value.color && value.rough === rough && value.metal === metal
        return (
          <button
            key={name}
            aria-pressed={active}
            title={name}
            aria-label={'应用' + name + '材质'}
            type="button"
            onClick={() => apply({ ...value, color, rough, metal })}
          >
            <i
              className={metal > 0.5 ? 'metal' : rough > 0.7 ? 'matte' : 'glazed'}
              style={{ '--pigment': color } as CSSProperties}
            />
            <span>{name}</span>
          </button>
        )
      })}
    </div>
  )
}

function LightSlider({
  label,
  min,
  max,
  step,
  value,
  change,
}: {
  label: string
  min: number
  max: number
  step: number
  value: number
  change: (n: number, preview: boolean) => void
}) {
  const editing = useRef(false)
  function finish(input: HTMLInputElement) {
    if (!editing.current) return
    editing.current = false
    change(input.valueAsNumber, false)
  }
  return (
    <label className="slider">
      <span>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        style={{ '--value': ((value - min) * 100) / (max - min) + '%' } as CSSProperties}
        onChange={(e) => {
          editing.current = true
          change(e.currentTarget.valueAsNumber, true)
        }}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerUp={(e) => finish(e.currentTarget)}
        onPointerCancel={(e) => finish(e.currentTarget)}
        onKeyUp={(e) => finish(e.currentTarget)}
        onBlur={(e) => finish(e.currentTarget)}
      />
      <output>{step === 1 ? value + '°' : value.toFixed(2)}</output>
    </label>
  )
}

export function AppearancePanel({ value, change }: { value: Lighting; change: Relight }) {
  const tone = lights[value.preset]
  return (
    <div className="lighting">
      <section className="section">
        <div className="section-head">
          <b>光照预设</b>
          <button className="icon" title="重置环境" onClick={() => change(daylight)}>
            <RotateCcw />
          </button>
        </div>
        <div className="light-picks">
          {(Object.keys(lights) as Preset[]).map((k) => {
            const light = lights[k],
              Icon = symbols[k]
            return (
              <button
                key={k}
                className={'tone tone-' + k}
                aria-pressed={value.preset === k}
                onClick={() => change(presetLighting(k))}
              >
                <span className="sky">
                  <Icon />
                </span>
                <span>
                  {light.name}
                  {value.preset === k && <Check />}
                </span>
              </button>
            )
          })}
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <b>灯光</b>
        </div>
        <LightSlider
          label="曝光"
          min={0.3}
          max={2.5}
          step={0.01}
          value={value.exposure}
          change={(exposure, tmp) => change({ ...value, exposure }, tmp)}
        />
        <LightSlider
          label="方位角"
          min={-180}
          max={180}
          step={1}
          value={value.angle}
          change={(angle, tmp) => change({ ...value, angle }, tmp)}
        />
        <LightSlider
          label="高度角"
          min={10}
          max={85}
          step={1}
          value={value.height}
          change={(height, tmp) => change({ ...value, height }, tmp)}
        />
        <button
          className="shadow-switch"
          role="switch"
          aria-checked={value.shadows}
          onClick={() => change({ ...value, shadows: !value.shadows })}
        >
          投射阴影
          <i />
        </button>
      </section>
      <section className="section">
        <div className="section-head">
          <b>背景</b>
          <button
            className="icon"
            title="恢复预设背景"
            disabled={!value.background}
            onClick={() => change({ ...value, background: undefined })}
          >
            <RotateCcw />
          </button>
        </div>
        <label className="colorfield">
          <span
            className="picker"
            style={{
              background: value.background || 'linear-gradient(' + tone.top + ',' + tone.base + ')',
            }}
          >
            <input
              type="color"
              aria-label="背景颜色"
              value={value.background || tone.base}
              onChange={(e) => change({ ...value, background: e.target.value })}
            />
          </span>
          <span>{value.background?.toUpperCase() || '跟随预设'}</span>
          <Palette />
        </label>
        <p>光照和背景保存在 Studio 项目中，可导出为图片。模型文件仅保留几何与支持的材质。</p>
      </section>
    </div>
  )
}
