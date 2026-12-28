"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { useSystemReducedMotion } from "@/components/adaptive/preferences"
import { drawFrame, duration, makeFrames, originalPatterns, patternNames, timeline, valuesAt, type MotionSettings, type PatternValues } from "./motion-engine"
import { exportVideo } from "./motion-video"

const formats = {
  "Landscape · 16:9": [1920,1080],
  "Square · 1:1": [1080,1080],
  "Portrait · 9:16": [1080,1920],
} as const
type Format = keyof typeof formats
const defaults: MotionSettings = { hold: 2, transition: 4, easing: "smooth" }
const properties = [
  ["Clustering","clustering",0,100,1],
  ["Pattern scale","scale",40,800,5],
  ["Region breaks","breaks",0,100,1],
] as const

export function MotionStudio(){
  const [settings,setSettings]=useState<MotionSettings>(defaults)
  const [patterns,setPatterns]=useState<PatternValues[]>(originalPatterns)
  const [format,setFormat]=useState<Format>("Landscape · 16:9")
  const [time,setTime]=useState(0)
  const [playing,setPlaying]=useState(false)
  const [loop,setLoop]=useState(true)
  const [recording,setRecording]=useState(false)
  const [progress,setProgress]=useState(0)
  const [message,setMessage]=useState("")
  const canvas=useRef<HTMLCanvasElement>(null)
  const controller=useRef<AbortController|null>(null)
  const reduced=useSystemReducedMotion()
  const frames=useMemo(()=>makeFrames(patterns),[patterns])
  const total=duration(settings)
  const [width,height]=formats[format]
  const {segment,fraction}=timeline(time,settings)
  const values=valuesAt(patterns[segment],patterns[(segment+1)%3],fraction)
  const atEnd=!loop && time>=total
  const active=playing && !reduced && !recording && !atEnd

  useEffect(()=>{
    if(canvas.current) drawFrame(canvas.current,frames,time,settings)
  },[frames,time,settings,width,height])
  useEffect(()=>{
    if(!active)return
    let previous: number | undefined, raf=0
    function tick(now:number){
      const delta=previous===undefined?0:Math.min((now-previous)/1000,.1)
      previous=now
      setTime(t=>loop?(t+delta)%total:Math.min(total,t+delta))
      raf=requestAnimationFrame(tick)
    }
    raf=requestAnimationFrame(tick)
    return ()=>cancelAnimationFrame(raf)
  },[active,total,loop])
  useEffect(()=>()=>controller.current?.abort(),[])
  const isPlaying=active

  function seek(t:number){setPlaying(false);setTime(t)}
  function reset(){
    setPlaying(false);setTime(0);setPatterns(originalPatterns);setSettings(defaults);setFormat("Landscape · 16:9");setLoop(true);setMessage("")
  }
  async function record(){
    setPlaying(false);setRecording(true);setProgress(0);setMessage("Recording at 30 fps. Keep the tab visible.")
    const abort=new AbortController()
    controller.current=abort
    try {
      const extension=await exportVideo(frames,settings,width,height,abort.signal,setProgress)
      setMessage(extension.toUpperCase()+" download requested.")
    }catch(error){
      setMessage(error instanceof Error && error.name==="AbortError"?"Export cancelled.":error instanceof Error?error.message:"Export failed.")
    }finally{
      controller.current=null;setRecording(false)
    }
  }

  return (
    <main lang="en" className="min-h-dvh bg-background p-4 text-foreground sm:p-8 [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-2">
      <div className="mx-auto grid max-w-7xl gap-6">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b pb-5">
          <div className="grid gap-2">
            <Link href="/lab/sepia" className="text-sm underline underline-offset-4">← Visual Lab</Link>
            <h1 className="text-3xl font-semibold tracking-tight">Motion Studio</h1>
            <p className="text-muted-foreground">Living Patterns · Uniform, Mottle and Disruptive</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={recording} onClick={reset}>Reset</Button>
            {recording?<Button variant="outline" onClick={()=>controller.current?.abort()}>Cancel export</Button>:<Button onClick={record}>Export video</Button>}
          </div>
        </header>
        <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Animation preview" className="grid min-w-0 gap-4">
            <div className="flex min-h-64 items-center justify-center overflow-hidden bg-muted p-3 sm:p-5">
              <canvas ref={canvas} width={width} height={height} role="img" aria-label="Generative pattern preview in blue on a warm neutral background" className="block h-auto max-h-[60svh] max-w-full object-contain" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <Button disabled={recording||reduced} onClick={()=>{if(isPlaying){setPlaying(false)}else{if(atEnd)setTime(0);setPlaying(true)}}}>{isPlaying?"Pause":"Play"}</Button>
                <Button variant="outline" onClick={()=>seek(0)} disabled={recording}>Restart</Button>
              </div>
              <span className="font-mono text-sm">{time.toFixed(1)} / {total.toFixed(1)} s</span>
            </div>
            {reduced&&<p className="text-sm text-muted-foreground">Reduced motion is enabled. Use the timeline to explore still frames.</p>}
            <label className="grid gap-2 text-sm">Timeline
              <input aria-valuetext={time.toFixed(1)+" seconds"} type="range" min={0} max={total} step={0.05} value={time} onChange={e=>seek(Number(e.target.value))} disabled={recording} className="h-7 w-full accent-primary"/>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {patternNames.map((name,i)=><Button key={name} variant={segment===i&&fraction===0?"default":"outline"} aria-pressed={segment===i&&fraction===0} disabled={recording} onClick={()=>seek(i*(settings.hold+settings.transition))}>{name}</Button>)}
            </div>
            <dl className="grid grid-cols-3 gap-2 border-y py-4">
              {properties.map(([label,key])=><div key={key} className="min-w-0"><dt className="text-xs text-muted-foreground">{label}</dt><dd className="font-mono text-lg">{Math.round(values[key])}{key==="scale"?" px":"%"}</dd></div>)}
            </dl>
            {recording&&<label className="grid gap-2 text-sm">Recording progress <progress className="w-full" value={progress} max={1}/></label>}
            <p role="status" className="min-h-6 text-sm">{message}</p>
          </section>
          <aside aria-label="Motion settings" className="grid min-w-0 gap-5">
            <fieldset disabled={recording} className="grid gap-3 border-b pb-4">
              <legend className="mb-3 text-lg font-semibold">Composition</legend>
              <label className="grid gap-1 text-sm">Output format
                <select className="min-h-10 rounded-md border border-input bg-background px-3" value={format} onChange={e=>{setPlaying(false);setFormat(e.target.value as Format)}}>
                  {Object.keys(formats).map(name=><option key={name}>{name}</option>)}
                </select>
              </label>
              <p className="font-mono text-sm">{width} × {height} · 30 fps</p>
              <p className="text-xs text-muted-foreground">The original 16:9 artwork is center-cropped for square and vertical formats.</p>
            </fieldset>
            <fieldset disabled={recording} className="grid gap-3 border-b pb-4">
              <legend className="mb-3 text-lg font-semibold">Timing</legend>
              {([["Hold each pattern","hold",0,6],["Transition duration","transition",1,10]] as const).map(([label,key,min,max])=><label key={key} className="grid gap-1 text-sm"><span>{label} · {settings[key]} s</span><input type="range" className="h-6 w-full accent-primary" min={min} max={max} step={0.5} value={settings[key]} onChange={e=>{setPlaying(false);setTime(0);setSettings(s=>({...s,[key]:Number(e.target.value)}))}}/></label>)}
              <label className="grid gap-1 text-sm">Easing
                <select className="min-h-10 rounded-md border border-input bg-background px-3" value={settings.easing} onChange={e=>setSettings(s=>({...s,easing:e.target.value as MotionSettings["easing"]}))}>
                  <option value="smooth">Smooth</option><option value="linear">Linear</option>
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={loop} onChange={e=>setLoop(e.target.checked)}/> Loop preview</label>
              <p className="text-xs text-muted-foreground">One export always contains a single complete cycle.</p>
            </fieldset>
            <fieldset disabled={recording} className="grid gap-4">
              <legend className="mb-3 text-lg font-semibold">Keyframes</legend>
              {patternNames.map((name,i)=><details key={name} className="border-b pb-3">
                <summary className="cursor-pointer font-medium">{name}</summary>
                <div className="grid gap-2 pt-3">
                  {properties.map(([label,key,min,max,step])=><label className="grid gap-1 text-sm" key={key}>{label} · {patterns[i][key]}<input type="range" className="h-6 w-full accent-primary" min={min} max={max} step={step} value={patterns[i][key]} onChange={e=>{const value=Number(e.target.value);setPlaying(false);setTime(i*(settings.hold+settings.transition));setPatterns(p=>p.map((item,k)=>k===i?{...item,[key]:value}:item))}}/></label>)}
                </div>
              </details>)}
              <p className="text-xs text-muted-foreground">Shared seed 445105922 · original geometry and pigments. Keyframes use the published artwork values, not the exploratory lab defaults.</p>
            </fieldset>
          </aside>
        </div>
      </div>
    </main>
  )
}
