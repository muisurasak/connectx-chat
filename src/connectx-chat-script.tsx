/**
 * Server Component — ใส่ใน <head> ของ layout
 * โหลด helpers inline (sync) แล้ว SDK (async) ให้ browser parser จัดการ
 * เพื่อให้ document.currentScript ถูกต้องตอน SDK execute
 */
const HELPERS_INLINE = `
window.cxGenerateCookie=function(n,v,d){
  if(!n&&!v&&!d){
    var id=localStorage.getItem('cx_customerId');
    if(!id){id='guest_'+Math.random().toString(36).slice(2);localStorage.setItem('cx_customerId',id);}
    return id;
  }
  if(n&&v){var e=d?'; expires='+new Date(Date.now()+d*864e5).toUTCString():'';document.cookie=n+'='+v+e+'; path=/';}
  return v||'';
};
window.cxLoadScript=function(u,cb){var s=document.createElement('script');s.src=u;s.onload=cb||null;document.head.appendChild(s);};
window.cxGetCookie=function(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):null;};
`

interface ConnectXChatScriptProps {
  orgId: string
  channelId: string
}

export function ConnectXChatScript({ orgId, channelId }: ConnectXChatScriptProps) {
  if (!orgId || !channelId) return null

  const sdkUrl = `https://app.connect-x.tech/connectx/api/liveChatSdk.min.js?orgId=${orgId}&channelId=${channelId}`

  return (
    <>
      {/* helpers รัน synchronous ก่อน SDK โหลดเสมอ */}
      <script dangerouslySetInnerHTML={{ __html: HELPERS_INLINE }} />
      {/* SDK โหลด async — browser parser set document.currentScript ให้ถูกต้อง */}
      {/* eslint-disable-next-line @next/next/no-sync-scripts */}
      <script src={sdkUrl} async />
    </>
  )
}
