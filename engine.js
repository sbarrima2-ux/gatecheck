function analyze(input) {
  let failed=0, total=0
  const lines=input.trim().split(/\r?\n/).map((line,i)=>{
    const parts=line.split('|').map(s=>s.trim())
    const [name,expected,reply,tokens,limit]=parts
    if(parts.length!==5 || !name || !expected || ![tokens,limit].every(s=>/^\d+$/.test(s)&&Number.isSafeInteger(+s)))
      throw Error('Check the five fields on line '+(i+1))
    const issues=[]
    if(!reply.toLowerCase().includes(expected.toLowerCase())) issues.push('missing “'+expected+'”')
    if(+tokens>+limit) issues.push((tokens-limit)+((tokens-limit)===1?' token over':' tokens over'))
    total+=+tokens
    if(issues.length) failed++
    return (issues.length?'FAIL':'PASS')+'  '+name+'  '+issues.join(', ')
  })
  return {status:failed?'Gate blocked':'Gate passed',failed,details:[lines.length-failed+' / '+lines.length+' passed',total+(total===1?' token':' tokens')],output:lines.join('\n\n')}
}

if (typeof module !== 'undefined') module.exports = analyze
