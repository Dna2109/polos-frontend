import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Cuando TensorFlow busque @mediapipe/pose, usará nuestro archivo corregido
      '@mediapipe/pose': path.resolve(__dirname, './src/fixes/mediapipe-pose-fix.js')
    }
  },
  optimizeDeps: {
    // Quitamos la exclusión para que Vite procese el alias correctamente
    include: [
      '@tensorflow/tfjs',
      '@tensorflow-models/pose-detection'
    ]
  }
})