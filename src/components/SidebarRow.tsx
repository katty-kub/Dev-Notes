import { ClusterDot } from '@/components/ClusterDot'

const ROW_STYLES = {
  default: 'bg-surface text-muted lg:bg-transparent',
  current: 'bg-surface-raised text-foreground inset-ring inset-ring-border lg:inset-ring-0',
}

type SidebarRowProps = {
  name: string
  noteCount: number
  color?: string
  isCurrent?: boolean
}

export const SidebarRow = ({ name, noteCount, color, isCurrent }: SidebarRowProps) => (
  <li
    aria-current={isCurrent ? 'page' : undefined}
    className={`flex min-h-10 shrink-0 items-center gap-2.5 rounded-full px-3.5 whitespace-nowrap lg:min-h-0 lg:rounded-lg lg:px-2.5 lg:py-1.5 ${isCurrent ? ROW_STYLES.current : ROW_STYLES.default}`}
  >
    <ClusterDot color={color} />
    <span className="lg:min-w-0 lg:flex-1 lg:truncate">{name}</span>
    <span className="font-mono text-xs text-muted">{noteCount}</span>
  </li>
)
