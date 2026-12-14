import { chromium } from "@playwright/test";
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1521,height:900}});
await page.goto("http://127.0.0.1:3107/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(1500);
const local=await page.evaluate(()=>{
  const imgs=[...document.querySelectorAll("img")].filter(i=>/team\.webp|back\.png|front\.png/.test(i.src));
  return imgs.map(i=>({src:i.getAttribute("src"),nw:i.naturalWidth,nh:i.naturalHeight,cls:i.className,cs:(()=>{const s=getComputedStyle(i);return {maskSize:s.maskSize,maskImage:s.maskImage.slice(0,90),objectFit:s.objectFit,mix:s.mixBlendMode}})()}));
});
console.log("LOCAL",JSON.stringify(local,null,1));
await page.goto("https://www.humaan.com/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(2500);
const ref=await page.evaluate(()=>{
  const scene=document.querySelector('[class*="about-midpage-banner__hero"]');
  const wrap=scene.querySelector('[class*="image-wrapper"]');
  const out=[];
  const walk=(el,d)=>{ if(d>4)return; const cs=getComputedStyle(el); out.push({d,tag:el.tagName.toLowerCase(),cls:(typeof el.className==="string"?el.className:"").slice(0,70),maskSize:cs.maskSize,maskImage:cs.maskImage.slice(0,90),clipPath:cs.clipPath,z:cs.zIndex,pos:cs.position,transform:cs.transform}); [...el.children].forEach(c=>walk(c,d+1)); };
  walk(wrap,0);
  return out;
});
console.log("REF",JSON.stringify(ref,null,1));
await browser.close();
