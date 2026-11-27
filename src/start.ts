import { createStart } from '@tanstack/react-start'

// Pure static SPA: no server middleware, no server functions.
export const startInstance = createStart(() => ({}))
