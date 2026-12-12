import type { Finding, Item, Mark, Parameters, PlotBlock, Result } from '../core/types'

export function evaluate(items: Item[], p: Parameters): Result {
  const findings: Finding[] = [], marks: Mark[] = [], blocks: PlotBlock[] = []
  let inputSum=0, usefulSum=0, losses=0, low=0
  for (const {id,name,values:v} of items) {
    const expected = +v.strands * +v.height
    const deviation = 100 * (+v.travel-expected)/expected
    const input = +v.force * +v.travel / 100
    const payload = +v.load * +v.height / 100
    const moving = +v.wheel * +v.height / 100
    const rest = input-payload-moving
    const reasons = []
    if (!Number.isInteger(+v.strands)) reasons.push('承重段数需为整数')
    if (Math.abs(deviation)>+p.travelLimit+1e-8) reasons.push('行程超差')
    if (rest < -1e-8) reasons.push(`输入比两项势能少 ${(-rest).toFixed(3)} J`)
    const check = `理想行程 ${expected.toFixed(1)} cm，偏差 ${deviation.toFixed(1)}%`
    if (reasons.length || !(input>0 && expected>0)) {
      findings.push({id,title:name,tone:'warn',value:'重测',detail:expected>0 && input>0 ? `${check}。${reasons.join('，')}。` : '请核对非零拉力和位移。'})
      continue
    }
    const ratio = 100*payload/input
    const under = ratio+1e-8<+p.minimum
    if (under) low++
    inputSum+=input
    usefulSum+=payload
    losses+=Math.max(0,rest)
    const y = marks.length*23+2
    const x = 400*payload/input, end = Math.min(400,400*(payload+moving)/input)
    if (marks.length<8) blocks.push(
      {x:0,y,width:Math.min(x,400),height:18,tone:'good',label:'负载'},
      {x:Math.min(x,400),y,width:Math.max(0,end-x),height:18,tone:'neutral',label:'动轮'},
      {x:end,y,width:400-end,height:18,tone:'warn',label:'其余'},
    )
    marks.push({label:name,value:+ratio.toFixed(1),limit:+p.minimum})
    findings.push({id,title:name,tone:under?'warn':'good',value:`${ratio.toFixed(1)}%${under?' 低效':''}`,
      detail:`${check}。输入 ${input.toFixed(3)} J，负载 ${payload.toFixed(3)} J，动轮 ${moving.toFixed(3)} J，余耗 ${Math.max(0,rest).toFixed(3)} J。`})
  }
  return {
    headline:`行程容差 ${p.travelLimit}% · ${items.length-marks.length} 组重测`,
    summary:marks.length?'上图各行按输入功归一，依次为负载、动轮和其余损耗。下图比较负载效率与目标。':'录入有效行程和平均拉力后可查看功耗占比。',
    metrics:[{label:'合计效率',value:inputSum?`${(100*usefulSum/inputSum).toFixed(1)}%`:'—',detail:`纳入 ${marks.length} 组`},
      {label:'其余损耗',value:`${losses.toFixed(3)} J`,detail:'已扣除动轮增势能'},
      {label:'低效组合',value:`${low} 组`,detail:`低于目标 ${p.minimum}%`}],
    findings,plot:{title:'提升功分配和负载效率',unit:'%',variant:'stack',marks,
      layout:blocks.length?{width:400,height:23*Math.min(8,marks.length),blocks}:undefined},
  }
}
