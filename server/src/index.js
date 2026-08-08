import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// Load server/.env explicitly (not process.cwd()/.env) so `npm run
// dev:server` and `npm start` both work regardless of which directory
// they're invoked from.
dotenv.config({ path: path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.env') })

const { createApp } = await import('./app.js')
const { seed } = await import('./db/seed.js')

seed()

const app = createApp()
const port = Number(process.env.PORT) || 4000

app.listen(port, () => {
  console.log(`SPOKE API listening on http://localhost:${port} (${process.env.NODE_ENV || 'development'})`)
})
