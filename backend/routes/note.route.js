import express, { Router } from "express"
import { createNote, DeleteNotes, getNotes, updateNotes } from "../controller/note.controller.js"

const router = Router()

router.post('/create-note',createNote)
router.get("/get-notes",getNotes)
router.put("/update-note/:id", updateNotes)
router.delete("/delete-note/:id", DeleteNotes)

export default router