import {useEffect,useRef,useState} from "react"
import {Box,Minus,Plus,RotateCcw,Rotate3d} from 'lucide-react'
import {Vector3,Matrix4,Color,Box3} from 'three'

type Part={p:Float32Array,f:Uint16Array,c:number,d:Vector3,temp?:Uint16Array}
function unpack(raw:ArrayBuffer,thermal:boolean){
 const data=new DataView(raw),parts:Part[]=[]
 let i=0
 const u=()=>{i+=4;return data.getUint32(i-4,true)},v=()=>{i+=4;return data.getFloat32(i-4,true)}
 while(i<data.byteLength){
  const n=u(),m=u(),c=u(),d=new Vector3(v(),v(),v())
  const p=new Float32Array(raw.slice(i,i+n*12));i+=n*12
  const f=new Uint16Array(raw,i,m*3);i+=6*m
  const temp=thermal?new Uint16Array(raw,i,n):undefined
  if(temp)i+=n*2
  parts.push({p,f,c,d,temp})
 }
 return parts
}
const palette=[0x1627a6,0x1379f3,0x0be3f6,0x2bea62,0xffef18,0xff5208,0xcd1001]
function heat(t:number){
 const n=Math.max(0,Math.min(5.999,(t-22)/6))
 return new Color(palette[n|0]).lerp(new Color(palette[(n|0)+1]),n%1).getHex()
}
// Orthographic software rasterizer for reliable orbiting even without GPU acceleration.
function draw(canvas:HTMLCanvasElement,parts:Part[],model:string,state:View,quick:boolean){
 const {yaw,pitch,zoom,spread,wire}=state
 const ratio=quick?.82:Math.min(2,Math.max(1.4,window.devicePixelRatio))
 const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
 if(!w||!h)return
 const ctx=canvas.getContext('2d')!
 canvas.width=w;canvas.height=h
 const frame=ctx.createImageData(w,h),color=new Uint32Array(frame.data.buffer)
 const zbuf=new Float32Array(w*h).fill(-Infinity)
 const axes=new Matrix4().makeRotationX(pitch).multiply(new Matrix4().makeRotationY(yaw))
 if(model==='heat'||model==='baja')axes.multiply(new Matrix4().makeRotationX(-Math.PI/2))
 const box=new Box3(),tmp=new Vector3()
 const groups=parts.map(({p,d})=>{
  const rotated=new Float32Array(p.length)
  for(let i=0;i<p.length;i+=3){
   tmp.fromArray(p,i).addScaledVector(d,spread).applyMatrix4(axes)
   box.expandByPoint(tmp);tmp.toArray(rotated,i)
  }
  return rotated
 })
 const mid=box.getCenter(new Vector3()),size=box.getSize(new Vector3())
 const scale=zoom*Math.min(w*.89/size.x,h*.84/size.y)
 for(let index=0;index<parts.length;index++){
  const {f,c,temp}=parts[index],p=groups[index]
  for(let i=0;i<p.length;i+=3){
   p[i]=(p[i]-mid.x)*scale+w*.5;p[i+1]=(mid.y-p[i+1])*scale+h*.5;p[i+2]*=scale
  }
  for(let j=0;j<f.length;j+=3){
   const a=f[j]*3,b=f[j+1]*3,d=f[j+2]*3
   const ax=p[a],ay=p[a+1],az=p[a+2],bx=p[b],by=p[b+1],cx=p[d],cy=p[d+1]
   const ux=bx-ax,uy=by-ay,uz=p[b+2]-az,vx=cx-ax,vy=cy-ay,vz=p[d+2]-az
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx
   if(Math.abs(nz)<.0001)continue
   const inv=1/nz,L=Math.sqrt(nx*nx+ny*ny+nz*nz)
   const light=Math.max(0,(-nx*.35-ny*.73+nz*.58)*Math.sign(nz)/L)
   const k=temp?1:.62+.53*light
   const gloss=temp?0:33*Math.pow(light,10)+14*(1-Math.abs(nz)/L)
   const base=temp?heat((temp[f[j]]+temp[f[j+1]]+temp[f[j+2]])/300):c
   const r=Math.min(255,(base>>16)*k+gloss)|0,g=Math.min(255,((base>>8)&255)*k+gloss)|0,bl=Math.min(255,(base&255)*k+gloss)|0
   const rgb=0xff000000|(bl<<16)|(g<<8)|r
   const X=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),Y=Math.max(0,Math.ceil(Math.min(ay,by,cy)))
   const right=Math.min(w-1,Math.max(ax,bx,cx)),bottom=Math.min(h-1,Math.max(ay,by,cy))
   for(let y=Y;y<=bottom;y++)for(let x=X;x<=right;x++){
    const s=((x-ax)*vy-(y-ay)*vx)*inv,t=((y-ay)*ux-(x-ax)*uy)*inv
    if(s<0||t<0||s+t>1)continue
    const depth=az+s*uz+t*vz,pos=y*w+x
    if(depth<zbuf[pos])continue
    zbuf[pos]=depth
    color[pos]=wire?(Math.min(s,t,1-s-t)<Math.min(.18,1.3/Math.sqrt(Math.abs(nz)))?0xff754421:0xfff9f4ef):rgb
   }
  }
 }
 ctx.putImageData(frame,0,0)
}
type View={yaw:number,pitch:number,spread:number,zoom:number,wire:boolean}
function initial(model:string):View{
 return {yaw:model==='heat'?-2.65:model==='baja'?-.62:-.34,pitch:model==='arm'?.27:.43,spread:0,zoom:1,wire:false}
}
export default function Viewer({model}:{model:string}){
 const canvas=useRef<HTMLCanvasElement>(null)
 const [state,set]=useState(()=>initial(model))
 const [parts,load]=useState<Part[]>([]),[err,fail]=useState(false)
 const [drag,setDrag]=useState(false),[revision,bump]=useState(0)
 const start=useRef<number[]>([])
 useEffect(()=>{
  const ctrl=new AbortController()
  fetch('./models/'+model+'.bin',{signal:ctrl.signal}).then(res=>{if(!res.ok)throw Error();return res.arrayBuffer()})
  .then(buffer=>load(unpack(buffer,model==='heat'))).catch(()=>{if(!ctrl.signal.aborted)fail(true)})
  const obs=new ResizeObserver(()=>bump(v=>v+1));obs.observe(canvas.current!)
  return ()=>{ctrl.abort();obs.disconnect()}
 },[model])
 useEffect(()=>{
  if(!parts.length)return
  const id=requestAnimationFrame(()=>draw(canvas.current!,parts,model,state,drag))
  return ()=>cancelAnimationFrame(id)
 },[state,drag,parts,revision,model])
 function plus(delta:number){set(v=>({...v,zoom:Math.max(.55,Math.min(2.8,v.zoom+delta))}))}
 return <div className="viewer">
 <div className="canvasArea">
 <canvas tabIndex={0} ref={canvas} aria-label="Interactive 3D model. Drag or use arrow keys to rotate. Use plus and minus to zoom."
 onPointerDown={e=>{start.current=[e.clientX,e.clientY,state.yaw,state.pitch];e.currentTarget.setPointerCapture(e.pointerId);setDrag(true)}}
 onPointerMove={e=>{if(!e.currentTarget.hasPointerCapture(e.pointerId))return;const [x,y,yaw,pitch]=start.current;set(v=>({...v,yaw:yaw+(e.clientX-x)*.009,pitch:pitch+(e.clientY-y)*.009}))}}
 onLostPointerCapture={()=>setDrag(false)}
 onKeyDown={e=>{let x=0,y=0;switch(e.key){case 'ArrowLeft':x=-1;break;case 'ArrowRight':x=1;break;case 'ArrowUp':y=-1;break;case 'ArrowDown':y=1;break;case '+':case '=':plus(.2);break;case '-':plus(-.2);break;default:return}e.preventDefault();set(v=>({...v,yaw:v.yaw+x*.19,pitch:v.pitch+y*.19}))}}/>
 {!parts.length&&<span className="wait">{err?'Model could not load. Reopen the viewer to try again.':'Loading geometry…'}</span>}
 <div className="tools">
 <button title="Zoom in" aria-label="Zoom in" onClick={()=>plus(.2)}><Plus/></button>
 <button title="Zoom out" aria-label="Zoom out" onClick={()=>plus(-.2)}><Minus/></button>
 <button title="Reset view" aria-label="Reset view" onClick={()=>set(initial(model))}><RotateCcw/></button></div>
 </div>
 <div className="vbar">
 {model==='arm'?<label>Explode<input type="range" min="0" max="100" value={Math.round(state.spread*100)} onChange={e=>set({...state,spread:+e.target.value/100})}/></label>:model==='heat'&&!state.wire?<div className="legend">22 °C <i/> 57.2 °C</div>:<span><Rotate3d/> Drag to rotate</span>}
 <button aria-pressed={state.wire} onClick={()=>set({...state,wire:!state.wire})}><Box/>{state.wire?'Shaded':'Wireframe'}</button></div>
 </div>
}
