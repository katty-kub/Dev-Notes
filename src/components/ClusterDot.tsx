const CLUSTER_COLORS: Record<string, string> = {
  blue: 'bg-cluster-blue',
  cyan: 'bg-cluster-cyan',
  green: 'bg-cluster-green',
  orange: 'bg-cluster-orange',
  pink: 'bg-cluster-pink',
  red: 'bg-cluster-red',
  violet: 'bg-cluster-violet',
  yellow: 'bg-cluster-yellow',
}

type ClusterDotProps = {
  color?: string
}

export const ClusterDot = ({ color }: ClusterDotProps) => (
  <span
    aria-hidden="true"
    className={`size-2 shrink-0 rounded-full ${color ? CLUSTER_COLORS[color] : 'bg-faint'}`}
  />
)
