import type { Field, Scenario } from '../core/types'
export const controls: Field[] = [
  {key:'travelLimit',label:'行程允许偏差',type:'number',unit:'%',min:0,max:25,step:0.5},
  {key:'minimum',label:'负载效率目标',type:'number',unit:'%',min:0,max:100,step:1},
]
export const scenarios: Scenario[] = [
  {name:'常规读尺',description:'基础课堂，检查明显异常和低效组合。',values:{travelLimit:4,minimum:70}},
  {name:'精读方案',description:'精确核对行程并提高负载效率目标。',values:{travelLimit:1,minimum:78}},
  {name:'粗尺复盘',description:'放宽刻度误差，仍检查能量守恒。',values:{travelLimit:8,minimum:60}},
]
