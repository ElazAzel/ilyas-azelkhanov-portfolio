import {chromium} from 'playwright';
import {strict as assert} from 'node:assert';
import {pathToFileURL} from 'node:url';
import {existsSync} from 'node:fs';

const chrome = process.env.BIO_BROWSER || (existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe')?'chrome':undefined);
const browser=await chromium.launch({channel:chrome});
const url=pathToFileURL(process.argv[2] || 'public/bio/index.html').href;
const errors=[];
const shots=process.env.BIO_SHOTS;
try {
for(const width of [375,320,768,1440]){
  const p=await browser.newPage({viewport:{width,height:830},reducedMotion:width===375?'no-preference':'reduce',hasTouch:width<600});
  p.setDefaultTimeout(3500);
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);
  await p.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,img=>{img.loading='eager';return img.decode()}))});
  const el=s=>p.locator(s);
  const click=async s=>width<600?el(s).tap():el(s).click();
  assert.equal(await el('.sc').count(),6);
  if(width===375)await click('#pz');
  for(let i=0;i<6;i++){
    const before=await el('.sc').evaluateAll(a=>a.findIndex(b=>b.classList.contains('on')));
    await click('#next');
    assert.equal(await el('.sc').evaluateAll(a=>a.findIndex(b=>b.classList.contains('on'))),(before+1)%6);
  }
  await click('#more');
  assert.equal(await el('#logos li:visible').count(),29);
  await click('#more');
  assert.equal(await el('[data-demo]').count(),0);
  if(shots){
    await p.evaluate(()=>scrollTo(0,0));
    await p.screenshot({path:shots+'/after'+width+'.png',fullPage:true,animations:'disabled'});
  }
  const cases={studio:['cut','caption'],flow:['100','approve'],mola:['capp','350','order','ready'],og:['meeting','refine']};
  assert.equal(await el('[aria-labelledby=h-own] [data-d]').count(),4);
  for(const [id,actions] of Object.entries(cases)){
    const trigger='[data-d="'+id+'"]';
    await click(trigger);
    await el('dialog[open]').waitFor();
    const initial=await el('.sample').innerText();
    for(const key of actions)await click('[data-action="'+key+'"]');
    const result=await el('.sample').innerText();
    assert.match(result,{studio:/субтитр/,flow:/12\s000/,mola:/350 мл/,og:/решений/}[id]);
    if(id==='og')assert.equal(await el('.choices a').getAttribute('href'),'https://t.me/elazart_bot?start=open_courses_start');
    assert(await el('dialog').evaluate(d=>d.scrollWidth<=d.clientWidth));
    if(shots&&width===375) await p.screenshot({path:shots+'/'+id+'.png',animations:'disabled'});
    await click('[data-action=reset]');
    assert.equal(await el('.sample').innerText(),initial);
    await click('[data-action="'+actions[0]+'"]');
    await p.keyboard.press('Escape');
    await el('dialog').waitFor({state:'hidden'});
    await el(trigger).focus(); await p.keyboard.press('Enter');
    assert.equal(await el('.sample').innerText(),initial);
    await click('#dlg-x');
    await p.waitForFunction(()=>document.documentElement.style.overflow==='');
  }
  for(const id of ['alippe','arch','linkmax','tusa','hack','dba','babson','course','bic','crack']){
    await click('[data-d="'+id+'"]');
    assert.equal(await el('#dlg-t').count(),1);
    if(['alippe','arch','linkmax','tusa'].includes(id)){
      assert.equal(await el('#dlg-b a,#dlg-b button,.demo').count(),0);
      assert.match(await el('.status').innerText(),/заморожен/);
    }
    await click('#dlg-x');
  }
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(p.url(),url);
  console.log(width,'OK');
  await p.close();
}
assert.deepEqual(errors,[]);
}finally{await browser.close()}
