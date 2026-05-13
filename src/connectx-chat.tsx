'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useConnectXChat } from './use-connectx-chat'
import type { ConnectXChatProps } from './types'

const CLOSE_ICON_SVG = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18M6 6L18 18" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`

export function ConnectXChat({
  orgId,
  channelId,
  fabIcon,
  headerLogoSvg,
  headerTitle,
  welcomeIconSvg,
  welcomeTitle,
  welcomeDescription,
  hiddenRoutes = [],
  onSDKReady,
}: ConnectXChatProps) {
  const pathname = usePathname()
  const hidden = hiddenRoutes.some((route) => pathname.includes(route))

  const { status, isOpen, toggleChat } = useConnectXChat({
    enabled: !hidden,
    onSDKReady,
  })

  useEffect(() => {
    if (status !== 'ready') return

    window.__cxToggleChat = toggleChat

    // CSS overrides (inject once)
    if (!document.getElementById('cx-chat-styles')) {
      const style = document.createElement('style')
      style.id = 'cx-chat-styles'
      style.textContent = `
        #cxChatFabs > *:not(#cxChat) { display: none !important; }
        #cxChatHeaderId {
          background: #FFFFFF !important;
          border-radius: 20px 20px 0 0 !important;
          box-shadow: 0px 1px 8px 0px rgba(0,0,0,0.1), 0px 0px 2px 0px rgba(0,0,0,0.1) !important;
          backdrop-filter: blur(12px) !important;
          -webkit-backdrop-filter: blur(12px) !important;
          padding: 14px 20px 10px !important;
          min-height: 60px !important;
        }
        #cxChatHeaderId .cx-chat-option { display: none !important; }
        #cx-chat-header {
          display: flex; align-items: center; justify-content: space-between; width: 100%;
        }
        #cx-chat-header-left { display: flex; align-items: center; gap: 8px; }
        #cx-chat-header-title {
          font-size: 18px; font-weight: 700; color: #2E2E2E; line-height: 1; margin: 0;
        }
        #cx-chat-close-btn {
          display: flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; background: transparent; border: none;
          cursor: pointer; padding: 4px; border-radius: 6px; transition: background 0.15s;
        }
        #cx-chat-close-btn:hover { background: rgba(0,0,0,0.06); }
        #cxChatConvers { background: #F8F9FA !important; }
        #cxChatGroup { position: relative !important; }
        #cx-welcome-panel {
          position: absolute; top: 0; left: 0; right: 0; height: 400px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 24px; padding: 40px 32px; background: #F8F9FA; z-index: 1;
          pointer-events: none; text-align: center;
        }
        #cx-welcome-panel .cx-welcome-title {
          font-weight: 700; font-size: 28px; margin: 0;
        }
        #cx-welcome-panel .cx-welcome-desc {
          font-weight: 400; font-size: 15px; line-height: 24px; margin: 0; max-width: 260px;
        }
      `
      document.head.appendChild(style)
    }

    // Custom header (inject once)
    if (!document.getElementById('cx-chat-header')) {
      const headerEl = document.getElementById('cxChatHeaderId')
      if (headerEl) {
        const el = document.createElement('div')
        el.id = 'cx-chat-header'
        el.innerHTML = `
          <div id="cx-chat-header-left">
            ${headerLogoSvg ?? ''}
            <span id="cx-chat-header-title">${headerTitle}</span>
          </div>
          <button id="cx-chat-close-btn" onclick="window.__cxToggleChat()" aria-label="Close chat">
            ${CLOSE_ICON_SVG}
          </button>
        `
        headerEl.appendChild(el)
      }
    }

    // Welcome panel (inject once, only if welcomeTitle is provided and no existing messages)
    if (welcomeTitle && !document.getElementById('cx-welcome-panel')) {
      const group = document.getElementById('cxChatGroup')
      const convers = document.getElementById('cxChatConvers')
      if (group && convers && convers.querySelectorAll('*').length === 0) {
        const panel = document.createElement('div')
        panel.id = 'cx-welcome-panel'
        panel.innerHTML = `
          ${welcomeIconSvg ?? ''}
          <p class="cx-welcome-title">${welcomeTitle}</p>
          ${welcomeDescription ? `<p class="cx-welcome-desc">${welcomeDescription}</p>` : ''}
        `
        group.insertBefore(panel, group.firstChild)

        const hidePanel = () => {
          if (convers.querySelectorAll('*').length > 0) {
            panel.style.display = 'none'
            observer.disconnect()
          }
        }
        const observer = new MutationObserver(hidePanel)
        observer.observe(convers, { childList: true, subtree: true })
        setTimeout(hidePanel, 1500)
      }
    }
  }, [status, toggleChat, headerLogoSvg, headerTitle, welcomeIconSvg, welcomeTitle, welcomeDescription])

  if (hidden) return null

  const sdkUrl = `https://app.connect-x.tech/connectx/api/liveChatSdk.min.js?orgId=${orgId}&channelId=${channelId}`

  return (
    <>
      <Script id="connectx-sdk" strategy="afterInteractive" src={sdkUrl} />
      {status !== 'disabled' && status !== 'error' && (
        <button
          onClick={toggleChat}
          aria-label="Open chat"
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 9998,
            border: 'none',
            background: 'transparent',
            padding: 0,
            cursor: 'pointer',
            opacity: isOpen ? 0 : status === 'ready' ? 1 : 0,
            pointerEvents: isOpen ? 'none' : status === 'ready' ? 'auto' : 'none',
            transition: 'opacity 0.3s',
            lineHeight: 0,
          }}
        >
          {fabIcon}
        </button>
      )}
    </>
  )
}
