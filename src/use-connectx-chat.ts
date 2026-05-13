'use client'

import { useEffect, useState, useCallback } from 'react'
import type { ChatStatus } from './types'

interface UseConnectXChatOptions {
  enabled?: boolean
  onSDKReady?: () => void
}

interface UseConnectXChatReturn {
  status: ChatStatus
  isOpen: boolean
  toggleChat: () => void
}

export function useConnectXChat(options: UseConnectXChatOptions = {}): UseConnectXChatReturn {
  const { enabled = true, onSDKReady } = options
  const [status, setStatus] = useState<ChatStatus>('loading')
  const [isOpen, setIsOpen] = useState(false)

  // Poll until window.cxToggleFab is ready (set by SDK after full init)
  useEffect(() => {
    if (!enabled) return

    const check = () => {
      if (window.cxToggleFab) {
        setStatus('ready')
      } else if (status === 'loading') {
        setTimeout(check, 100)
      }
    }

    if (status === 'loading') check()
  }, [status, enabled])

  useEffect(() => {
    if (status !== 'ready') return
    onSDKReady?.()
  }, [status, onSDKReady])

  const toggleChat = useCallback(() => {
    if (window.cxToggleFab) {
      window.cxToggleFab()
      setIsOpen((prev) => !prev)
    }
  }, [])

  return {
    status: enabled ? status : 'disabled',
    isOpen,
    toggleChat,
  }
}
