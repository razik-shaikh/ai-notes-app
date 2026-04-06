import { Hono } from "hono"
import { serve } from "@hono/node-server"
import { cors } from "hono/cors"
import notesRoutes from "./routes/notes.routes.js"

const app = new Hono()

app.use("*", cors()) // enable CORS

app.get("/", (c) => c.text("API running successfully!"))

app.route("/notes", notesRoutes)

serve({
  fetch: app.fetch,
  port: 5000,
})

console.log("Server running on http://localhost:5000")