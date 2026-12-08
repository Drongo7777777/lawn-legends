// Copies the web game into www/ for the iOS / Android app shells (Capacitor).
// Store builds hide the tester feedback link: BETA is switched off in the copy.
import {cpSync,mkdirSync,readFileSync,rmSync,writeFileSync} from 'node:fs';
const out='www';rmSync(out,{recursive:true,force:true});mkdirSync(out);
for(const f of ['index.html','manifest.webmanifest','privacy.html','support.html'])cpSync(f,`${out}/${f}`);
for(const d of ['assets','vendor','icons'])cpSync(d,`${out}/${d}`,{recursive:true});
const html=readFileSync(`${out}/index.html`,'utf8').replace('const BETA=true;','const BETA=false;');
writeFileSync(`${out}/index.html`,html);
console.log('www/ ready: index.html, assets, vendor, icons (BETA off)');
