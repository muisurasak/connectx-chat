'use client'

import { ConnectXChat } from '../../src/connectx-chat'
import { upsertLiveChatCustomer } from './upsert-customer'
// import { useAuthStore } from '@/store/auth-store'  ← ปรับตาม auth store ของ project

const HIDDEN_ROUTES = ['/staff-chat', '/live-chat']

export function ConnectXChatBody({ orgId, channelId }: { orgId: string; channelId: string }) {
  // const { user } = useAuthStore()

  const handleSDKReady = () => {
    // if (user) upsertLiveChatCustomer(user, orgId, channelId)
  }

  return <ConnectXChat hiddenRoutes={HIDDEN_ROUTES} onSDKReady={handleSDKReady} />
}
