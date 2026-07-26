import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { updateNote } from '../features/notesSlice'

function NoteEditPage() {
  const { noteId } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const note = useSelector((state) => state.notes.notes.find((item) => item.id === noteId))
  const [formData, setFormData] = useState({
    title: note?.title ?? '',
    category: note?.category ?? 'Personal',
    content: note?.content ?? '',
  })

  if (!note) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-950">Note not found</h2>
        <p className="mt-3 text-slate-600">This note cannot be edited because it does not exist.</p>
        <Link
          className="mt-6 inline-flex rounded-md bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-slate-800"
          to="/"
        >
          Back to notes
        </Link>
      </section>
    )
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.title.trim() || !formData.content.trim()) {
      return
    }

    dispatch(
      updateNote({
        id: note.id,
        title: formData.title.trim(),
        category: formData.category,
        content: formData.content.trim(),
      }),
    )
    navigate(`/notes/${note.id}`)
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">Edit Note</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950">Update your note</h2>
        </div>
        <Link className="text-sm font-semibold text-sky-700 hover:text-sky-900" to={`/notes/${note.id}`}>
          Cancel
        </Link>
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-medium text-slate-700" htmlFor="edit-title">
            Title
          </label>
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            id="edit-title"
            name="title"
            onChange={handleChange}
            value={formData.title}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700" htmlFor="edit-category">
            Category
          </label>
          <select
            className="mt-1 w-full rounded-md background-color border border-slate-300 px-3 py-2 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 ;"
            id="edit-category"
            name="category"
            onChange={handleChange}
            value={formData.category}
          >
            <option>Personal</option>
            <option>Learning</option>
            <option>Work</option>
            <option>Ideas</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700" htmlFor="edit-content">
            Detail Data
          </label>
          <textarea
            className="mt-1 min-h-48 w-full resize-y rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            id="edit-content"
            name="content"
            onChange={handleChange}
            value={formData.content}
          />
        </div>

        <button
          className="w-full rounded-md bg-slate-950 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800 sm:w-auto"
          type="submit"
        >
          Save Changes
        </button>
      </form>
    </section>
  )
}

export default NoteEditPage
