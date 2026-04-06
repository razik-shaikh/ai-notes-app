import type { Context } from "hono"
import * as service from "../services/notes.service.js"
import {
    createNoteSchema,
    updateNoteSchema,
} from "../validators/note.validator.js"

export const createNoteController = async (c: Context) => {
    try {
        const body = await c.req.json()
        const data = createNoteSchema.parse(body)

        const note = await service.createNote(data)

        return c.json(note, 201)
    } catch (error: any) {
        return c.json({ error: error.message }, 400)
    }
}

export const getAllNotesController = async (c: Context) => {
    try {
        const userId = c.req.query("userId")
        const search = c.req.query("search")

        const notes = await service.getAllNotes({ userId, search })

        return c.json(notes)
    } catch {
        return c.json({ error: "Failed to fetch notes" }, 500)
    }
}

export const getNoteByIdController = async (c: Context) => {
    try {
        const id = c.req.param("id")

        const note = await service.getNoteById(id)

        if (!note) {
            return c.json({ error: "Note not found" }, 404)
        }

        return c.json(note)
    } catch {
        return c.json({ error: "Failed to fetch note" }, 500)
    }
}

export const updateNoteController = async (c: Context) => {
    try {
        const id = c.req.param("id")
        const body = await c.req.json()
        const data = updateNoteSchema.parse(body)

        const existing = await service.getNoteById(id)
        if (!existing) {
            return c.json({ error: "Note not found" }, 404)
        }

        const note = await service.updateNote(id, data)

        return c.json(note)
    } catch (error: any) {
        return c.json({ error: error.message }, 400)
    }
}

export const deleteNoteController = async (c: Context) => {
    try {
        const id = c.req.param("id")

        const existing = await service.getNoteById(id)
        if (!existing) {
            return c.json({ error: "Note not found" }, 404)
        }

        await service.deleteNote(id)

        return c.json({ message: "Note deleted successfully" })
    } catch {
        return c.json({ error: "Failed to delete note" }, 500)
    }
}   