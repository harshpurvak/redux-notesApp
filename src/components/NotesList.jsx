import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { deleteNote } from '../features/notesSlice'
import { formatDate } from '../utils/formatDate'

function NotesList() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const notes = useSelector((state) => state.notes.notes)
  const hasNotes = notes.length > 0

  const handleDelete = (noteId) => {
    dispatch(deleteNote(noteId))
  }

  return (
    <section>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">
            {hasNotes ? 'Your Notes' : "What's on your mind?"}
          </h2>
        </div>
        <p className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </p>
      </div>

      {!hasNotes && (
        <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center shadow-sm sm:p-10">
          <p className="text-base font-medium text-slate-700">
            Add your first note from the form and it will appear here.
          </p>
        </div>
      )}

      {hasNotes && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {notes.map((note) => (
            <article
              className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md sm:p-5"
              key={note.id}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="break-words text-lg font-semibold text-slate-950">{note.title}</h3>
                <span className="w-fit rounded-full bg-black px-3 py-1 text-sm font-medium text-white">
                  {note.category}
                </span>
              </div>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{note.content}</p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {formatDate(note.createdAt)}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm font-semibold">
                <Link
                  className="rounded-md bg-slate-950 px-3 py-2 text-white transition hover:bg-slate-800"
                  to={`/notes/${note.id}`}
                >
                  View
                </Link>
                <button
                  className="rounded-md border border-sky-200 px-3 py-2 text-sky-700 transition hover:bg-sky-50"
                  onClick={() => navigate(`/notes/${note.id}/edit`)}
                  type="button"
                >
                  Edit
                </button>
                <button
                  className="rounded-md border border-red-200 px-3 py-2 text-red-700 transition hover:bg-red-50"
                  onClick={() => handleDelete(note.id)}
                  type="button"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default NotesList
