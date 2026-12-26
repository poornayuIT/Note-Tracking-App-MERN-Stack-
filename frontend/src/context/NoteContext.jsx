import React, { useState, useEffect, createContext } from "react"
import Backend_URL from "../api/url"

export const NoteContext = createContext()

export const NoteProvider = ({ children }) => {
    const [notes, setNotes] = useState([])
    const [loading, setLoading] = useState(true)

    //fetch all notes 
    const getNotes = async () => {
        setLoading(true)
        try {
            const response = await Backend_URL.get("/get-notes")
            setNotes(response.data)
        } catch (error) {
            console.error("Error while fetching:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() =>{
        getNotes()
    },[])

    //Create Note
    const createNote = async (note) => {
        const res = await Backend_URL.post("/create-note", note)
        // prepend the new note to the list
        setNotes((prev) => [res.data, ...prev])
    }

    //Update Note
    const updateNote = async (id, updateNoteData) => {
        const res = await Backend_URL.put(`/update-note/${id}`, updateNoteData)
        setNotes((prev) => prev.map((note) => (note._id === id ? res.data : note)))
    }

    //Delete Note
    const deleteNote = async (id) => {
        await Backend_URL.delete(`/delete-note/${id}`)
        setNotes((prev) => prev.filter((note) => note._id !== id))
    }

    return (
        <NoteContext.Provider value={{ notes, loading, createNote, deleteNote, updateNote }}>
            {children}
        </NoteContext.Provider>
    )

}