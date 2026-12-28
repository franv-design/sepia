import { generate, mix, type Cell, type Geometry } from "./engine"

export type PatternValues = Pick<Geometry, "clustering" | "scale" | "breaks">
export const patternNames = ["Uniform", "Mottle", "Disruptive"] as const
export const originalPatterns: PatternValues[] = [
  { clustering: 12, scale: 95, breaks: 0 },
  { clustering: 83, scale: 235, breaks: 7 },
  { clustering: 69, scale: 395, breaks: 54 },
]
export const geometry = {
  seed: 445105922, width: 1440, height: 810, density: 1700,
  size: 6, activation: 70, contrast: 100, irregularity: 19, deformation: 81,
}
export type Easing = "smooth" | "linear"
export type MotionSettings = { hold: number; transition: number; easing: Easing }
export const mixValue = (a: number, b: number, t: number) => t === 0 ? a : t === 1 ? b : a + (b-a)*t
export const ease = (t: number, easing: Easing) => easing === "smooth" ? t*t*(3-2*t) : t
export const duration = (s: MotionSettings) => 3*(s.hold+s.transition)
export function timeline(time: number, settings: MotionSettings) {
  const block = settings.hold + settings.transition
  const total = duration(settings)
  const wrapped = ((time % total) + total) % total
  const segment = Math.min(2, Math.floor(wrapped/block))
  const local = wrapped-segment*block
  const fraction = Math.max(0, Math.min(1, (local-settings.hold)/settings.transition))
  return { segment, fraction: ease(fraction, settings.easing) }
}
export function valuesAt(a: PatternValues, b: PatternValues, t: number): PatternValues {
  return { clustering: mixValue(a.clustering,b.clustering,t), scale: mixValue(a.scale,b.scale,t), breaks: mixValue(a.breaks,b.breaks,t) }
}
export const sampleCount = 24
type Frame = Map<number, Cell>
export type MotionFrames = Frame[][]
export function makeFrames(patterns: PatternValues[]): MotionFrames {
  return patterns.map((a, i) => Array.from({length: sampleCount+1}, (_, j) =>
    new Map(generate({...geometry, ...valuesAt(a,patterns[(i+1)%3],j/sampleCount)}).map(c=>[c.index,c]))
  ))
}
export type MotionCell = Pick<Cell,"points"|"index"> & { opacity: number }
const opacity = (cell: Cell | undefined) => cell ? Number((0.1+0.9*cell.active).toFixed(3)) : 0
export function cellsAt(frames: MotionFrames, segment: number, fraction: number): MotionCell[] {
  const sample = Math.max(0,Math.min(sampleCount, fraction*sampleCount))
  const i = Math.min(sampleCount-1,Math.floor(sample))
  const t = sample-i
  const a=frames[segment][i], b=frames[segment][i+1]
  const ids = [...new Set([...a.keys(),...b.keys()])].sort((x,y)=>x-y)
  const result: MotionCell[] = []
  for (const index of ids) {
    const ca=a.get(index), cb=b.get(index)
    const alpha=mixValue(opacity(ca),opacity(cb),t)
    if (alpha<=0) continue
    const pa=(ca??cb)!.points, pb=(cb??ca)!.points
    result.push({index,opacity:alpha,points:pa.map((p,j): [number,number]=>[
      mixValue(p[0],pb[j][0],t),
      mixValue(p[1],pb[j][1],t),
    ])})
  }
  return result
}
export function pigment(index: number) {
  return mix(geometry.seed+index+0x154ad)<0.5 ? "#0065B3" : "#003C6B"
}
export function drawFrame(canvas: HTMLCanvasElement, frames: MotionFrames, time: number, settings: MotionSettings, background: string | null = "#FBFAF9") {
  const ctx=canvas.getContext("2d")
  if (!ctx) throw Error("Canvas unavailable")
  ctx.setTransform(1,0,0,1,0,0)
  ctx.globalAlpha=1
  ctx.clearRect(0,0,canvas.width,canvas.height)
  if (background !== null) {
    ctx.fillStyle=background
    ctx.fillRect(0,0,canvas.width,canvas.height)
  }
  const zoom=Math.max(canvas.width/geometry.width,canvas.height/geometry.height)
  ctx.setTransform(zoom,0,0,zoom,(canvas.width-geometry.width*zoom)/2,(canvas.height-geometry.height*zoom)/2)
  const {segment,fraction}=timeline(time,settings)
  for(const cell of cellsAt(frames,segment,fraction)){
    const p=cell.points
    const mid=(i:number): [number,number] => {
      const a=p[i], b=p[(i+1)%p.length]
      return [(a[0]+b[0])/2,(a[1]+b[1])/2]
    }
    ctx.beginPath()
    ctx.moveTo(...mid(p.length-1))
    for(let i=0;i<p.length;i++) ctx.quadraticCurveTo(...p[i],...mid(i))
    ctx.closePath()
    ctx.fillStyle=pigment(cell.index)
    ctx.globalAlpha=cell.opacity
    ctx.fill()
  }
  ctx.globalAlpha=1
}
