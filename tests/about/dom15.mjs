import { chromium } from "@playwright/test";
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1521,height:900}});
await page.goto("https://www.humaan.com/about",{waitUntil:"domcontentloaded",timeout:60000});
await page.waitForTimeout(2500);
const d=await page.evaluate(()=>{
  const main=document.querySelector("main");
  const wrap=[...main.children].find(c=>c.className&&String(c.className).includes("careers-cta"));
  const team=wrap.children[3];
  const classes=new Set();
  team.querySelectorAll("*").forEach(e=>{if(typeof e.className==="string"&&/team|people|person|profile|grid|col/i.test(e.className))classes.add(e.className.slice(0,90))});
  return {html:team.outerHTML.slice(0,4500),classes:[...classes].slice(0,40),childCount:team.children.length};
});
console.log(JSON.stringify(d,null,1));
await browser.close();
