import { NoteRow } from '@/components/NoteRow'
import { getNotes } from '@/data/notes'

const NotebookPage = async ({ params }: PageProps<'/[notebookSlug]'>) => {
  const { notebookSlug } = await params
  const notes = await getNotes(notebookSlug)

  return (
    <div className="flex min-w-0 flex-1">
      <section aria-label="Poznámky" className="min-w-0 flex-1 lg:w-85 lg:flex-none lg:border-r">
        <div className="h-12 border-b" />
        {notes.length > 0 ? (
          <ul className="px-1.5 py-1">
            {notes.map((note) => (
              <NoteRow key={note.slug} note={note} />
            ))}
          </ul>
        ) : (
          <p className="px-4 py-6 text-muted">Zatím žádné poznámky.</p>
        )}
      </section>
      <div className="hidden min-w-0 flex-1 lg:block">
        <div className="h-12 border-b" />
      </div>
    </div>
  )
}

export default NotebookPage
