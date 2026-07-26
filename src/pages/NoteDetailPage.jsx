import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteNote } from '../features/notesSlice'
import { formatDate } from '../utils/formatDate'

function NoteDetailPage() {
  const { noteId } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const note = useSelector((state) => state.notes.notes.find((item) => item.id === noteId))

  const handleDelete = () => {
    dispatch(deleteNote(noteId))
    navigate('/')
  }

  if (!note) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-slate-950">Note not found</h2>
        <p className="mt-3 text-slate-600">This dynamic route does not match a saved note.</p>
        <Link
          className="mt-6 inline-flex rounded-md bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-slate-800"
          to="/"
        >
          Back to notes
        </Link>
      </section>
    )
  }

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link className="text-sm font-semibold text-sky-700 hover:text-sky-900" to="/">
          Back to notes
        </Link>
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <Link
            className="rounded-md border border-sky-200 px-4 py-2 text-center text-sm font-semibold text-sky-700 transition hover:bg-sky-50"
            to={`/notes/${note.id}/edit`}
          >
            Edit Note
          </Link>
          <button
            className="rounded-md border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50"
            onClick={handleDelete}
            type="button"
          >
            Delete Note
          </button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="mt-2 text-3xl font-semibold text-slate-950">{note.title}</h2>
        </div>
        <span className="rounded-full bg-black px-3 py-1 text-sm font-medium text-white">
          {note.category}
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-500">{formatDate(note.createdAt)}</p>
      <p className="mt-8 whitespace-pre-wrap text-lg leading-8 text-slate-700">{note.content}</p>
    </article>
  )
}

export default NoteDetailPage
