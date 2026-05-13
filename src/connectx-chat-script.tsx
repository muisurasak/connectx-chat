/**
 * Server Component — ใส่ใน <head> ของ layout
 * รวม helpers + SDK load เป็น inline script เดียว เพื่อป้องกัน Next.js reorder
 * mock document.currentScript ให้ SDK อ่าน .src ได้ถูกต้อง
 */

interface ConnectXChatScriptProps {
  orgId: string
  channelId: string
}

export function ConnectXChatScript({ orgId, channelId }: ConnectXChatScriptProps) {
  if (!orgId || !channelId) return null

  const sdkUrl = `https://app.connect-x.tech/connectx/api/liveChatSdk.min.js?orgId=${orgId}&channelId=${channelId}`

  const inlineScript = `
(function() {
  // Helpers ที่ SDK เรียกตอนโหลด
  window.cxGenerateCookie = function(n,v,d) {
    if (!n && !v && !d) {
      var id = localStorage.getItem('cx_customerId');
      if (!id) { id = 'guest_' + Math.random().toString(36).slice(2); localStorage.setItem('cx_customerId', id); }
      return id;
    }
    if (n && v) { var e = d ? '; expires=' + new Date(Date.now() + d * 864e5).toUTCString() : ''; document.cookie = n + '=' + v + e + '; path=/'; }
    return v || '';
  };
  window.cxLoadScript = function(u, cb) {
    var s = document.createElement('script'); s.src = u; s.onload = cb || null; document.head.appendChild(s);
  };
  window.cxGetCookie = function(n) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  };

  // สร้าง SDK script element ก่อน append
  var sdkEl = document.createElement('script');
  sdkEl.id = 'connectxLiveChat'; // SDK reads: document.getElementById('connectxLiveChat').src
  sdkEl.src = '${sdkUrl}';
  sdkEl.async = true;

  // Mock document.currentScript → ให้ SDK อ่าน .src ได้
  var origDesc = Object.getOwnPropertyDescriptor(Document.prototype, 'currentScript');
  Object.defineProperty(document, 'currentScript', {
    get: function() { return sdkEl; },
    configurable: true
  });

  // Restore หลัง SDK โหลดเสร็จ
  sdkEl.addEventListener('load', function() {
    try {
      if (origDesc) Object.defineProperty(document, 'currentScript', origDesc);
    } catch(e) {}
  });

  document.head.appendChild(sdkEl);
})();
`

  return <script dangerouslySetInnerHTML={{ __html: inlineScript }} />
}
