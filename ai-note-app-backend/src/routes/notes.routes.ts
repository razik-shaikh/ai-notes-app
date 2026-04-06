import { Hono } from "hono"
import * as controller from "../controllers/notes.controller.js"

const notes = new Hono()

notes.get("/", controller.getAllNotesController)
notes.get("/:id", controller.getNoteByIdController)
notes.post("/", controller.createNoteController)
notes.put("/:id", controller.updateNoteController)
notes.delete("/:id", controller.deleteNoteController)

export default notes