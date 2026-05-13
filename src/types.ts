export type ChatStatus = 'loading' | 'ready' | 'error' | 'disabled'

export interface ConnectXConfig {
  orgId: string
  channelId: string
}

export interface ConnectXChatProps {
  orgId: string
  channelId: string
  /** React node แสดงเป็น FAB button (rendered by React) */
  fabIcon: React.ReactNode
  /** SVG markup string สำหรับ inject เข้า header (ซ้ายสุด) */
  headerLogoSvg?: string
  /** ชื่อ channel แสดงใน header */
  headerTitle: string
  /** SVG markup string สำหรับ WelcomePanel icon */
  welcomeIconSvg?: string
  /** หัวข้อ WelcomePanel — ถ้าไม่ส่งจะไม่แสดง WelcomePanel */
  welcomeTitle?: string
  /** คำอธิบาย WelcomePanel */
  welcomeDescription?: string
  /** Routes ที่ซ่อน FAB (exact match หรือ includes) */
  hiddenRoutes?: string[]
  /** Callback เมื่อ SDK ready — ใช้สำหรับ register customer profile */
  onSDKReady?: () => void
}

declare global {
  interface Window {
    cxToggleFab?: () => void
    __cxToggleChat?: () => void
  }
}
