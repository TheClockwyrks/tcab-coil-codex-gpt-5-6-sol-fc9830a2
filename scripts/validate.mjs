import { chromium } from 'playwright';
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:720}});
const errors=[];page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});page.on('pageerror',e=>errors.push(String(e)));
await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
const title=await page.evaluate(()=>window.__coil.snapshot());
const result=await page.evaluate(()=>{const c=window.__coil;c.reset({seed:99});c.startRound();const initial=c.snapshot();c.setPellet({col:16,row:8});c.step(1);const eat1=c.snapshot();c.setPellet({col:17,row:8});c.step(1);const eat2=c.snapshot();c.press('ArrowDown');c.press('ArrowLeft');c.step(2);const turned=c.snapshot();let invalid='';try{c.step(1.5)}catch(e){invalid=String(e)}return{initial,eat1,eat2,turned,invalid}});
const responses=await page.evaluate(async()=>Promise.all(['./snake/body-straight.png','./snake/body-corner.png','./snake/tail.png','./snake/head/head-1.png','./audio/eat.wav','./audio/combo.wav','./audio/death.wav','./audio/coil-loop.wav'].map(async u=>[u,(await fetch(u)).status])));
console.log(JSON.stringify({title,result,responses,errors},null,2));await browser.close();
