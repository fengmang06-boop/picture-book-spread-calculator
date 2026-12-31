const check = require('./page-size.js')
const assert = require('node:assert/strict')
let tests=0
for(const [w,h] of [[6,9],[7,10],[8,10],[8.25,8.25],[8.5,8.5],[8.5,11]]){
 for(const bleed of [true,false]){
  const W=w*72+(bleed?9:0),H=h*72+(bleed?18:0)
  function test(x,y,pattern,changes={}){
   const media=[-4,10,x-4,y+10]
   const result=check({media,crop:media,rotation:0,unit:1,...changes},w,h,bleed)
   assert.match(result.issue,pattern)
   tests++
  }
  test(W,H,/^$/)
  test(W-0.009,H,/^$/)
  test(W-0.011,H,/Unexpected/)
  test(2*W,H,/spread/)
  test(W,H,/CropBox/,{crop:[0,0,W,H]})
  test(H,W,/rotation/,{rotation:90})
  test(W,H,/Invalid/,{rotation:15})
  test(W/2,H/2,/Custom/,{unit:2})
  test(W,H,/Invalid/,{unit:0})
  test(W,H,/Invalid/,{crop:[1,1,0,0]})
  test(W,H,/Invalid/,{media:[]})
  test(w*72+(bleed?0:9),h*72+(bleed?0:18),bleed?/Trim only/:/Includes bleed/)
 }
}
console.log(tests,'page geometry tests passed')

