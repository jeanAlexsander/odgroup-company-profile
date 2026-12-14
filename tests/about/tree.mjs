import { chromium } from "@playwright/test";
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1521,height:900}});
await page.goto("https://www.humaan.com/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(2500);
const data=await page.evaluate(()=>{
  const els=[...document.querySelectorAll("div,section,figure,footer")];
  const out=[];
  for(const el of els){
    const cls=typeof el.className==="string"?el.className:"";
    if(!/about|group|blue|team|testimonial|logo|careers|footer|values|award|clients|capabilit|quote/i.test(cls)) continue;
    if(el.offsetHeight<80) continue;
    out.push({cls:cls.slice(0,70),tag:el.tagName.toLowerCase(),top:el.offsetTop,h:el.offsetHeight,w:el.offsetWidth,children:el.children.length});
  }
  // dedupe nested by keeping all, sort by top
  out.sort((a,b)=>a.top-b.top||b.h-a.h);
  return out;
});
for(const o of data) console.log(o.top, o.h, o.w, o.tag, o.cls, "kids",o.children);
await browser.close();
