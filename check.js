const analyze = require('./engine.js')
const report = analyze(require('node:fs').readFileSync(process.argv[2] || 'cases.txt','utf8'))
console.log(report.output)
if (report.failed) process.exitCode = 1
