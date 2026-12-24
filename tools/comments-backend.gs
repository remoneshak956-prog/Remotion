/** Remotion Creative: client comments for myremotion.com
 *  Storage: script properties, one per comment. No spreadsheet, no extra permissions.
 *  Script properties INVITE and ADMIN hold the two secrets. */
var MAX = 400;
function store_() { return PropertiesService.getScriptProperties(); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v, n) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, n); }
function all_() {
  var p = store_().getProperties(), a = [];
  for (var k in p) if (k.indexOf('c:') === 0) { try { var c = JSON.parse(p[k]); c.id = k.slice(2); a.push(c); } catch (e) {} }
  return a.sort(function (x, y) { return y.t - x.t; });
}
function public_() {
  return all_().filter(function (c) { return c.s === 1; }).map(function (c) { return { name: c.n, company: c.c, text: c.x, stars: c.r, t: c.t }; });
}
function settings_() { return { theme: store_().getProperty('THEME') === 'light' ? 'light' : 'dark' }; }
function doGet() {
  var cache = CacheService.getScriptCache(), hit = cache.get('list');
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  var s = JSON.stringify({ ok: true, items: public_(), settings: settings_() });
  if (s.length < 90000) cache.put('list', s, 300);
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  var b; try { b = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'bad request' }); }
  var P = store_(), cache = CacheService.getScriptCache();
  if (b.action === 'add') {
    if (b.website) return out_({ ok: true, live: false });
    var n = clean_(b.name, 60), c = clean_(b.company, 80), x = clean_(b.text, 900), r = Math.round(Number(b.stars) || 0);
    if (n.length < 2 || x.length < 4) return out_({ ok: false, error: 'missing' });
    if (r < 0 || r > 5) r = 0;
    var lock = LockService.getScriptLock(); lock.waitLock(15000);
    try {
      var used = Number(cache.get('rate') || 0); if (used >= 40) return out_({ ok: false, error: 'busy' });
      cache.put('rate', String(used + 1), 3600);
      var list = all_(); if (list.length >= MAX) return out_({ ok: false, error: 'full' });
      if (list.some(function (o) { return o.n === n && o.x === x; })) return out_({ ok: true, live: false, duplicate: true });
      var inv = P.getProperty('INVITE'), live = !!inv && b.invite === inv && !/https?:\/\/|www\./i.test(x + n + c);
      P.setProperty('c:' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), JSON.stringify({ n: n, c: c, x: x, r: r, t: Date.now(), s: live ? 1 : 0 }));
      cache.remove('list');
      return out_({ ok: true, live: live });
    } finally { lock.releaseLock(); }
  }
  var adm = P.getProperty('ADMIN');
  if (!adm || b.key !== adm) { Utilities.sleep(700); return out_({ ok: false, error: 'key' }); }
  if (b.action === 'all') return out_({ ok: true, items: all_(), invite: P.getProperty('INVITE'), settings: settings_() });
  if (b.action === 'theme') { P.setProperty('THEME', b.theme === 'light' ? 'light' : 'dark'); cache.remove('list'); return out_({ ok: true, settings: settings_() }); }
  if (b.action === 'set' || b.action === 'remove') {
    var k = 'c:' + clean_(b.id, 30), v = P.getProperty(k); if (!v) return out_({ ok: false, error: 'not found' });
    if (b.action === 'remove') P.deleteProperty(k); else { var o = JSON.parse(v); o.s = b.show ? 1 : 0; P.setProperty(k, JSON.stringify(o)); }
    cache.remove('list'); return out_({ ok: true, items: all_() });
  }
  return out_({ ok: false, error: 'action' });
}
/** Run once from the editor: creates the two secrets and prints them. */
function setup() {
  var P = store_();
  if (!P.getProperty('INVITE')) P.setProperty('INVITE', Utilities.getUuid().replace(/-/g, '').slice(0, 8));
  if (!P.getProperty('ADMIN')) P.setProperty('ADMIN', Utilities.getUuid().replace(/-/g, ''));
  console.log('INVITE ' + P.getProperty('INVITE')); console.log('ADMIN ' + P.getProperty('ADMIN'));
}
