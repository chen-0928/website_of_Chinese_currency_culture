import fs from 'node:fs'
import vm from 'node:vm'
const read=p=>fs.readFileSync('dist/client/'+p,'utf8')
const sandbox={}; sandbox.window=sandbox
vm.runInNewContext(['collection.js','stories.js','topics.js','reader.js'].map(read).join('\n;\n')+'\n;window.catalog=COLLECTION.map(c=>[c.stem,c.title,c.detail||"",chapters.find(a=>a[0]===c.period).slice(5,8).join("。")]);',sandbox)
for(const c of sandbox.COLLECTION)if(!fs.existsSync('dist/client/'+c.cut))throw Error(c.title)
console.log('Verified exhibit assets:',sandbox.catalog.length)
const home=read('index.html')
const src=fs.readFileSync('worker/guide.mjs','utf8')
fs.mkdirSync('dist/server',{recursive:true})
fs.writeFileSync('dist/server/index.js','const catalog='+JSON.stringify(sandbox.catalog)+',home='+JSON.stringify(home)+';\n'+src)