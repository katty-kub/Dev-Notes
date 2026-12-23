import { notFound } from 'next/navigation'

import { NotebookSidebar } from '@/components/NotebookSidebar'
import { getNotebook, getNotebooks } from '@/data/notebooks'

export const dynamicParams = false

export const generateStaticParams = async () => {
  const notebooks = await getNotebooks()

  return notebooks.map(({ slug }) => ({ notebookSlug: slug }))
}

const NotebookLayout = async ({ children, params }: LayoutProps<'/[notebookSlug]'>) => {
  const { notebookSlug } = await params
  const notebook = await getNotebook(notebookSlug)

  if (!notebook) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <NotebookSidebar notebook={notebook} />
      {children}
    </div>
  )
}

export default NotebookLayout
