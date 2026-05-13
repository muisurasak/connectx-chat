# connectx-chat-template

Template สำหรับ integrate ConnectX Live Chat SDK เข้า Next.js App Router พร้อม custom FAB, header, และ WelcomePanel

---

## วิธีใช้

### 1. Copy files เข้า project

```
src/components/live-chat/
├── connectx-chat.tsx
├── use-connectx-chat.ts
├── sdk-helpers.ts
└── types.ts
```

### 2. ติดตั้ง dependency

ไม่มี dependency เพิ่มเติม — ใช้ `next/script` และ `next/navigation` ที่มีอยู่แล้ว

### 3. Setup environment

```env
NEXT_PUBLIC_CONNECTX_ORG_ID=your_org_id
NEXT_PUBLIC_CONNECTX_CHANNEL_ID=your_channel_id
```

### 4. ใส่ใน layout

```tsx
// src/app/[lang]/layout.tsx
import { ConnectXChat } from '@/components/live-chat'

export default function Layout({ children }) {
  return (
    <html>
      <body>
        {children}
        <ConnectXChat
          orgId={process.env.NEXT_PUBLIC_CONNECTX_ORG_ID!}
          channelId={process.env.NEXT_PUBLIC_CONNECTX_CHANNEL_ID!}
          fabIcon={<YourFabIcon />}
          headerTitle="Your Channel Name"
          hiddenRoutes={['/staff-chat']}
        />
      </body>
    </html>
  )
}
```

---

## Props

| Prop | Type | Required | คำอธิบาย |
|------|------|----------|---------|
| `orgId` | `string` | ✅ | ConnectX Organization ID |
| `channelId` | `string` | ✅ | ConnectX Channel ID |
| `fabIcon` | `ReactNode` | ✅ | Icon ของ FAB button (React component) |
| `headerTitle` | `string` | ✅ | ชื่อ channel ใน header |
| `headerLogoSvg` | `string` | — | SVG markup string สำหรับ logo ใน header |
| `welcomeTitle` | `string` | — | หัวข้อ WelcomePanel (ถ้าไม่ส่ง จะไม่แสดง panel) |
| `welcomeDescription` | `string` | — | คำอธิบาย WelcomePanel |
| `welcomeIconSvg` | `string` | — | SVG markup string สำหรับ icon ใน WelcomePanel |
| `hiddenRoutes` | `string[]` | — | Routes ที่ซ่อน FAB (ใช้ `includes`) |
| `onSDKReady` | `() => void` | — | Callback เมื่อ SDK พร้อม — ใช้ register customer |

---

## Architecture

```
ConnectXChat
├── Script (next/script)     ← โหลด SDK
├── useConnectXChat          ← polling window.cxToggleFab → status: ready
├── useEffect (status=ready)
│   ├── inject <style>       ← override SDK CSS (header สี, FAB ซ่อน)
│   ├── inject #cx-chat-header  ← logo + title + X button เข้า #cxChatHeaderId
│   └── inject #cx-welcome-panel ← empty state เข้า #cxChatGroup
└── <button> FAB             ← React-rendered, ซ่อนเมื่อ isOpen
```

**WelcomePanel hide logic (3 layer):**
1. ไม่ inject ถ้า `cxChatConvers` มี content อยู่แล้ว
2. `MutationObserver` `{ childList: true, subtree: true }` — จับ message injection ทุก level
3. `setTimeout(1500ms)` fallback — กรณี SDK load ช้ากว่า observer

---

## ตัวอย่าง IEAT

ดูได้ที่ `example/ieat/setup.tsx`
