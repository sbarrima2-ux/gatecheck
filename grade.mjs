import {readFileSync,writeFileSync} from 'node:fs'
import {evaluate} from './ai.mjs'
import {runtime} from './runtime.mjs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8').trim()
const prompt=read('prompt.txt')
if(!prompt || prompt.includes('\n') || prompt.length>500) throw Error('Use one prompt line of up to 500 characters.')
const report=await evaluate(prompt+'\n'+read('golden.txt'),runtime())
const baseline=JSON.parse(read('baseline.json'))
report.budget=Math.floor(baseline.tokens*1.2)
report.pass=report.pass && report.accuracy>=baseline.accuracy && report.tokens<=report.budget
console.log(JSON.stringify(report,null,2))
writeFileSync('report.json',JSON.stringify(report,null,2))
if(!report.pass) process.exitCode=1
