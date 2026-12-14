import { chromium } from "@playwright/test";
const target=process.argv[2];
const base=target==="reference"?"https://www.humaan.com/about":"http://127.0.0.1:3107/about";
const width=Number(process.argv[3]);
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width,height:width>760?900:844}});
await page.goto(base,{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(target==="reference"?2500:1200);
await page.evaluate(()=>document.fonts.ready);
const data=await page.evaluate((target)=>{
  const box=(el)=>{if(!el)return null;const r=el.getBoundingClientRect();return {x:+r.x.toFixed(2),y:+(r.y+scrollY).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}};
  const cs=(el,k)=>el?getComputedStyle(el).getPropertyValue(k):null;
  const root=target==="reference"?document.querySelector('[class*="about-testimonials"]'):document.querySelector(".quotes");
  const buttons=[...(root?.querySelectorAll("button")||[])];
  return {
    root:box(root),
    children:[...(root?.children||[])].map(e=>({tag:e.tagName.toLowerCase(),cls:typeof e.className==="string"?e.className.slice(0,60):"",box:box(e),display:cs(e,"display"),margin:cs(e,"margin"),padding:cs(e,"padding")})),
    buttons:buttons.map(e=>({label:e.getAttribute("aria-label"),cls:typeof e.className==="string"?e.className.slice(0,50):"",box:box(e),bg:cs(e,"background-color"),radius:cs(e,"border-radius"),font:cs(e,"font-size"),color:cs(e,"color")})),
    allWithAria:[...document.querySelectorAll("[aria-label]")].filter(e=>/testimonial|quote|previous|next/i.test(e.getAttribute("aria-label")||"")).map(e=>({label:e.getAttribute("aria-label"),tag:e.tagName.toLowerCase(),cls:typeof e.className==="string"?e.className.slice(0,40):"",box:box(e)}))
  };
},target);
console.log(JSON.stringify(data,null,1));
await browser.close();
