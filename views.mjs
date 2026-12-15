import {chromium} from 'playwright-core'
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1366,height:810}})
p.on('pageerror',e=>console.log(e));p.on('console',m=>console.log(m.text().slice(0,200)))
await p.goto('http://127.0.0.1:5190/#island-2')
for(let i of [2,4]){
await p.evaluate(i=>location.hash='island-'+i,i)
await p.waitForTimeout(2700)
await p.screenshot({path:'previews/site'+i+'.jpg',quality:94})
await p.locator('.otherView').click()
await p.waitForTimeout(2500)
await p.screenshot({path:'previews/alt'+i+'.jpg',quality:94})
}
}finally{await b.close()}
