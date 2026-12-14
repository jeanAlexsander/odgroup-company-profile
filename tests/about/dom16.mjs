import { chromium } from "@playwright/test";
for (const width of [390,360]) {
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width,height:844}});
await page.goto("https://www.humaan.com/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(2000);
await page.evaluate(()=>document.fonts.ready);
await page.evaluate(async()=>{const s=innerHeight*.7;for(let y=0;y<document.body.scrollHeight;y+=s){scrollTo(0,y);await new Promise(r=>setTimeout(r,50));}scrollTo(0,0);});
await page.waitForTimeout(600);
const d=await page.evaluate(()=>{
  const box=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:+r.x.toFixed(2),y:+(r.y+scrollY).toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2)}};
  const cs=(e,k)=>e?getComputedStyle(e).getPropertyValue(k):null;
  const team=document.querySelector('div[class$="about-team"]');
  const mobile=team.querySelector('[class*="team__mobile"]');
  const mobKids=mobile?[...mobile.children].map(e=>({tag:e.tagName.toLowerCase(),cls:(typeof e.className==="string"?e.className:"").slice(0,60),box:box(e),display:cs(e,"display"),cols:cs(e,"grid-template-columns"),gap:cs(e,"gap"),mt:cs(e,"margin-top")})):[];
  const cards=[...document.querySelectorAll('div[class$="team-card"]')].slice(20,24).map(c=>({box:box(c),radius:cs(c,"border-radius"),pill:box(c.querySelector('[class$="team-card__pill"]')),pillStyle:{pad:cs(c.querySelector('[class$="team-card__pill"]'),"padding"),radius:cs(c.querySelector('[class$="team-card__pill"]'),"border-radius"),font:cs(c.querySelector('[class$="team-card__pill"]'),"font-size")},name:{pad:cs(c.querySelector('[class$="team-card__name"]'),"padding"),radius:cs(c.querySelector('[class$="team-card__name"]'),"border-radius"),font:cs(c.querySelector('[class$="team-card__name"]'),"font-size")},img:box(c.querySelector("picture"))}));
  const heading=document.querySelector('[class*="footer__heading"] button');
  return {width:innerWidth,team:{box:box(team),mobile:box(mobile)},mobKids,cards,heading:{box:box(heading),font:cs(heading,"font-size"),lh:cs(heading,"line-height"),pad:cs(heading,"padding"),gap:cs(heading,"gap")}};
});
console.log(JSON.stringify(d,null,1));
await browser.close();
}
