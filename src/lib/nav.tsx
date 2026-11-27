import { Trans } from '@lingui/react/macro'

/**
 * The primary navigation, shared by the header and the footer so the two navs cannot drift apart. Labels are
 * `<Trans>` nodes (the English source); the header renders them with active state, the footer as plain links.
 */
export const PRIMARY_NAV = [
  { to: '/' as const, label: <Trans>Home</Trans> },
  { to: '/projects' as const, label: <Trans>Projects</Trans> },
  { to: '/about' as const, label: <Trans>About</Trans> },
  { to: '/contact' as const, label: <Trans>Contact</Trans> },
]
