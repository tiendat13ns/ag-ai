// Cổng vào: chạy trên máy chủ Netlify trước mọi trang.
// Người xem phải nhập đúng một trong các tên được phép mới được đọc. Tên không ghi trong code
// (repo công khai), chỉ lưu mã băm SHA-256 của nó.
//
// Thêm tên: chạy lệnh dưới (thay TEN_MOI, viết thường), dán dòng kết quả vào danh sách ALLOWED.
//   node -e "const c=require('crypto'),h=s=>c.createHash('sha256').update(s).digest('hex'),n='TEN_MOI';console.log(\"['\"+h(n)+\"', '\"+h(h('onthi-gate-token:'+n))+\"'],\")"
// Xoá tên: xoá dòng của tên đó. Ai đã vào bằng tên đó sẽ bị hỏi lại.

// Mỗi dòng: [mã băm của tên, mã băm của cookie đăng nhập ứng với tên đó]
const ALLOWED = [
  ['90c414f74f8eae50bd5f4fb4fe035446388b4189a6363cc98a97b829c1b69a46', 'ccdaa2baf72bb582ee18bf8de380b1e3171b4a4574d563ff22a67139384e6449'],
  ['160fa11f4eb095a8db441445776194edbb0240477788ab52a3935937b8113d0a', 'a7f78c0611dce3e769425da89c37f9607a66b908bb41fbd09131b1b5fefb4a56'],
  ['a8e3eea5d6296f9950ac04e3e08080caf6634ec94331286884132c9164666e87', 'b550a89ec6e2fe54467c5778faab00bc6ae9824af79cf61f32f755ddea2b1ef8'],
];
const NAME_HASHES = new Set(ALLOWED.map(([n]) => n));
const TOKEN_HASHES = new Set(ALLOWED.map(([, t]) => t));

const COOKIE = 'onthi_gate';
const MAX_AGE = 60 * 60 * 24 * 30; // nhớ 30 ngày
const GATE_PATH = '/__gate';

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readCookie(request, name) {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === name) return decodeURIComponent(v.join('='));
  }
  return '';
}

// Chỉ cho quay lại đường dẫn trong site, tránh bị chuyển sang trang lạ.
function safeNext(value) {
  return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') ? value : '/';
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function gatePage(next, error) {
  const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Ôn thi AI Thực Chiến</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #fff5f8; --card: #fff; --fg: #3f2a33; --ink: #2d1720; --muted: #7a5b68;
    --primary: #db2777; --primary-fg: #fff; --border: #f6d5e2; --ring: #ec4899; --error: #b91c1c;
    color-scheme: light;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #1d1117; --card: #281820; --fg: #fbeef4; --ink: #fff; --muted: #d8bccb;
      --primary: #f9a8d4; --primary-fg: #3a0d22; --border: #4d2b3b; --ring: #f9a8d4; --error: #fca5a5;
      color-scheme: dark;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px;
    font-family: "Be Vietnam Pro", -apple-system, "Segoe UI", Arial, sans-serif;
    background: var(--bg); color: var(--fg); -webkit-font-smoothing: antialiased;
  }
  main {
    width: 100%; max-width: 380px; background: var(--card); border: 1px solid var(--border);
    border-radius: 20px; padding: 32px 28px;
  }
  .mark { width: 40px; height: 40px; display: block; margin-bottom: 20px; }
  h1 { margin: 0 0 6px; font-size: 22px; line-height: 1.3; font-weight: 700; color: var(--ink); }
  p { margin: 0 0 24px; font-size: 15px; line-height: 1.6; color: var(--muted); }
  label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 8px; color: var(--ink); }
  input {
    width: 100%; font: inherit; font-size: 16px; padding: 12px 14px; border-radius: 12px;
    border: 1px solid var(--border); background: var(--bg); color: var(--ink); outline: none;
  }
  input:focus { border-color: var(--ring); box-shadow: 0 0 0 3px color-mix(in srgb, var(--ring) 25%, transparent); }
  input[aria-invalid="true"] { border-color: var(--error); }
  .error { margin: 8px 0 0; font-size: 14px; color: var(--error); }
  button {
    margin-top: 20px; width: 100%; font: inherit; font-size: 15px; font-weight: 600; padding: 12px;
    border: 0; border-radius: 12px; background: var(--primary); color: var(--primary-fg); cursor: pointer;
  }
  button:hover { filter: brightness(1.06); }
  button:focus-visible { outline: 3px solid var(--ring); outline-offset: 2px; }
  /* Chặn điện thoại, giống lớp phủ trong src/layouts/Base.astro. */
  .mobile-block { display: none; }
  @media (max-width: 767px), (pointer: coarse) and (max-height: 500px) {
    html, body { overflow: hidden !important; }
    .mobile-block {
      position: fixed; inset: 0; z-index: 2147483647; display: grid; place-items: center;
      padding: 24px; text-align: center;
      background: color-mix(in srgb, var(--bg) 55%, transparent);
      -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
    }
    .mobile-block p { margin: 0; font-size: 24px; font-weight: 700; line-height: 1.4; color: var(--ink); }
  }
</style>
</head>
<body>
<main>
  <img class="mark" src="/favicon.svg" alt="" />
  <h1>Ôn thi AI Thực Chiến</h1>
  <p>Ghi đúng tên thì vào.</p>
  <form method="post" action="${GATE_PATH}">
    <input type="hidden" name="next" value="${escapeHtml(next)}" />
    <label for="name">Tên của bạn</label>
    <input id="name" name="name" type="text" required autofocus autocomplete="off"
      autocapitalize="none" autocorrect="off" spellcheck="false"
      ${error ? 'aria-invalid="true" aria-describedby="err"' : ''} />
    ${error ? '<p class="error" id="err" role="alert">Tên chưa đúng, thử lại nhé.</p>' : ''}
    <button type="submit">Vào đọc</button>
  </form>
</main>
<div class="mobile-block" role="alert"><p>vào bằng mtinh đi</p></div>
</body>
</html>`;
  return new Response(html, {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

export default async (request, context) => {
  const url = new URL(request.url);

  // Biểu tượng trang được dùng ngay trên màn hình nhập tên.
  if (url.pathname === '/favicon.svg') return context.next();

  // Gửi tên.
  if (url.pathname === GATE_PATH && request.method === 'POST') {
    const form = await request.formData();
    const name = String(form.get('name') || '').trim().toLowerCase();
    const next = safeNext(String(form.get('next') || '/'));

    if (!NAME_HASHES.has(await sha256(name))) return gatePage(next, true);

    const token = await sha256('onthi-gate-token:' + name);
    return new Response(null, {
      status: 303,
      headers: {
        location: next,
        'set-cookie': `${COOKIE}=${token}; Path=/; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
        'cache-control': 'no-store',
      },
    });
  }

  // Đã nhập đúng trước đó: cho qua.
  const token = readCookie(request, COOKIE);
  if (token && TOKEN_HASHES.has(await sha256(token))) {
    if (url.pathname === GATE_PATH) return Response.redirect(new URL('/', url), 303);
    return context.next();
  }

  return gatePage(url.pathname === GATE_PATH ? '/' : url.pathname + url.search, false);
};

export const config = { path: '/*' };
