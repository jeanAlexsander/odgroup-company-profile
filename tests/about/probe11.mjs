import { chromium } from "@playwright/test";
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1521,height:900}});
await page.goto("https://www.humaan.com/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(2500);
const data=await page.evaluate(()=>{
  const scene=document.querySelector('[class*="about-midpage-banner__hero"]');
  const s=scene.getBoundingClientRect();
  const h2=scene.querySelector("h2");
  const cs=(e,k)=>getComputedStyle(e).getPropertyValue(k);
  const box=(e)=>{const r=e.getBoundingClientRect();return {x:+(r.x-s.x).toFixed(2),y:+(r.y-scrollY-s.y+scrollY).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}};
  // simpler: use offset relative to scene y+scrollY
  const base=scene.getBoundingClientRect().top+scrollY;
  const rel=(e)=>{const r=e.getBoundingClientRect();return {x:+(r.x).toFixed(2),y:+(r.y+scrollY-base).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}};
  const all=[...h2.querySelectorAll("*")].filter(e=>(e.textContent||"").trim());
  return {
    scene:{x:s.x,y:s.y+scrollY,w:s.width,h:s.height,cls:scene.className},
    h2:{box:rel(h2),display:cs(h2,"display"),position:cs(h2,"position"),inset:cs(h2,"inset"),font:cs(h2,"font-size"),lh:cs(h2,"line-height"),align:cs(h2,"align-items"),justify:cs(h2,"justify-content"),pad:cs(h2,"padding"),transform:cs(h2,"transform")},
    kids:[...h2.children].map(e=>({tag:e.tagName.toLowerCase(),cls:(typeof e.className==="string"?e.className:"").slice(0,60),box:rel(e),display:cs(e,"display"),font:cs(e,"font-size"),lh:cs(e,"line-height"),transform:cs(e,"transform"),top:cs(e,"top"),pos:cs(e,"position")})),
    lines:[...h2.querySelectorAll("span,div")].filter(e=>{const t=(e.textContent||"").replace(/\s+/g," ").trim();return t==="We're only"||t==="Humaan"}).map(e=>({tag:e.tagName.toLowerCase(),cls:(typeof e.className==="string"?e.className:"").slice(0,60),text:e.textContent.trim(),box:rel(e),font:cs(e,"font-size"),lh:cs(e,"line-height"),transform:cs(e,"transform"),display:cs(e,"display")}))
  };
});
console.log(JSON.stringify(data,null,1));
await browser.close();
