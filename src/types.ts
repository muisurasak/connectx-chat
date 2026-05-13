export type ChatStatus = 'loading' | 'ready' | 'error' | 'disabled'

export interface ConnectXConfig {
  orgId: string
  channelId: string
}

declare global {
  interface Window {
    cxToggleFab?: () => void
    __cxToggleChat?: () => void
  }
}
