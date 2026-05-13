import type { Metadata } from 'next'
import { ConnectXChat } from '@/src'
import { DefaultFabIcon } from '@/src/default-fab-icon'

export const metadata: Metadata = {
  title: 'ConnectX Chat Demo',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgId = process.env.NEXT_PUBLIC_CONNECTX_ORG_ID ?? ''
  const channelId = process.env.NEXT_PUBLIC_CONNECTX_CHANNEL_ID ?? ''

  return (
    <html lang="en">
      <body>
        {children}
        {orgId && channelId && (
          <ConnectXChat
            orgId={orgId}
            channelId={channelId}
            fabIcon={<DefaultFabIcon />}
            headerTitle="Support Chat"
            welcomeTitle="Hello!"
            welcomeDescription="How can we help you today?"
          />
        )}
      </body>
    </html>
  )
}
