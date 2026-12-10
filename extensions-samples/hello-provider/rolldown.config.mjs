import { defineConfig } from 'rolldown'

// The bundle contract of a worker extension: one IIFE file that assigns the
// global `OrbitExtension` and imports nothing at runtime. The host appends it
// to the worker prelude and calls `__janBoot(OrbitExtension)`.
export default defineConfig({
  input: 'src/index.ts',
  platform: 'browser',
  output: {
    format: 'iife',
    name: 'OrbitExtension',
    file: 'dist/index.js',
  },
})
