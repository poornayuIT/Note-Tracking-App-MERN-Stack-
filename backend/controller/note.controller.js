import Note from "../models/note.model.js"

//Create Note
export const createNote = async(req, res) => {
    try 
    {
        const {title,content} = req.body
        if(!title || !content)
        {
            return res.status(400).json({message:"Title or Content is missing"})
        }
        const newNote = new Note({title,content})
        await newNote.save()
        return res.status(201).json(newNote)

    } 
    catch(error)
    {
        res.status(500).json({message:error.message})
    }
}

//read Notes
export const getNotes = async (req,res) =>{
    try 
    {
        const notes = await Note.find().sort({createdAt: - 1})
        return res.status(200).json(notes)
    }
    catch(error)
    {
        res.status(500).json({message:error.message})       
    }
}

//Update Notes
export const updateNotes = async(req,res) =>{
    try 
    {
        const {title,content} = req.body
        const updatedNotes = await Note.findByIdAndUpdate(req.params.id , {title,content} , {new:true})
        if(!updatedNotes)
        {
            return res.status(404).json({message:"No Changes Found"})
        }
        return res.status(200).json(updatedNotes)


    } catch(error)
    {
        res.status(500).json({message:error.message})      
    }
}

//Delete Notes
export const DeleteNotes = async (req,res) =>{
    try
    {
        const deletedNote = await Note.findByIdAndDelete(req.params.id)
        if(!deletedNote)
        {
            return res.status(404).json({message: "No Note Found"})
        }
        return res.status(200).json({message:"note deleted successfully"})

    }catch(error)
    {
        res.status(500).json({message:error.message})      
    }
}