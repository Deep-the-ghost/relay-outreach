const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const props=new Map([['GEMINI_API_KEY','mock']])
let sent=0, status=200,quota=5,fail=false
const ctx={
 PropertiesService:{getScriptProperties:()=>({getProperty:k=>props.get(k),setProperty:(k,v)=>props.set(k,v)})},
 LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
 Utilities:{DigestAlgorithm:{SHA_256:1},computeDigest:(_,v)=>v,base64EncodeWebSafe:v=>v},
 UrlFetchApp:{fetch(url,opts){
  assert.equal(opts.headers['x-goog-api-key'],'mock')
  assert(!url.includes('mock'))
  return {getResponseCode:()=>status,getContentText:()=>JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({subject:'Hello',body:'Test'})}]}}]})}
 }},
 MailApp:{getRemainingDailyQuota:()=>quota,sendEmail(){sent++;if(fail)throw Error('lost response')}}
}
vm.runInNewContext(fs.readFileSync(__dirname+'/Code.gs','utf8'),ctx)
const id=crypto.randomUUID(),send=(to,subject='Hi')=>ctx.deliver(id,to,subject,'Body')
assert.equal(ctx.draft('Offer','Sender','{}').subject,'Hello')
status=429
assert.throws(()=>ctx.draft('Offer','Sender','{}'),/quota/)
for(const addr of ['a@example.org','bad','a@b.co,b@b.co','a@b.co\r\nBcc: x@y.com','x..y@test.co'])assert.throws(()=>send(addr))
assert.throws(()=>send('a@test.co','Hello\nBcc: x@y.co'))
assert.equal(sent,0)
send('a@test.co')
assert.throws(()=>send('A@test.co'),/attempted/)
quota=0
assert.throws(()=>send('b@test.co'),/quota/)
quota=1;fail=true
assert.throws(()=>send('c@test.co'),/lost/)
assert.throws(()=>send('c@test.co'),/attempted/)
assert.equal(sent,2)
console.log('Mocked Gemini, mail validation, quota and duplicate protection passed')