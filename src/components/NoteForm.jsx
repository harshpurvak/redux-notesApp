import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addNote } from '../features/notesSlice'

function NoteForm() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    category: 'Personal',
    content: '',
  })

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
      addNote({
        title: formData.title.trim(),
        category: formData.category,
        content: formData.content.trim(),
      }),
    )

    setFormData({ title: '', category: 'Personal', content: '' })
    navigate('/')
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-950">Add Note</h2>
      <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-medium text-slate-700" htmlFor="title">
            Title
          </label>
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            id="title"
            name="title"
            onChange={handleChange}
            placeholder="Redux learning notes"
            value={formData.title}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700" htmlFor="category">
            Category
          </label>
          <select
            className="mt-1 w-full bg-black text-amber-200 rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            id="category"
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
          <label className="text-sm font-medium text-slate-700" htmlFor="content">
            Detail Data
          </label>
          <textarea
            className="mt-1 min-h-36 w-full resize-y rounded-md border border-slate-300 px-3 py-2 text-slate-950 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            id="content"
            name="content"
            onChange={handleChange}
            placeholder="Write the full note detail here..."
            value={formData.content}
          />
        </div>

        <button
          className="w-full rounded-md bg-slate-950 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800"
          type="submit"
        >
          Save Note
        </button>
      </form>
    </section>
  )
}

export default NoteForm
