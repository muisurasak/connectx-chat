/**
 * ตัวอย่าง setup สำหรับ IEAT project
 *
 * 1. ใส่ ConnectXChatScript ใน <head> ของ layout
 * 2. ใส่ ConnectXChat ใน <body> สำหรับ hiddenRoutes + customer register
 *
 * Custom FAB/header/WelcomePanel ของ IEAT ดูได้ที่:
 * ieat-app/src/components/layout/conditional-live-chat.tsx
 */

// app/layout.tsx
import { ConnectXChatScript } from '../../src/connectx-chat-script'
import { ConnectXChatBody } from './connectx-chat-body'

const orgId = process.env.NEXT_PUBLIC_CONNECTX_ORG_ID ?? ''
const channelId = process.env.NEXT_PUBLIC_CONNECTX_CHANNEL_ID ?? ''

export function IEATLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <head>
        <ConnectXChatScript orgId={orgId} channelId={channelId} />
      </head>
      <body>
        {children}
        <ConnectXChatBody orgId={orgId} channelId={channelId} />
      </body>
    </html>
  )
}
