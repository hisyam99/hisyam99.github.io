import { useEffect, useState } from 'react'
import { Contrast } from 'lucide-react'
import { useLingui } from '@lingui/react/macro'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'contrast'

export function getContrastScript() {
  return `(function(){try{if(localStorage.getItem('${STORAGE_KEY}')==='high'){document.documentElement.dataset.contrast='high'}}catch(e){}})();`
}

/**
 * The site carries an increase-contrast switch, driven by the palette values in `styles.css`. The setting is read
 * back from `localStorage` before first paint by `getContrastScript`, the same way the theme is.
 */
export function ContrastToggle({
  className,
}: Readonly<{ className?: string }>) {
  const { t } = useLingui()
  const [high, setHigh] = useState(false)

  useEffect(() => {
    setHigh(document.documentElement.dataset.contrast === 'high')
  }, [])

  function toggle() {
    const next = !high
    setHigh(next)
    if (next) {
      document.documentElement.dataset.contrast = 'high'
      localStorage.setItem(STORAGE_KEY, 'high')
    } else {
      delete document.documentElement.dataset.contrast
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  return (
    <Button
      variant="outline"
      size="icon-sm"
      className={cn(className)}
      onClick={toggle}
      aria-pressed={high}
      title={t`Increase contrast`}
      aria-label={t`Increase contrast`}
    >
      <Contrast className="size-4" />
    </Button>
  )
}
