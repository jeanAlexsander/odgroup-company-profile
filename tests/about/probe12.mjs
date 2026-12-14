import { chromium } from "@playwright/test";
const target=process.argv[2];
const base=target==="reference"?"https://www.humaan.com/about":"http://127.0.0.1:3107/about";
const width=Number(process.argv[3]);
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width,height:844}});
await page.goto(base,{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(target==="reference"?2500:1200);
const data=await page.evaluate((target)=>{
  const scene=target==="reference"?document.querySelector('[class*="about-midpage-banner__hero"]'):document.querySelector(".blueScene");
  const base=scene.getBoundingClientRect().top+scrollY;
  const cs=(e,k)=>getComputedStyle(e).getPropertyValue(k);
  const rel=(e)=>{const r=e.getBoundingClientRect();return {x:+(r.x).toFixed(2),y:+(r.y+scrollY-base).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}};
  const h2=scene.querySelector("h2");
  const lines=[...h2.querySelectorAll("*")].filter(e=>{const t=(e.textContent||"").replace(/\s+/g," ").trim();return t==="We're only"||t==="Humaan"}).map(e=>({tag:e.tagName.toLowerCase(),text:e.textContent.trim(),box:rel(e),font:cs(e,"font-size"),lh:cs(e,"line-height"),transform:cs(e,"transform"),top:cs(e,"top"),display:cs(e,"display"),pos:cs(e,"position")}));
  return {scene:{w:scene.getBoundingClientRect().width,h:scene.getBoundingClientRect().height,cls:scene.className},h2:{box:rel(h2),font:cs(h2,"font-size"),lh:cs(h2,"line-height"),pos:cs(h2,"position"),transform:cs(h2,"transform"),height:cs(h2,"height")},lines};
},target);
console.log(JSON.stringify(data,null,1));
await browser.close();
