// Realtime relay for live battles: one Durable Object per match room, messages go straight to the other phone over a WebSocket.
export class Room {
  constructor(state){ this.state = state; }
  async fetch(req){
    // a player's mailbox (feeding notices etc.): POST adds a message, GET lists them
    if (req.headers.get('Upgrade') !== 'websocket') {
      const H = {'content-type':'application/json','cache-control':'no-store'};
      // recently online trainers: each open game checks in every couple of minutes; anyone seen in the last 10 minutes counts as online
      if (new URL(req.url).pathname === '/seen') {
        const now = Date.now(); let seen = (await this.state.storage.get('s')) || {};
        for (const k in seen) if (now - seen[k].t > 15 * 60 * 1000) delete seen[k];
        if (req.method === 'POST') {
          let m = null; try { m = await req.json(); } catch (_) {}
          const n = m && String(m.n || '').trim().slice(0, 16);
          if (!n) return new Response('{"ok":0}', {status:400, headers:H});
          let a = null; try { a = m.a && JSON.stringify(m.a).length < 200 ? m.a : null; } catch (_) {}
          seen[n.toLowerCase()] = {n, r: Math.max(0, Math.min(99999, m.r | 0)), a, t: now};
          await this.state.storage.put('s', seen); return new Response('{"ok":1}', {headers:H});
        }
        return new Response(JSON.stringify({ok:1, now, p: Object.values(seen).filter(x => now - x.t <= 10 * 60 * 1000)}), {headers:H});
      }
      let list = (await this.state.storage.get('m')) || [];
      if (req.method === 'POST') {
        let m = null; try { m = await req.json(); } catch (_) {}
        if (!m || typeof m !== 'object') return new Response('{"ok":0}', {status:400, headers:H});
        const clean = {id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), t: Date.now(), k: String(m.k || '').slice(0, 20), from: String(m.from || '').slice(0, 16), n: Math.max(0, Math.min(9, m.n | 0))};
        // one feeding notice per trainer per day
        if (clean.k === 'feed' && list.some(x => x.k === 'feed' && x.from.toLowerCase() === clean.from.toLowerCase() && clean.t - x.t < 20 * 3600 * 1000)) return new Response('{"ok":1,"dup":1}', {headers:H});
        list.push(clean); list = list.slice(-60); await this.state.storage.put('m', list);
        return new Response('{"ok":1}', {headers:H});
      }
      return new Response(JSON.stringify({ok:1, m:list}), {headers:H});
    }
    const pair = new WebSocketPair(); const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    return new Response(null, {status: 101, webSocket: client});
  }
  webSocketMessage(ws, msg){
    if (typeof msg !== 'string' || msg.length > 200000) return;
    for (const other of this.state.getWebSockets()) if (other !== ws) { try { other.send(msg); } catch (_) {} }
  }
  webSocketClose(ws, code){ try { ws.close(code, 'bye'); } catch (_) {} }
  webSocketError(ws){ try { ws.close(1011, 'error'); } catch (_) {} }
}
export default {
  async fetch(req, env){
    const u = new URL(req.url);
    const m = u.pathname.match(/^\/rt\/([A-Za-z0-9_-]{1,80})$/);
    if (m) {
      if (req.headers.get('Upgrade') !== 'websocket') return new Response('websocket only', {status: 426});
      return env.ROOMS.get(env.ROOMS.idFromName(m[1])).fetch(req);
    }
    if (u.pathname === '/seen' && (req.method === 'GET' || req.method === 'POST')) return env.ROOMS.get(env.ROOMS.idFromName('seen')).fetch(req);
    const mb = u.pathname.match(/^\/mail\/([A-Za-z0-9_-]{6,64})$/);
    if (mb && (req.method === 'GET' || req.method === 'POST')) return env.ROOMS.get(env.ROOMS.idFromName('mail-' + mb[1])).fetch(req);
    return env.ASSETS.fetch(req);
  }
};
