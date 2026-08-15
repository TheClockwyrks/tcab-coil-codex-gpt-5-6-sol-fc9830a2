import { chromium } from 'playwright';
import fs from 'node:fs/promises';
await fs.mkdir('proof',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const context=await browser.newContext({viewport:{width:1280,height:720}});
const page=await context.newPage();
await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
await page.evaluate(()=>localStorage.setItem('coil.best','640'));
await page.reload({waitUntil:'networkidle'});
await page.evaluate(()=>window.__coil.reset({seed:4242}));
await page.screenshot({path:'proof/title.png'});

await page.evaluate(()=>{const c=window.__coil;c.startRound();c.setSnake([
 {col:18,row:10},{col:17,row:10},{col:16,row:10},{col:15,row:10},{col:14,row:10},
 {col:13,row:10},{col:12,row:10},{col:12,row:9},{col:12,row:8},{col:11,row:8},
 {col:10,row:8},{col:9,row:8},{col:9,row:7},{col:9,row:6}], 'right');
 c.setPellet({col:3,row:16});c.setScore(180);c.setCombo(5,2.65);c.step(0)});
await page.waitForTimeout(150);
await page.screenshot({path:'proof/gameplay.png'});

await page.evaluate(()=>{const c=window.__coil;c.setSnake([{col:1,row:8},{col:2,row:8},{col:3,row:8},{col:4,row:8},{col:5,row:8},{col:6,row:8}], 'left');c.step(1)});
await page.waitForTimeout(120);
await page.screenshot({path:'proof/game-over.png'});

await context.close();
const videoContext=await browser.newContext({viewport:{width:1280,height:720},recordVideo:{dir:'proof/video-tmp',size:{width:1280,height:720}}});
const videoPage=await videoContext.newPage();
await videoPage.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
await videoPage.evaluate(()=>{const c=window.__coil;c.reset({seed:7});c.startRound();c.setSnake([{col:12,row:9},{col:11,row:9},{col:10,row:9},{col:9,row:9},{col:8,row:9},{col:7,row:9}], 'right');c.setCombo(2,2.8);c.setPellet({col:13,row:9});c.step(1);c.setAutoStep(true)});
await videoPage.waitForTimeout(3100);
await videoPage.evaluate(()=>window.__coil.setAutoStep(false));
const video=videoPage.video();
await videoContext.close();
if(video)await video.saveAs('proof/combo.webm');
await browser.close();
await fs.rm('proof/video-tmp',{recursive:true,force:true});
