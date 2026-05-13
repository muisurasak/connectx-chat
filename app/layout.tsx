import type { Metadata } from 'next'
import { ConnectXChatScript } from '@/src/connectx-chat-script'
import { ConnectXChat } from '@/src/connectx-chat'
import { DefaultFabIcon } from '@/src/default-fab-icon'

export const metadata: Metadata = {
  title: 'ConnectX Chat Demo',
}

const orgId = process.env.NEXT_PUBLIC_CONNECTX_ORG_ID ?? ''
const channelId = process.env.NEXT_PUBLIC_CONNECTX_CHANNEL_ID ?? ''

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* SDK helpers (sync) + SDK script (async) — ต้องอยู่ใน <head> */}
        <ConnectXChatScript orgId={orgId} channelId={channelId} />
      </head>
      <body>
        {children}
        <ConnectXChat
          orgId={orgId}
          channelId={channelId}
          fabIcon={<DefaultFabIcon />}
          headerTitle="Support Chat"
          welcomeTitle="Hello!"
          welcomeDescription="How can we help you today?"
        />
      </body>
    </html>
  )
}
