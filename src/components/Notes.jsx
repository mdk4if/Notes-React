import { useEffect, useState } from "react";

const Notes = () => {
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem("notes")
        return savedNotes ? JSON.parse(savedNotes) : []
    })
    const [title, setTitle] = useState("")
    const [body, setBody] = useState("")
    const [editId, setEditId] = useState(null)
    const [search, setSearch] = useState("")

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

    const addNotes = () => {
        if (!title.trim() || !body.trim()) {
            return
        }
        const newNote = {
            id: crypto.randomUUID(),
            title: title,
            body: body,
            date: new Date().toLocaleDateString()
        }
        setNotes([...notes, newNote])
        setTitle("")
        setBody("")
    }

    const deleteNote = (id) => {
        const updatedNotes = notes.filter(
            (note) => note.id !== id
        )
        setNotes(updatedNotes)
    }

    const editNote = (note) => {
        setTitle(note.title)
        setBody(note.body)
        setEditId(note.id)
    }

    const updateNote = () => {
        const updatedNotes = notes.map((note) => {
            if (note.id === editId) {
                return {
                    ...note,
                    title: title,
                    body: body
                }
            }
            return note
        })

        setNotes(updatedNotes)

        setTitle("")
        setBody("")
        setEditId(null)
    }

    const filteredNotes = notes.filter((note) => {
        return (
            note.title.toLowerCase().includes(search.toLowerCase()) ||
            note.body.toLowerCase().includes(search.toLowerCase())
        )

    })
    return (
        <div className="app">

            <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <section className="create">
                <h2>Create Note</h2>

                <input type="text" placeholder="Enter note heading" value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea placeholder="Write your note..." rows="3"
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                />
                <button onClick={editId ? updateNote : addNotes}>
                    {editId ? "Update Note" : "Add Note"}
                </button>
            </section>

            {/* Your Notes */}
            <div className="notes-container">
                {
                    filteredNotes.map((note) => (
                        <div>
                            <div className="noteCard" key={note.id}>
                                <h2>{note.title}</h2>
                                <p>{note.body}</p>
                                <small>{note.date}</small>
                                <button onClick={() => deleteNote(note.id)}>Delete Note</button>
                                <button onClick={() => editNote(note)}>Edit</button>
                            </div>
                        </div>


                    ))
                }
            </div>
        </div>
    );
}

export default Notes;