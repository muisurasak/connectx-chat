/**
 * ตัวอย่าง setup สำหรับ IEAT project
 * Copy ไฟล์นี้เข้า src/components/layout/ แล้วแก้ orgId/channelId
 */
'use client'

import { ConnectXChat } from '../../src'
import { upsertLiveChatCustomer } from './upsert-customer'
// import { useAuthStore } from '@/store/auth-store'  ← ปรับตาม auth store ของ project

// Robot FAB icon (Figma node 1227-100637)
function RobotIcon() {
  return (
    <svg width="60" height="63" viewBox="0 0 60 63" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ใส่ SVG paths ของ robot icon ที่นี่ */}
    </svg>
  )
}

// IEAT hexagon logo SVG string (สำหรับ inject เข้า header DOM)
const IEAT_LOGO_SVG = `<svg width="21" height="24" viewBox="2.88 1.2 50 57.6" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- paths จาก /public/logo.svg (hexagon portion) -->
</svg>`

// HexChat icon SVG string (สำหรับ WelcomePanel)
const HEX_CHAT_ICON_SVG = `<svg width="64" height="64" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
  <polygon points="30,3 54,16.5 54,43.5 30,57 6,43.5 6,16.5" fill="#704A9E"/>
  <path d="M20 22h20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H26l-5 4v-4h-1a2 2 0 0 1-2-2V24a2 2 0 0 1 2-2z" fill="white" opacity="0.9"/>
  <circle cx="25" cy="29" r="1.5" fill="#704A9E"/>
  <circle cx="30" cy="29" r="1.5" fill="#704A9E"/>
  <circle cx="35" cy="29" r="1.5" fill="#704A9E"/>
</svg>`

const HIDDEN_ROUTES = ['/staff-chat', '/live-chat']
const ORG_ID = process.env.NEXT_PUBLIC_CONNECTX_ORG_ID ?? ''
const CHANNEL_ID = process.env.NEXT_PUBLIC_CONNECTX_CHANNEL_ID ?? ''

// ตัวอย่าง: ดึง user จาก auth store ของ project แล้วส่งให้ upsertLiveChatCustomer
// const { user } = useAuthStore()

export function IEATLiveChat() {
  const handleSDKReady = () => {
    // upsertLiveChatCustomer(user, ORG_ID, CHANNEL_ID)
  }

  return (
    <ConnectXChat
      orgId={ORG_ID}
      channelId={CHANNEL_ID}
      fabIcon={<RobotIcon />}
      headerLogoSvg={IEAT_LOGO_SVG}
      headerTitle="I-EA-T Agentforce"
      welcomeIconSvg={HEX_CHAT_ICON_SVG}
      welcomeTitle="Let's Chat"
      welcomeDescription="Hello! I am Acre, your AI Assistant ready to help."
      hiddenRoutes={HIDDEN_ROUTES}
      onSDKReady={handleSDKReady}
    />
  )
}
