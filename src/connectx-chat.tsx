'use client'

import { usePathname } from 'next/navigation'
import { useConnectXChat } from './use-connectx-chat'

interface ConnectXChatProps {
  /** Routes ที่ซ่อน SDK FAB (เช็ค pathname.includes) */
  hiddenRoutes?: string[]
  /** Callback เมื่อ SDK พร้อม */
  onSDKReady?: () => void
}

/**
 * ใช้เมื่อต้องการซ่อน SDK FAB บางหน้า
 * ถ้าไม่ต้องการ hiddenRoutes ไม่จำเป็นต้องใช้ component นี้เลย
 */
export function ConnectXChat({ hiddenRoutes = [], onSDKReady }: ConnectXChatProps = {}) {
  const pathname = usePathname()
  const hidden = hiddenRoutes.some((route) => pathname.includes(route))

  useConnectXChat({ enabled: !hidden, onSDKReady })

  return null
}
