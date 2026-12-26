import {evaluate,parse} from './ai.mjs'
import assert from 'node:assert/strict'
assert.throws(()=>parse('Q\nQ | A | -3'))
for(const [actual,verdict,n,expected] of [['Paris','Yes',4,true],['London','Yes',4,false],['Paris','No',4,false],['Paris','Yes',45,false]]){
  const r=await evaluate('Reply\nCapital? | Paris | 10',{generate:async p=>({text:p.startsWith('Expected:')?verdict:actual,tokens:n})})
  assert.equal(r.pass,expected)
}
