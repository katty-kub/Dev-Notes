import { ClusterDot } from '@/components/ClusterDot'
import type { Note } from '@/data/notes'

type NoteRowProps = {
  note: Note
}

export const NoteRow = ({ note }: NoteRowProps) => {
  const { title, excerpt, clusterColor } = note

  return (
    <li className="px-2.5 py-3">
      <div className="flex items-center gap-2.5">
        <p className="min-w-0 flex-1 font-semibold wrap-anywhere">{title}</p>
        <ClusterDot color={clusterColor} />
      </div>
      <p className="truncate text-xs text-muted">{excerpt}</p>
    </li>
  )
}
