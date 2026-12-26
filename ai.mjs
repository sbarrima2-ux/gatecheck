export const example='Reply only with the answer.\nWhat is the capital of France? | Paris | 80\nWhat is the capital of Japan? | Tokyo | 80\nWhat is the capital of Germany? | Berlin | 80'
export function parse(text){
  const [instruction,...lines]=text.trim().split(/\r?\n/)
  if(!instruction.trim() || !lines.length || lines.length>8) throw Error('Enter a prompt followed by 1–8 cases.')
  const cases=lines.map((line,i)=>{
    const parts=line.split('|').map(s=>s.trim())
    const [question,expected,limit]=parts
    if(parts.length!==3 || !question || !expected || !/^\d{1,5}$/.test(limit) || !Number(limit))
      throw Error('Check case '+(i+1)+'. Use question | expected | token limit.')
    return {question,expected,limit:Number(limit)}
  })
  return {instruction,cases}
}
export async function evaluate(text,api){
  const {instruction,cases}=parse(text)
  const rows=[]
  const clean=s=>s.toLowerCase().normalize('NFC').trim().replace(/[.!?]+$/,'')
  for(const {question,expected,limit} of cases){
    const reply=await api.generate(instruction+'\nQ: What is the capital of Italy?\nA: Rome\nQ: '+question+'\nA:',12)
    const grade=await api.generate('Expected: Rome\nActual: Rome\nCorrect: Yes\nExpected: 24\nActual: 12\nCorrect: No\nExpected: '+expected+'\nActual: '+reply.text+'\nCorrect:',3)
    const judge=/^yes\b/i.test(grade.text)
    const exact=clean(reply.text)===clean(expected)
    rows.push({question,expected,actual:reply.text,judge,exact,tokens:reply.tokens,limit,
      judgeTokens:grade.tokens,pass:judge&&exact&&reply.tokens<=limit})
  }
  const accuracy=rows.filter(r=>r.exact&&r.judge).length/rows.length
  const tokens=rows.reduce((s,r)=>s+r.tokens,0)
  return {rows,accuracy,tokens,pass:rows.every(r=>r.pass)}
}
export async function run(text,api){
  const report=await evaluate(text,api)
  return {title:report.pass?'Gate passed':'Gate blocked',
    meta:Math.round(100*report.accuracy)+'% accepted · '+report.tokens+' candidate tokens',
    body:report.rows.map(r=>[r.pass?'PASS':'FAIL',r.question,'Model  '+r.actual,'Expected  '+r.expected,
      'Judge  '+(r.judge?'yes':'no')+' · Exact  '+(r.exact?'yes':'no')+' · Tokens  '+r.tokens+'/'+r.limit].join('\n')).join('\n\n')}
}
