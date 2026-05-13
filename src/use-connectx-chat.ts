'use client'

import { useEffect, useState, useCallback } from 'react'
import { setupSDKHelpers } from './sdk-helpers'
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

  useEffect(() => {
    if (!enabled) return
    try {
      setupSDKHelpers()
    } catch (err) {
      console.error('[ConnectXChat] Failed to setup SDK helpers:', err)
      setTimeout(() => setStatus('error'), 0)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return

    const checkSDK = () => {
      if (window.cxToggleFab) {
        setStatus('ready')
      } else if (status === 'loading') {
        setTimeout(checkSDK, 100)
      }
    }

    if (status === 'loading') checkSDK()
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
