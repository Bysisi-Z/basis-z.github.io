export async function onRequest(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);

  // KV-gated private pages (s92): content and passcode live only in Cloudflare KV, never in this repo.
  if (url.pathname === '/corridor-notes' || url.pathname.startsWith('/corridor-notes/')) {
    return gatedKvPage(context, url, { slug: 'corridor-notes', cookieName: 'cnv1', title: 'Corridor Notes' });
  }

  const isProtected =
    url.pathname.startsWith('/career') ||
    url.pathname.startsWith('/explorer') ||
    url.pathname.startsWith('/cv') ||
    url.pathname.startsWith('/organon-stock-analysis');
  if (!isProtected) {
    return next();
  }

  const isOrganon = url.pathname.startsWith('/organon-stock-analysis');

  // Organon page: fixed password, separate cookie, no KV
  if (isOrganon) {
    const cookie = request.headers.get('Cookie') || '';
    const oa = getCookie(cookie, 'oauthv1');

    if (request.method === 'POST') {
      const ct = request.headers.get('content-type') || '';
      let password = '';
      if (ct.includes('multipart/form-data')) {
        const fd = await request.formData();
        password = (fd.get('password') || '').trim().toLowerCase();
      } else {
        const bodyText = await request.text();
        const params = new URLSearchParams(bodyText);
        password = (params.get('password') || '').trim().toLowerCase();
      }
      if (password === 'organon') {
        return new Response(null, {
          status: 302,
          headers: {
            'Location': url.pathname,
            'Set-Cookie': `oauthv1=ok; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`,
          },
        });
      }
      return new Response(renderOrganonForm('Invalid passcode'), {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }

    if (oa === 'ok') return next();

    const error = url.searchParams.get('error') ? 'Invalid passcode' : null;
    return new Response(renderOrganonForm(error), {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }

  // Journey / Explorer / CV: KV-based passwords
  const KV = env.JOURNEY_AUTH;

  if (request.method === 'POST') {
    const ct = request.headers.get('content-type') || '';
    let password = '';
    if (ct.includes('multipart/form-data')) {
      const fd = await request.formData();
      password = (fd.get('password') || '').trim().toLowerCase();
    } else {
      const bodyText = await request.text();
      const params = new URLSearchParams(bodyText);
      password = (params.get('password') || '').trim().toLowerCase();
    }

    if (password) {
      const raw = await KV.get(`pw:${password}`);
      if (raw) {
        const { expires } = JSON.parse(raw);
        if (Date.now() < expires) {
          const ttl = Math.floor((expires - Date.now()) / 1000);
          const dest = url.pathname;
          return new Response(
            `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0;url=${dest}"></head><body><script>location.replace(${JSON.stringify(dest)})</script></body></html>`,
            {
              status: 200,
              headers: {
                'Content-Type': 'text/html; charset=utf-8',
                'Set-Cookie': `jauthv2=${password}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${ttl}`,
              },
            }
          );
        } else {
          return new Response('passcode expired', { status: 403 });
        }
      } else {
        return new Response('invalid passcode', { status: 403 });
      }
    }

    return new Response('missing passcode', { status: 403 });
  }

  const cookie = request.headers.get('Cookie') || '';
  const pw = getCookie(cookie, 'jauthv2');

  if (url.searchParams.get('dbg') === '1') {
    const kvRes = pw ? await KV.get(`pw:${pw}`) : null;
    return new Response(
      `cookie: ${JSON.stringify(cookie)}\npw: ${JSON.stringify(pw)}\nkv: ${kvRes ? 'FOUND' : 'NULL'}`,
      { status: 200, headers: { 'Content-Type': 'text/plain' } }
    );
  }

  if (pw) {
    const raw = await KV.get(`pw:${pw}`);
    if (raw) {
      const { expires } = JSON.parse(raw);
      if (Date.now() < expires) return next();
    }
  }

  const error = url.searchParams.get('error') ? 'Invalid or expired passcode' : null;
  return new Response(renderForm(error), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

function getCookie(str, name) {
  const m = str.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return m ? m[1] : null;
}

function renderOrganonForm(error) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Organon Analysis — Si</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Inter:wght@200;300&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FAFAF8;
      font-family: 'Inter', sans-serif;
      font-weight: 200;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
      padding: 3rem 2rem;
      width: min(360px, 100%);
    }
    .heading { text-align: center; }
    h1 {
      font-family: 'Cormorant Garamond', serif;
      font-weight: 300;
      font-style: italic;
      font-size: 2.2rem;
      color: #1A1A1A;
      letter-spacing: 0.02em;
    }
    .sub {
      margin-top: 0.3rem;
      font-size: 0.72rem;
      color: #847B7B;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    form { display: flex; flex-direction: column; gap: 0.9rem; width: 100%; }
    input[type="password"] {
      width: 100%;
      padding: 0.8rem 1rem;
      border: 1px solid #E2DEDB;
      background: #fff;
      font-family: 'Inter', sans-serif;
      font-weight: 200;
      font-size: 0.9rem;
      color: #1A1A1A;
      outline: none;
      letter-spacing: 0.08em;
      transition: border-color 0.2s;
    }
    input[type="password"]:focus { border-color: #c17d9d; }
    button {
      padding: 0.8rem;
      background: #c17d9d;
      color: #fff;
      border: none;
      font-family: 'Inter', sans-serif;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    button:hover { opacity: 0.82; }
    .error {
      font-size: 0.76rem;
      color: #c17d9d;
      letter-spacing: 0.04em;
      text-align: center;
    }
    .note {
      font-size: 0.78rem;
      color: #847B7B;
      line-height: 1.7;
      text-align: center;
    }
    .divider {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 0.8rem;
      color: #E2DEDB;
      font-size: 0.7rem;
      letter-spacing: 0.1em;
    }
    .divider::before, .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #E2DEDB;
    }
    .email-btn {
      display: block;
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #E2DEDB;
      background: transparent;
      color: #847B7B;
      font-family: 'Inter', sans-serif;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s;
    }
    .email-btn:hover { border-color: #c17d9d; color: #c17d9d; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="heading">
      <h1>Organon</h1>
      <p class="sub">Under review</p>
    </div>
    <p class="note">This analysis is currently in audit. Access requires author authorization.</p>
    <form method="POST" style="width:100%;display:flex;flex-direction:column;gap:0.9rem;">
      <input type="password" name="password" placeholder="Enter passcode" autofocus autocomplete="off">
      ${error ? `<p class="error">${error}</p>` : ''}
      <button type="submit">Enter</button>
    </form>
    <div style="width:100%;display:flex;flex-direction:column;gap:0.9rem;">
      <div class="divider">or</div>
      <a class="email-btn" href="mailto:sisi.zhang.ch@gmail.com">Request access</a>
    </div>
  </div>
</body>
</html>`;
}

async function readPassword(request) {
  const ct = request.headers.get('content-type') || '';
  if (ct.includes('multipart/form-data')) {
    const fd = await request.formData();
    return (fd.get('password') || '').trim().toLowerCase();
  }
  const params = new URLSearchParams(await request.text());
  return (params.get('password') || '').trim().toLowerCase();
}

async function gatedKvPage({ request, env }, url, { slug, cookieName, title }) {
  const KV = env.JOURNEY_AUTH;
  const base = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };
  const html = (body, extra = {}) => new Response(body, { headers: { ...base, 'Content-Type': 'text/html; charset=utf-8', ...extra } });
  const valid = async (pw) => !!pw && /^[a-z0-9._-]{1,64}$/.test(pw) && !!(await KV.get(`gate:${slug}:${pw}`));

  if (request.method === 'POST') {
    const password = await readPassword(request);
    if (await valid(password)) {
      const dest = `/${slug}`;
      return html(
        `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="refresh" content="0;url=${dest}"></head><body><script>location.replace(${JSON.stringify(dest)})</script></body></html>`,
        { 'Set-Cookie': `${cookieName}=${password}; Path=/${slug}; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000` }
      );
    }
    return html(renderGateForm(title, 'Invalid passcode'));
  }

  const pw = getCookie(request.headers.get('Cookie') || '', cookieName);
  if (await valid(pw)) {
    const page = await KV.get(`page:${slug}`);
    if (page) return html(page);
    return new Response('Not found', { status: 404, headers: base });
  }
  return html(renderGateForm(title, null));
}

function renderGateForm(title, error) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — Si</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Inter:wght@200;300&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FAFAF8;
      font-family: 'Inter', sans-serif;
      font-weight: 200;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
      padding: 3rem 2rem;
      width: min(360px, 100%);
    }
    .heading { text-align: center; }
    h1 {
      font-family: 'Cormorant Garamond', serif;
      font-weight: 300;
      font-style: italic;
      font-size: 2.2rem;
      color: #1A1A1A;
      letter-spacing: 0.02em;
    }
    .sub {
      margin-top: 0.3rem;
      font-size: 0.72rem;
      color: #847B7B;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    form { display: flex; flex-direction: column; gap: 0.9rem; width: 100%; }
    input[type="password"] {
      width: 100%;
      padding: 0.8rem 1rem;
      border: 1px solid #E2DEDB;
      background: #fff;
      font-family: 'Inter', sans-serif;
      font-weight: 200;
      font-size: 0.9rem;
      color: #1A1A1A;
      outline: none;
      letter-spacing: 0.08em;
      transition: border-color 0.2s;
    }
    input[type="password"]:focus { border-color: #c17d9d; }
    button {
      padding: 0.8rem;
      background: #c17d9d;
      color: #fff;
      border: none;
      font-family: 'Inter', sans-serif;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    button:hover { opacity: 0.82; }
    .error {
      font-size: 0.76rem;
      color: #c17d9d;
      letter-spacing: 0.04em;
      text-align: center;
    }
    .note {
      font-size: 0.78rem;
      color: #847B7B;
      line-height: 1.7;
      text-align: center;
    }
    .divider {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 0.8rem;
      color: #E2DEDB;
      font-size: 0.7rem;
      letter-spacing: 0.1em;
    }
    .divider::before, .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #E2DEDB;
    }
    .email-btn {
      display: block;
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #E2DEDB;
      background: transparent;
      color: #847B7B;
      font-family: 'Inter', sans-serif;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s;
    }
    .email-btn:hover { border-color: #c17d9d; color: #c17d9d; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="heading">
      <h1>${title}</h1>
      <p class="sub">Under review</p>
    </div>
    <p class="note">This analysis is currently in audit. Access requires author authorization.</p>
    <form method="POST" style="width:100%;display:flex;flex-direction:column;gap:0.9rem;">
      <input type="password" name="password" placeholder="Enter passcode" autofocus autocomplete="off">
      ${error ? `<p class="error">${error}</p>` : ''}
      <button type="submit">Enter</button>
    </form>
    <div style="width:100%;display:flex;flex-direction:column;gap:0.9rem;">
      <div class="divider">or</div>
      <a class="email-btn" href="mailto:sisi.zhang.ch@gmail.com">Request access</a>
    </div>
  </div>
</body>
</html>`;
}

function renderForm(error) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Journey — Si</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=Inter:wght@200;300&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #FAFAF8;
      font-family: 'Inter', sans-serif;
      font-weight: 200;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
      padding: 3rem 2rem;
      width: min(360px, 100%);
    }
    .heading { text-align: center; }
    h1 {
      font-family: 'Cormorant Garamond', serif;
      font-weight: 300;
      font-style: italic;
      font-size: 2.2rem;
      color: #1A1A1A;
      letter-spacing: 0.02em;
    }
    .sub {
      margin-top: 0.3rem;
      font-size: 0.72rem;
      color: #847B7B;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }
    form { display: flex; flex-direction: column; gap: 0.9rem; width: 100%; }
    input[type="password"] {
      width: 100%;
      padding: 0.8rem 1rem;
      border: 1px solid #E2DEDB;
      background: #fff;
      font-family: 'Inter', sans-serif;
      font-weight: 200;
      font-size: 0.9rem;
      color: #1A1A1A;
      outline: none;
      letter-spacing: 0.08em;
      transition: border-color 0.2s;
    }
    input[type="password"]:focus { border-color: #c17d9d; }
    button {
      padding: 0.8rem;
      background: #c17d9d;
      color: #fff;
      border: none;
      font-family: 'Inter', sans-serif;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    button:hover { opacity: 0.82; }
    .error {
      font-size: 0.76rem;
      color: #c17d9d;
      letter-spacing: 0.04em;
      text-align: center;
    }
    .note {
      font-size: 0.78rem;
      color: #847B7B;
      line-height: 1.7;
      text-align: center;
    }
    .divider {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 0.8rem;
      color: #E2DEDB;
      font-size: 0.7rem;
      letter-spacing: 0.1em;
    }
    .divider::before, .divider::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #E2DEDB;
    }
    .email-btn {
      display: block;
      width: 100%;
      padding: 0.8rem;
      border: 1px solid #E2DEDB;
      background: transparent;
      color: #847B7B;
      font-family: 'Inter', sans-serif;
      font-weight: 300;
      font-size: 0.75rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      text-align: center;
      text-decoration: none;
      cursor: pointer;
      transition: border-color 0.2s, color 0.2s;
    }
    .email-btn:hover { border-color: #c17d9d; color: #c17d9d; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="heading">
      <h1>Journey</h1>
      <p class="sub">Private access</p>
    </div>
    <p class="note">This section contains personal information and is accessible only to visitors who have received a passcode from the author.</p>
    <form method="POST" style="width:100%;display:flex;flex-direction:column;gap:0.9rem;">
      <input type="password" name="password" placeholder="Enter passcode" autofocus autocomplete="off">
      ${error ? `<p class="error">${error}</p>` : ''}
      <button type="submit">Enter</button>
    </form>
    <div style="width:100%;display:flex;flex-direction:column;gap:0.9rem;">
      <div class="divider">or</div>
      <a class="email-btn" href="mailto:sisi.zhang.ch@gmail.com">Email me</a>
    </div>
  </div>
</body>
</html>`;
}
