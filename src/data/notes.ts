import { getNotebook } from '@/data/notebooks'
import mockNotes from '@/data/notes.mock.json'

export type Note = {
  slug: string
  title: string
  excerpt: string
  clusterColor?: string
}

export const getNotes = async (notebookSlug: string) => {
  const notebook = await getNotebook(notebookSlug)

  // Mock JSON is already sorted by last update, the way the API will return it
  return mockNotes
    .filter((note) => note.notebookSlug === notebookSlug)
    .map(({ slug, title, excerpt, clusterSlugs }) => ({
      slug,
      title,
      excerpt,
      clusterColor: notebook?.clusters.find((cluster) => cluster.slug === clusterSlugs[0])?.color,
    }))
}
