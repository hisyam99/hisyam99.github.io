import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLingui } from '@lingui/react/macro'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme-provider'
import { cn } from '@/lib/utils'

/**
 * One press swaps the site between light and dark. The default is the header's small outlined icon button; `dock`
 * renders it as a dock cell instead — no box, icon over a label — so it reads as the fifth item of the mobile dock.
 */
export function ModeToggle({
  className,
  dock = false,
}: Readonly<{ className?: string; dock?: boolean }>) {
  const { theme, setTheme } = useTheme()
  const { t } = useLingui()
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const resolved = document.documentElement.classList.contains('dark')
    setIsDark(resolved)
  }, [theme])

  function toggle() {
    const next = isDark ? 'light' : 'dark'
    setIsDark(!isDark)
    setTheme(next)
  }

  const Icon = isDark ? Moon : Sun

  if (dock) {
    return (
      <button
        type="button"
        className={cn(
          'flex min-h-14 w-full flex-col items-center justify-center gap-1 px-1 text-xs text-muted-foreground transition-colors duration-300 hover:text-foreground',
          className,
        )}
        onClick={toggle}
        aria-label={t`Switch theme`}
      >
        <Icon className="size-5" aria-hidden="true" />
        {t`Theme`}
      </button>
    )
  }

  return (
    <Button
      variant="outline"
      size="icon-sm"
      className={cn(className)}
      onClick={toggle}
      title={t`Switch theme`}
      aria-label={t`Switch theme`}
    >
      <Icon className="size-4" />
    </Button>
  )
}
