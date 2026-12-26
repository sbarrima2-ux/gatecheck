function analyze(input) {
  const normalize = s => s.normalize('NFC').toLowerCase().replace(/\s+/g,' ')
  const word = /[\p{L}\p{N}\p{M}_]/u
  function matches(reply, expected) {
    if (expected.startsWith('=')) return reply===expected.slice(1).trim()
    const escaped=expected.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
    const edge=word.source
    const left=word.test([...expected][0]) ? '(?<!'+edge+')' : ''
    const right=word.test([...expected].at(-1)) ? '(?!'+edge+')' : ''
    return new RegExp(left+escaped+right,'u').test(reply)
  }
  let failed=0, total=0
  const lines=input.trim().split(/\r?\n/).map((line,i)=>{
    const parts=line.split('|').map(s=>s.trim())
    const [name,expected,reply,tokens,limit]=parts
    if(parts.length!==5 || !name || !expected || expected==='=' || expected.length>2000 ||
        ![tokens,limit].every(s=>/^\d+$/.test(s)&&Number.isSafeInteger(+s)))
      throw Error('Check the five fields on line '+(i+1))
    const issues=[]
    if(!matches(normalize(reply),normalize(expected))) issues.push('expected “'+expected+'”')
    if(+tokens>+limit) issues.push((tokens-limit)+((tokens-limit)===1?' token over':' tokens over'))
    total+=+tokens
    if(!Number.isSafeInteger(total)) throw Error('Combined token count is too large.')
    if(issues.length) failed++
    return (issues.length?'FAIL':'PASS')+'  '+name+'  ·  '+tokens+'/'+limit+' tokens  '+issues.join(', ')
  })
  return {status:failed?'Gate blocked':'Gate passed',failed,details:[lines.length-failed+' / '+lines.length+' passed',total+(total===1?' token':' tokens')],output:lines.join('\n\n')}
}

if (typeof module !== 'undefined') module.exports = analyze
