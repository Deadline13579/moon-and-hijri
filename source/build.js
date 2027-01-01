// Builds the website's index.html from source/index.html. Run: node source/build.js
// source/index.html is the page to edit. It is also the exact file used for the private Claude version.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
let s=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const rep=(a,b)=>{if(s.split(a).length!==2)throw new Error('expected one match: '+a.slice(0,60));s=s.replace(a,()=>b)};
s=s.replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]+>/,'<link rel="stylesheet" href="fonts.css">');
rep('<script src="https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js"></script>','<script src="astronomy.js"></script>');
rep('user-scalable=no">','user-scalable=no,viewport-fit=cover">');
s=s.replace(/<meta name="claude:search"[^>]+>/,`<meta name="description" content="Moon phases on a ring of Hijri nights, the sky over Malé or your own location, a Hijri calendar and tide strength. New days begin at Maghrib.">
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png?v=3"><link rel="icon" href="icon-192.png?v=3">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Moon &amp; Hijri"><meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="theme-color" content="#000000">`);
rep('body{padding-bottom:74px}','body{padding:env(safe-area-inset-top,0px) 0 calc(74px + env(safe-area-inset-bottom,0px))}');
rep('</body>',"<script>if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script>\n</body>");
const build=require('crypto').createHash('sha1').update(s).digest('hex').slice(0,10);
fs.writeFileSync(path.join(R,'index.html'),s);
// a new build number makes open copies of the app reload themselves
const U=path.join(R,'updates.json'),d=JSON.parse(fs.readFileSync(U));d.build=build;fs.writeFileSync(U,JSON.stringify(d,null,2)+'\n');
console.log(build);
