const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('public/index.html','utf8');
for(const m of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
assert(html.includes('viewport-fit=cover'));assert(html.includes('safe-area-inset-bottom'));assert(!html.includes('<p class="story">${esc(lev.story)}</p>'));
assert.equal(typeof require('./api/payment.js'),'function');assert(html.includes('Usion.leaderboard.submit(p.level'));assert(!html.includes('/api/leaderboard'));assert(!fs.existsSync('api/leaderboard.js'));
console.log('Syntax and mobile regression checks passed (not full puzzle tests).');
