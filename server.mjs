import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const demoPassword = process.env.DEMO_PASSWORD ?? 'casaolivamenu';
const port = Number(process.env.PORT ?? 8000);
const host = '127.0.0.1';
const lifetime = 60 * 60;
const sessions = new Map();

function json(response, status, data, headers = {}) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...headers,
  });
  response.end(JSON.stringify(data));
}

async function handle(request, response) {
  const { pathname } = new URL(request.url, 'http://localhost');

  if (request.method === 'GET' && (pathname === '/' || pathname === '/project-structure.html')) {
    const filename = pathname === '/' ? './index.html' : './project-structure.html';
    const page = await readFile(new URL(filename, import.meta.url));
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(page);
    return;
  }

  if (request.method === 'POST' && pathname === '/api/login') {
    let body = '';
    for await (const chunk of request) {
      body += chunk;
      if (body.length > 1024) return json(response, 413, { error: 'Request too large.' });
    }

    let credentials;
    try {
      credentials = JSON.parse(body);
    } catch {
      return json(response, 400, { error: 'Invalid login request.' });
    }
    if (credentials?.password !== demoPassword) {
      return json(response, 401, { error: 'Incorrect demo password.' });
    }

    const now = Date.now();
    for (const [token, expiry] of sessions) {
      if (expiry <= now) sessions.delete(token);
    }
    const token = randomBytes(32).toString('hex');
    sessions.set(token, now + lifetime * 1000);
    return json(response, 200, { signedIn: true }, {
      'Set-Cookie': `casa_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${lifetime}`,
    });
  }

  if (request.method === 'GET' && pathname === '/api/menu') {
    const token = /(?:^|;\s*)casa_session=([a-f0-9]{64})(?:;|$)/.exec(request.headers.cookie ?? '')?.[1];
    if (!(sessions.get(token) > Date.now())) {
      return json(response, 401, { error: 'Sign in to view the menu.' });
    }
    const menu = await readFile(new URL('./menu.json', import.meta.url), 'utf8');
    return json(response, 200, JSON.parse(menu));
  }

  return json(response, 404, { error: 'Page not found.' });
}

createServer((request, response) => {
  handle(request, response).catch(error => {
    console.error(error);
    if (!response.headersSent) json(response, 500, { error: 'Something went wrong.' });
    else response.end();
  });
}).listen(port, host, () => {
  console.log(`Casa Oliva demo listening at http://${host}:${port}/`);
});
