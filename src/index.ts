import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import authorRoute from "./route/author.ts"

const app = new Hono()

app.route("/authors",authorRoute)

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
