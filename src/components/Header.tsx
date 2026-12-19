import Link from 'next/link'

import { Logo } from '@/components/Logo'
import { ROUTES } from '@/lib/routes'

export const Header = () => (
  <header className="sticky top-0 z-header flex h-header items-center border-b bg-background px-4 md:px-4.5">
    <Link href={ROUTES.HOME} aria-label="DevNotes, domů" className="flex h-10 items-center">
      <Logo />
    </Link>
  </header>
)
