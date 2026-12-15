import {chromium} from 'playwright-core'
import {person} from './content.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'chrome'})
try{
let p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
p.setDefaultTimeout(6000)
p.on('pageerror',e=>console.log(e))
await p.goto('http://127.0.0.1:5190/#about')
for(let id of ['about','contact','work','project-01','project-06']){
await p.evaluate(id=>location.hash=id,id)
await p.waitForTimeout(400)
console.log(id,await p.locator('main').evaluate(m=>[m.scrollWidth,m.clientWidth,m.innerText.slice(0,72)]))
if(id==='contact'){
for(let link of [...Object.values(person.links),'mailto:'+person.email])assert.equal(await p.locator('main a[href="'+link+'"]').count(),1)
const [download]=await Promise.all([p.waitForEvent('download'),p.locator('main a[download]').click()])
assert(fs.readFileSync(await download.path()).equals(fs.readFileSync('C:/Users/Abhinav/Desktop/Abhinav_Reddy_Resume.pdf')))
console.log('Download identical')}
await p.screenshot({path:'previews/profile-'+id+'.jpg'})}
}finally{await b.close()}
