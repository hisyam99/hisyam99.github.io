import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react'
import { ScriptOnce } from '@tanstack/react-router'

type Theme = 'dark' | 'light' | 'system'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

function getThemeScript(storageKey: string, defaultTheme: Theme) {
  const key = JSON.stringify(storageKey)
  const fallback = JSON.stringify(defaultTheme)

  return `(function(){try{var t=localStorage.getItem(${key});if(t!=='light'&&t!=='dark'&&t!=='system'){t=${fallback}}var d=matchMedia('(prefers-color-scheme: dark)').matches;var r=t==='system'?(d?'dark':'light'):t;var e=document.documentElement;e.classList.add(r);e.style.colorScheme=r}catch(e){}})();`
}

function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.remove('light', 'dark')

  let resolved = theme
  if (theme === 'system') {
    resolved = globalThis.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }

  root.classList.add(resolved)
  root.style.colorScheme = resolved
}

function createThemeManager(storageKey: string, defaultTheme: Theme) {
  let currentTheme: Theme = defaultTheme
  const listeners = new Set<() => void>()
  let initialized = false

  function initialize() {
    if (initialized || globalThis.window === undefined) return
    const stored = localStorage.getItem(storageKey)
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      currentTheme = stored
    }
    initialized = true
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  function getSnapshot(): Theme {
    initialize()
    return currentTheme
  }

  function setTheme(next: Theme) {
    currentTheme = next
    if (globalThis.window !== undefined) {
      localStorage.setItem(storageKey, next)
      applyTheme(next)
    }
    for (const listener of listeners) {
      listener()
    }
  }

  return { subscribe, getSnapshot, setTheme }
}

const ThemeProviderContext = createContext<ThemeProviderState>({
  theme: 'system',
  setTheme: () => {},
})

const themeManagers = new Map<string, ReturnType<typeof createThemeManager>>()

function getThemeManager(storageKey: string, defaultTheme: Theme) {
  const key = `${storageKey}:${defaultTheme}`
  let manager = themeManagers.get(key)
  if (!manager) {
    manager = createThemeManager(storageKey, defaultTheme)
    themeManagers.set(key, manager)
  }
  return manager
}

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'theme',
}: Readonly<ThemeProviderProps>) {
  const manager = getThemeManager(storageKey, defaultTheme)

  const theme = useSyncExternalStore(
    manager.subscribe,
    manager.getSnapshot,
    () => defaultTheme,
  )

  const setTheme = useCallback(
    (next: Theme) => {
      manager.setTheme(next)
    },
    [manager],
  )

  const ctx = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  return (
    <ThemeProviderContext value={ctx}>
      <ScriptOnce>{getThemeScript(storageKey, defaultTheme)}</ScriptOnce>
      {children}
    </ThemeProviderContext>
  )
}

export function useTheme() {
  const context = useContext(ThemeProviderContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
