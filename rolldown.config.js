import { defineConfig } from 'rolldown'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  input: 'src/index.ts',
  output: {
    file: 'dist/index.js',
    format: 'esm',
    minify: true,
  },
  plugins: [
    visualizer({ filename: 'dist/bundle-analysis.html' }),
  ],
})
