import { chromium } from "@playwright/test";
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1521,height:900}});
await page.goto("https://www.humaan.com/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(2500);
const d=await page.evaluate(()=>{
  const box=e=>{const r=e.getBoundingClientRect();return {y:+(r.y+scrollY).toFixed(0),h:+r.height.toFixed(0),w:+r.width.toFixed(0),x:+r.x.toFixed(0)}};
  const walk=(el,d)=>d>2?null:({tag:el.tagName.toLowerCase(),cls:(typeof el.className==="string"?el.className:"").slice(0,80),id:el.id||null,box:box(el),kids:[...el.children].slice(0,8).map(c=>walk(c,d+1)).filter(Boolean)});
  return {main:walk(document.querySelector("main"),0),footer:walk(document.querySelector("footer"),0)};
});
console.log(JSON.stringify(d,null,1));
await browser.close();
