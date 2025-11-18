"use client";

import { useEffect, useState } from "react";
import { addNote, getNotes, updateNote, deleteNote } from "@/app/lib/indexedDB";

export interface Note {
  id: number;
  text: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const loadNotes = async () => {
    const allNotes = await getNotes();
    setNotes(allNotes as Note[]);
  };

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      await loadNotes();
      setLoading(false);
    };

    fetch();
  }, []);

  const handleAdd = async () => {
    if (!text.trim()) return;

    setLoading(true);

    if (editId) {
      await updateNote(editId, text);
      setEditId(null);
    } else {
      await addNote(text);
    }

    setText("");
    await loadNotes();
    setLoading(false);
  };

  const handleEdit = (note: Note) => {
    setEditId(note.id);
    setText(note.text);
  };

  const handleDelete = async (id: number) => {
    setLoading(true);
    await deleteNote(id);
    await loadNotes();
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex justify-center">
      <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold mb-6 text-black text-center">
          Notes (IndexedDB)
        </h1>

        <div className="bg-white shadow-md rounded-xl p-4 mb-6 flex gap-3 items-center">
          <input
            className="border border-gray-300 p-3 rounded-lg flex-1 focus:outline-none focus:ring-1 bg-gray-50 text-black"
            placeholder="Write your note..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button
            disabled={loading}
            className={`px-5 py-3 rounded-lg text-white font-semibold shadow transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 cursor-pointer"
            }`}
            onClick={handleAdd}
          >
            {loading ? "Loading..." : editId ? "Update" : "Add"}
          </button>
        </div>

        {loading && (
          <div className="text-center text-black my-4 animate-pulse">
            Loading...
          </div>
        )}

        {!loading && notes.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">No notes yet</div>
        ) : (
          <ul className="space-y-4">
            {notes.map((note) => (
              <li
                key={note.id}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition border border-gray-200"
              >
                <div className="flex justify-between items-start">
                  <p className="text-gray-800 text-lg">{note.text}</p>

                  <div className="flex gap-3">
                    <button
                      className="text-black hover:underline cursor-pointer"
                      onClick={() => handleEdit(note)}
                    >
                      Edit
                    </button>

                    <button
                      disabled={loading}
                      className={`hover:underline ${
                        loading
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-red-600 cursor-pointer"
                      }`}
                      onClick={() => handleDelete(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
