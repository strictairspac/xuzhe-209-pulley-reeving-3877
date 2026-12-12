import type { Field, Item } from '../core/types'
export const fields: Field[] = [
  {key:'strands',label:'承重段',type:'number',min:1,max:12,step:1},
  {key:'load',label:'负载重力',unit:'N',type:'number',min:0.1,max:50,step:0.1},
  {key:'wheel',label:'动轮重力',unit:'N',type:'number',min:0,max:10,step:0.1},
  {key:'height',label:'升高',unit:'cm',type:'number',min:1,max:100,step:0.1},
  {key:'travel',label:'绳端行程',unit:'cm',type:'number',min:0.1,max:1200,step:0.1},
  {key:'force',label:'平均拉力',unit:'N',type:'number',min:0.01,max:80,step:0.01},
]
export const seedRecords: Item[] = [
  {id:'p1',name:'双段短程',group:'木轮',note:'标线对齐',values:{strands:2,load:6,wheel:0.8,height:20,travel:40,force:3.8}},
  {id:'p2',name:'双段长程',group:'木轮',note:'终点有视差',values:{strands:2,load:6,wheel:0.8,height:30,travel:61.5,force:3.7}},
  {id:'p3',name:'三段轻载',group:'铝轮',note:'附挂钩',values:{strands:3,load:3,wheel:1.2,height:25,travel:75,force:1.64}},
  {id:'p4',name:'三段偏移',group:'铝轮',note:'读尺起点有疑问',values:{strands:3,load:7,wheel:1.2,height:20,travel:64,force:3.15}},
  {id:'p5',name:'四段重载',group:'复轮',note:'两只动轮合计',values:{strands:4,load:12,wheel:2,height:16,travel:64,force:3.9}},
  {id:'p6',name:'四段复测',group:'复轮',note:'检查测力计零位',values:{strands:4,load:12,wheel:2,height:16,travel:64,force:3.3}},
]
