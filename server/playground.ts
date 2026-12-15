import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import type { Plugin } from 'vite'

// All paths in the public build are relative. Its host needs no Node or CLI.
export function playgroundFiles(): Plugin {
  return {
    name: 'sculta-static-site',
    apply: 'build',
    generateBundle() {
      let ref = 'main'
      try {
        ref = execFileSync('git', ['rev-parse', 'HEAD'], {
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        }).trim()
      } catch {}
      const repo = 'https://github.com/SakuraChiyo0v0/sculta-studio'
      const source = repo + '/tree/' + ref
      const notice = [
        'Sculta Studio • GPL-3.0-or-later',
        'Copyright © 2026 SakuraChiyo0v0 and contributors',
        'Source: ' + source,
        'Sculta engine: https://github.com/wrong-nebula/sculta',
        readFileSync('LICENSE', 'utf8'),
      ]
      for (const name of [
        'sculta-3d',
        'three',
        'react',
        'react-dom',
        'scheduler',
        'lucide-react',
        'idb',
      ]) {
        const dir = 'node_modules/' + name + '/'
        const { version, license } = JSON.parse(readFileSync(dir + 'package.json', 'utf8'))
        notice.push(
          '--- ' + name + ' ' + version + ' (' + license + ') ---',
          readFileSync(dir + 'LICENSE', 'utf8'),
        )
      }
      this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notice.join('\n\n') })
      this.emitFile({ type: 'asset', fileName: '.nojekyll', source: '' })
      this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ ref, source }) })
    },
  }
}
