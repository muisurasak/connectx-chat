/**
 * Register global functions that ConnectX SDK expects on window before it loads.
 * Must be called before the SDK script is injected.
 */
export function setupSDKHelpers() {
  const w = window as Window & {
    cxGenerateCookie?: (name?: string, value?: string, days?: number) => string
    cxLoadScript?: (url: string, callback?: () => void) => void
    cxGetCookie?: (name: string) => string | null
  }

  if (!w.cxGenerateCookie) {
    w.cxGenerateCookie = (name?: string, value?: string, days?: number): string => {
      if (!name && !value && !days) {
        return localStorage.getItem('cx_customerId') ?? (() => {
          const id = `guest_${Math.random().toString(36).slice(2)}`
          localStorage.setItem('cx_customerId', id)
          return id
        })()
      }
      if (name && value) {
        const expires = days
          ? `; expires=${new Date(Date.now() + days * 864e5).toUTCString()}`
          : ''
        document.cookie = `${name}=${value}${expires}; path=/`
      }
      return value ?? ''
    }
  }

  if (!w.cxLoadScript) {
    w.cxLoadScript = (url: string, callback?: () => void) => {
      const script = document.createElement('script')
      script.src = url
      script.onload = callback ?? null
      document.head.appendChild(script)
    }
  }

  if (!w.cxGetCookie) {
    w.cxGetCookie = (name: string): string | null => {
      const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
      return match ? decodeURIComponent(match[1]) : null
    }
  }
}
