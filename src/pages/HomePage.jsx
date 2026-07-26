import NoteForm from '../components/NoteForm'
import NotesList from '../components/NotesList'
import WeatherCard from '../components/WeatherCard'

function HomePage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
      <main>
        <NotesList />
      </main>
      <aside className="grid gap-6 md:grid-cols-2 xl:block xl:space-y-6">
        <WeatherCard />
        <NoteForm />
      </aside>
    </div>
  )
}

export default HomePage
