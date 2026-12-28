import { drawFrame, duration, type MotionFrames, type MotionSettings } from "./motion-engine"

const mimeTypes = ["video/mp4;codecs=avc1.42001f", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"]
export function supportedVideoType() {
  if(typeof MediaRecorder==="undefined" || typeof HTMLCanvasElement==="undefined" || !HTMLCanvasElement.prototype.captureStream) return undefined
  return mimeTypes.find(type=>MediaRecorder.isTypeSupported(type))
}
export async function exportVideo(
  frames: MotionFrames, settings: MotionSettings, width: number, height: number,
  signal: AbortSignal, progress: (value: number)=>void,
) {
  const type=supportedVideoType()
  if(!type) throw Error("Video recording is not supported in this browser.")
  const canvas=document.createElement("canvas")
  canvas.width=width; canvas.height=height
  drawFrame(canvas,frames,0,settings)
  const stream=canvas.captureStream(30)
  let recorder: MediaRecorder | undefined
  let raf=0
  let timeout=0
  try {
    recorder=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:12_000_000})
    const current=recorder
    const chunks: Blob[]=[]
    const result=await new Promise<Blob>((resolve,reject)=>{
      const abort=()=>{ clear(); if(current.state!=="inactive") current.stop(); reject(new DOMException("Export cancelled","AbortError")) }
      const hidden=()=>{if(document.hidden){clear();reject(Error("The tab was hidden. Keep it visible during export and try again."));if(current.state!=="inactive")current.stop()}}
      const clear=()=>{signal.removeEventListener("abort",abort);document.removeEventListener("visibilitychange",hidden)}
      if(signal.aborted){reject(new DOMException("Export cancelled","AbortError"));return}
      signal.addEventListener("abort",abort,{once:true})
      document.addEventListener("visibilitychange",hidden)
      current.ondataavailable=e=>{if(e.data.size) chunks.push(e.data)}
      current.onerror=()=>{clear();reject(Error("Recording failed."))}
      current.onstop=()=>{clear();resolve(new Blob(chunks,{type:current.mimeType||type}))}
      try{current.start()}catch(error){clear();reject(error);return}
      const start=performance.now(), total=duration(settings)
      let last=-1
      function frame(now:number){
        if(signal.aborted || current.state==="inactive") return
        const elapsed=(now-start)/1000
        if(elapsed>=total){drawFrame(canvas,frames,0,settings);progress(1);current.stop();return}
        const n=Math.floor(elapsed*30)
        if(n!==last){last=n;drawFrame(canvas,frames,n/30,settings);progress(elapsed/total)}
        raf=requestAnimationFrame(frame)
      }
      raf=requestAnimationFrame(frame)
      timeout=window.setTimeout(()=>{if(current.state!=="inactive"){clear();reject(Error("Recording timed out."));current.stop()}},total*1000+3000)
    })
    if(signal.aborted) throw new DOMException("Export cancelled","AbortError")
    if(!result.size) throw Error("Empty recording.")
    const extension=result.type.startsWith("video/mp4")?"mp4":"webm"
    const url=URL.createObjectURL(result)
    const link=document.createElement("a")
    link.href=url; link.download="sepia-living-patterns-"+width+"x"+height+"."+extension
    link.click()
    window.setTimeout(()=>URL.revokeObjectURL(url),30000)
    return extension
  } finally{
    cancelAnimationFrame(raf); clearTimeout(timeout)
    if(recorder && recorder.state!=="inactive") recorder.stop()
    stream.getTracks().forEach(track=>track.stop())
  }
}
