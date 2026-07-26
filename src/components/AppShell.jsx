import { useMemo } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

function AppShell() {
  const notes = useSelector((state) => state.notes.notes)
  const latestNote = useMemo(() => notes[0], [notes])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <Link className="text-2xl font-bold text-slate-950" to="/">
            Notes
          </Link>
          <nav className="flex w-full flex-wrap items-center gap-3 text-sm font-semibold sm:w-auto">
            <NavLink
              className={({ isActive }) =>
                `rounded-md px-3 py-2 transition ${
                  isActive ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100'
                }`
              }
              to="/"
            >
              Home
            </NavLink>
            {latestNote && (
              <NavLink
                className={({ isActive }) =>
                  `rounded-md px-3 py-2 transition ${
                    isActive ? 'bg-slate-950 text-white' : 'text-slate-600 hover:bg-slate-100'
                  }`
                }
                to={`/notes/${latestNote.id}`}
              >
                Latest Detail
              </NavLink>
            )}
          </nav>
        </div>
      </header>

      {/* <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-5 sm:py-8">
          <p className="mt-3 max-w-3xl text-slate-600">
            Add note data through a form, display it from the Redux store, and open a detail page
            through React Router dynamic routing.
          </p>
        </div>
      </section> */}

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-5 sm:py-8">
        <Outlet />
      </div>
    </div>
  )
}

export default AppShell
