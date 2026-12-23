import Link from 'next/link'

import { SidebarRow } from '@/components/SidebarRow'
import type { Notebook } from '@/data/notebooks'
import { ROUTES } from '@/lib/routes'

type NotebookSidebarProps = {
  notebook: Notebook
}

export const NotebookSidebar = ({ notebook }: NotebookSidebarProps) => {
  const { name, noteCount, clusters } = notebook

  return (
    <aside
      aria-label="Okruhy"
      className="flex scrollbar-none items-center gap-2.5 overflow-x-auto overscroll-x-contain border-b px-4 py-2.5 lg:w-65 lg:shrink-0 lg:flex-col lg:items-stretch lg:gap-1.5 lg:overflow-x-visible lg:border-r lg:border-b-0 lg:px-2 lg:py-3"
    >
      <h1 className="shrink-0">
        <Link
          href={ROUTES.HOME}
          aria-label={`${name}, všechny sešity`}
          className="block rounded-lg px-1 py-3 text-xs font-bold tracking-widest text-muted uppercase transition-colors hover:bg-surface-raised hover:text-foreground lg:px-2.5 lg:py-1"
        >
          {name}
        </Link>
      </h1>
      <ul className="flex gap-1.5 lg:flex-col lg:gap-px">
        <SidebarRow name="Všechny poznámky" noteCount={noteCount} isCurrent />
        <li
          aria-hidden="true"
          className="mx-1 h-5.5 w-px shrink-0 self-center bg-border lg:h-2.5 lg:bg-transparent"
        />
        {clusters.map((cluster) => (
          <SidebarRow
            key={cluster.slug}
            name={cluster.name}
            noteCount={cluster.noteCount}
            color={cluster.color}
          />
        ))}
      </ul>
    </aside>
  )
}
