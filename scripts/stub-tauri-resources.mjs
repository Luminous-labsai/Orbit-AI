// The Tauri build script validates resources, externalBin, icons and
// frontendDist exist. Create stubs so a compile-only run succeeds in CI, where
// none of them are built.
//
// Node rather than shell because a stock Windows box has neither `bash` nor
// `sh` on PATH -- a default Git for Windows install puts only `Git\cmd` there,
// which is `git.exe` alone. Every caller already needs `node`, and this uses
// only builtins, so it also runs before `yarn install` has produced a
// node_modules (which is the state the rust-check workflow calls it in).
import { execFileSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

// Resolved against the repo root, not the caller's cwd: the callers are a
// package.json script, a Makefile recipe, two workflows and rust-coverage.sh,
// and not all of them pin where they run from. (import.meta.dirname would say
// this more directly, but it needs Node 20.11 and CI only asks for 20.)
const repoRoot = fileURLToPath(new URL('..', import.meta.url))
const path = (...parts) => join(repoRoot, ...parts)

// Every stub is guarded so we never clobber a real local build or churn the
// cargo:rerun-if-changed stamps these paths emit.
function touch(target) {
  if (!existsSync(target)) writeFileSync(target, '')
}

const triple = execFileSync('rustc', ['-vV'], { encoding: 'utf8' })
  .split('\n')
  .find((line) => line.startsWith('host:'))
  .slice('host:'.length)
  .trim()

for (const dir of [
  'src-tauri/resources/bin',
  'src-tauri/icons',
  'src-tauri/icons-macos',
  'src-tauri/icons-windows',
  'web-app/dist',
]) {
  mkdirSync(path(dir), { recursive: true })
}

touch(path('src-tauri/resources/LICENSE'))
touch(path('web-app/dist/index.html'))

// Only shared sidecars are stubbed here; local inference engines are not bundled.

// Icons are gitignored; generate_context!() requires them at compile time
for (const icon of [
  'icons/32x32.png',
  'icons/128x128.png',
  'icons/128x128@2x.png',
  'icons-macos/icon.icns',
  'icons-windows/icon.ico',
]) {
  const target = path('src-tauri', icon)
  if (!existsSync(target)) copyFileSync(path('src-tauri/icons/icon.png'), target)
}
