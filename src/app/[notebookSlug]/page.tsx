import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { getNotebook, getNotebooks } from '@/data/notebooks'

export const dynamicParams = false

export const generateStaticParams = async () => {
  const notebooks = await getNotebooks()

  return notebooks.map(({ slug }) => ({ notebookSlug: slug }))
}

const NotebookPage = async ({ params }: PageProps<'/[notebookSlug]'>) => {
  const { notebookSlug } = await params
  const notebook = await getNotebook(notebookSlug)

  if (!notebook) {
    notFound()
  }

  return (
    <Container>
      <div className="py-7 md:py-14">
        <h1 className="text-2xl font-bold tracking-tight">{notebook.name}</h1>
      </div>
    </Container>
  )
}

export default NotebookPage
