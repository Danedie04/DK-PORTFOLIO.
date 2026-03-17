import { defineConfig } from 'vite'

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          gsap: ['gsap'],
          lenis: ['lenis']
        }
      }
    }
  },
  assetsInclude: ['**/*.glb', '**/*.hdr', '**/*.gltf', '**/*.pdf'],
  server: { port: 3000 }
})
