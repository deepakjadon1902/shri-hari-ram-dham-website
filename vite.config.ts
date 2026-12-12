import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createCms } from 'v0-cms'
import cmsConfig from './v0-cms.config'

const cms = createCms({ config: cmsConfig })
const roomModule = 'virtual:room-content'
const resolvedRoomModule = `\0${roomModule}`

export default defineConfig({
  plugins: [react(), {
    name: 'room-content',
    resolveId(id) { if (id === roomModule) return resolvedRoomModule },
    async load(id) {
      if (id !== resolvedRoomModule) return
      const entries = await cms.getEntries('rooms')
      const rooms = entries.map(entry => ({ slug: entry.slug, ...entry.data })).sort((a, b) => a.order - b.order)
      return `export const rooms = ${JSON.stringify(rooms)}`
    },
    configureServer(server) {
      const contentDir = resolve(process.cwd(), '.v0-cms/rooms')
      server.watcher.add(contentDir)
      server.watcher.on('all', (_event, path) => {
        if (!path.startsWith(contentDir)) return
        const module = server.moduleGraph.getModuleById(resolvedRoomModule)
        if (module) server.moduleGraph.invalidateModule(module)
        server.ws.send({ type: 'full-reload' })
      })
    },
  }],
  server: { allowedHosts: ['shri-hari-ram-dham-website-6ccd36a36e21ad35.v0.build', 'sb-3flmyznrvh2m.vercel.run', 'sb-2vm4de0qsfna.vercel.run', 'sb-1migowpbyqup.vercel.run'] },
})
