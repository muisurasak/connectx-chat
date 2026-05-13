export default function Page() {
  return (
    <main style={{ padding: '40px', fontFamily: 'sans-serif', minHeight: '100vh', background: '#C9CDD4' }}>
      <h1>Chat Demo</h1>
      <p>FAB button ควรแสดงที่มุมขวาล่าง</p>
      <p style={{ color: '#888', fontSize: '14px' }}>
        ต้องตั้งค่า <code>NEXT_PUBLIC_CONNECTX_ORG_ID</code> และ{' '}
        <code>NEXT_PUBLIC_CONNECTX_CHANNEL_ID</code> ใน <code>.env.local</code>
      </p>
    </main>
  )
}
