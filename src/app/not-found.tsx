import Link from 'next/link'

import { ROUTES } from '@/lib/routes'

const NotFound = () => (
  <div className="flex flex-1 flex-col items-center justify-center px-4 pb-header text-center">
    <p className="font-mono text-sm tracking-widest text-primary">404</p>
    <h1 className="mt-3 text-3xl font-bold tracking-tight">Stránka nenalezena</h1>
    <p className="mt-2 text-muted">Tahle adresa nikam nevede.</p>
    <Link
      href={ROUTES.HOME}
      className="mt-8 inline-flex h-10 items-center rounded-lg bg-foreground px-4 text-sm font-semibold text-background transition-colors hover:bg-foreground/85"
    >
      Zpět domů
    </Link>
  </div>
)

export default NotFound
