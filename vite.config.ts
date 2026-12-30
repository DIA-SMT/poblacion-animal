import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), mode === 'boceto' && viteSingleFile()],
  // El boceto se manda como un único archivo que se abre con doble clic.
  build: mode === 'boceto' ? { outDir: 'dist-boceto', copyPublicDir: false } : {},
}))
