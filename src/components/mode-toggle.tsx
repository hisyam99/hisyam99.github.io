import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLingui } from '@lingui/react/macro'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme-provider'
import { cn } from '@/lib/utils'

/** One press swaps the site between light and dark. */
export function ModeToggle({ className }: Readonly<{ className?: string }>) {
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

  return (
    <Button
      variant="outline"
      size="icon-sm"
      className={cn(className)}
      onClick={toggle}
      title={t`Switch theme`}
      aria-label={t`Switch theme`}
    >
      {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Button>
  )
}
