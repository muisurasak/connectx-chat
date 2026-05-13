import type { Metadata } from 'next'
import { ConnectXChatScript } from '@/src/connectx-chat-script'

export const metadata: Metadata = {
  title: 'ConnectX Chat Demo',
}

const orgId = process.env.NEXT_PUBLIC_CONNECTX_ORG_ID ?? ''
const channelId = process.env.NEXT_PUBLIC_CONNECTX_CHANNEL_ID ?? ''

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <ConnectXChatScript orgId={orgId} channelId={channelId} />
      </head>
      <body>{children}</body>
    </html>
  )
}
