// Quick SEO audit of the built site: one line per page.
const fs = require('fs'), path = require('path');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
for (const f of walk('dist')) {
  const h = fs.readFileSync(f, 'utf8');
  const title = (h.match(/<title>([^<]*)/) || [])[1] || '';
  const desc = (h.match(/name="description" content="([^"]*)/) || [])[1] || '';
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  const noAlt = (h.match(/<img(?![^>]*\balt=)[^>]*>/g) || []).length;
  const hreflang = (h.match(/rel="alternate" hreflang=/g) || []).length;
  const canonical = /rel="canonical"/.test(h);
  const ld = (h.match(/application\/ld\+json/g) || []).length;
  console.log(f.split(path.sep).slice(1).join('/').padEnd(52), `h1:${h1} title:${title.length} desc:${desc.length} noalt:${noAlt} hreflang:${hreflang} canon:${canonical} ld:${ld}`);
}
