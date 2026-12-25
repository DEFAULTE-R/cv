import {useState,useRef,useEffect,lazy,Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import {Download,Mail,MapPin,Maximize2,Menu,X,Box,Plus,ChevronLeft,ChevronRight,ChevronDown,Copy,Check,FileText,Layers,Rotate3d,PanelsTopLeft,Sun,Moon} from 'lucide-react'
import {credentials,projects,records,type Project} from './data'
import './style.css'
const ThreeView=lazy(()=>import('./Viewer'))
const email="harilogesh2019@gmail.com"
const profiles=['https://github.com/DEFAULTE-R','https://www.linkedin.com/in/haril2019/']
const media=(src:string)=>'./images/'+src
function Social(){
 return <div className="social"><a aria-label="LinkedIn" href={profiles[1]} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V9.4h3zm-1.5-11A1.75 1.75 0 116.5 4.5 1.75 1.75 0 016.5 8zM19 19h-3v-4.7c0-2.9-3.5-2.7-3.5 0V19h-3V9.4h2.9v1.3c1.2-2.3 6.6-2.6 6.6 3.3z"/></svg></a>
 <a aria-label="GitHub" href={profiles[0]} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .9a11.35 11.35 0 00-3.59 22.12c.57.11.78-.24.78-.54v-2.12c-3.16.69-3.82-1.34-3.82-1.34-.52-1.32-1.27-1.67-1.27-1.67-1.03-.71.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.02 1.74 2.66 1.24 3.31.95.1-.74.4-1.24.72-1.53-2.52-.29-5.17-1.26-5.17-5.6 0-1.24.44-2.26 1.17-3.05-.12-.29-.51-1.44.11-3 0 0 .96-.31 3.13 1.16a10.85 10.85 0 015.7 0c2.17-1.47 3.12-1.16 3.12-1.16.62 1.56.23 2.71.11 3 .73.79 1.17 1.81 1.17 3.05 0 4.35-2.65 5.31-5.18 5.59.41.36.77 1.05.77 2.12v3.12c0 .3.2.66.79.54A11.35 11.35 0 0012 .9z"/></svg></a></div>
}
const nav=[['home','Home'],['projects','Projects'],['lab','CAD Lab'],['credentials','Credentials'],['about','About']]
const hero=['Assembly','Arm','Gripper','Rover']
type Modal={project?:Project,slide?:number,cert?:number,view?:number,lab?:number}
type Open=(m:Modal)=>void
function Header(){
 const [active,change]=useState('home'),[menu,toggle]=useState(false)
 const [dark,setDark]=useState(()=>{try{return localStorage.theme==='dark'}catch{return false}})
 useEffect(()=>{document.body.classList.toggle('dark',dark);try{localStorage.theme=dark?'dark':'light'}catch{}},[dark])
 useEffect(()=>{
  const scroll=()=>change(window.innerHeight+window.scrollY>document.documentElement.scrollHeight-4?"contact":nav.filter(([k])=>document.getElementById(k)!.getBoundingClientRect().top<175).pop()?.[0]||'home')
  const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')toggle(false)}
  scroll();window.addEventListener('scroll',scroll);window.addEventListener('keydown',escape)
  return ()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('keydown',escape)}
 },[])
 return <header><div className="width top">
 <a href="#home" className="mark" aria-label="Hari L home" onClick={()=>toggle(false)}><img src="./mark.svg" alt=""/><i/></a>
 <nav className={menu?'open':''}>{nav.map(([k,n])=><a key={k} href={'#'+k} aria-current={active===k?'location':undefined} onClick={()=>toggle(false)}>{n}</a>)}<a href="#contact" aria-current={active==="contact"?"location":undefined} onClick={()=>toggle(false)}>Contact</a></nav>
 <div className="headerTools"><button aria-label={dark?'Use light theme':'Use dark theme'} title="Switch theme" onClick={()=>setDark(!dark)}>{dark?<Sun/>:<Moon/>}</button><a className="resume" href="./files/resume.pdf" download="Hari_L_Resume.pdf"><Download/> Résumé</a><button className="hamb" onClick={()=>toggle(!menu)} aria-expanded={menu} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button></div>
 </div></header>
}
function Options({names,index,onChange,label,className=''}:{names:readonly string[],index:number,onChange:(n:number)=>void,label:string,className?:string}){
 return <div role="group" aria-label={label} className={'options '+className}>{names.map((n,i)=><button key={n} aria-pressed={index===i} onClick={()=>onChange(i)}>{n}</button>)}</div>
}
const descriptions=['Modular AMR','Articulated robotic arm','Two-finger gripper','Four-wheel mobile base']
function Hero({open}:{open:Open}){
 const [view,pick]=useState(0)
 return <section id="home" className="hero width">
 <div className="intro"><div className="availability"><i/>Open to internships</div>
 <h1>Hari L<span>.</span></h1>
 <div className="role">Mechanical Engineering Student</div>
 <p>I design robotic systems, simulate how they behave under load, and build prototypes to test my ideas.</p>
 <div className="actions"><a className="button primary" href="#projects"><PanelsTopLeft/>View projects</a><a className="button" href="#contact"><Mail/>Get in touch</a></div>
 <div className="where"><Social/><span/><MapPin/>Chennai, India</div>
 </div>
 <div className="stage">
 <div className="drawing">
 <div className={'heroImage view'+view} key={view}>
 <img src={media(hero[view].toLowerCase()+'.webp')} alt={descriptions[view]+' — Fusion CAD view'} fetchPriority="high"/>
 </div>
 {!view?<><svg className="leaders" viewBox="0 0 600 460" aria-hidden="true"><path d="M309 127L248 66H133M516 79L559 13H599M216 314L355 314L406 365H514"/></svg>
 {['Robotic arm','Gripper','Mobile base'].map((s,i)=><button key={s} className={'pin pin'+i} onClick={()=>pick(i+1)}><i/><span>{s}</span></button>)}</>:<><button className="return" onClick={()=>pick(0)}><Layers/>Full assembly</button>{view!==3&&<button className="orbitLink" onClick={()=>open({lab:0})}><Box/>3D arm</button>}</>}
 </div>
 <div className="heroBar"><div className="cycle"><button aria-label="Previous CAD view" onClick={()=>pick((view+3)%4)}><ChevronLeft/></button><button className="viewName" title="Explore the CAD views" onClick={()=>open({view})}><Box/>{descriptions[view]}</button><button aria-label="Next CAD view" onClick={()=>pick((view+1)%4)}><ChevronRight/></button></div>
 <button className="enlarge" aria-label="Expand CAD views" title="Expand views" onClick={()=>open({view})}><Maximize2/></button></div>
 </div></section>
}
function More(){
 const items=[
 ['OILIQ','Caterpillar Tech Challenge','I integrated sensors, wired the monitoring unit and calibrated it for testing. The system uses temperature, soot, oxidation and total base number to classify oil condition. Our team reached the top 30 out of 1,500+ teams.'],
 ['AMR fleet coordination','Python · Multiprocessing · UDP','I ran independent robot workers and passed state updates over UDP. I tested blocked paths, disabled robots and lost messages to see how each disruption affected the rest of the fleet.'],
 ['Agentic Dora','Open-source robotics','I explored how an agent can issue robot commands through a Dora dataflow. My related open-source work includes observability instrumentation and hardware inference.','https://github.com/DEFAULTE-R/dora-agentic-demo'],
 ['SafeSense 3D','Machine safety concept','I modelled how a protective envelope around moving equipment can adapt to uncertainty. The study compares simulated hazard scenarios. It has not been validated as a machine safety system.']
 ]
 return <details className="more"><summary>More engineering work <ChevronDown/></summary><div>{items.map(([name,scope,desc,url])=><article key={name}><div className="mono">{scope}</div><h3>{name}</h3><p>{desc}</p>{url&&<a href={url} className="textlink" target="_blank" rel="noreferrer">View repository</a>}</article>)}</div></details>
}
function Work({open}:{open:Open}){
 const [filter,setFilter]=useState(0)
 const filters=['All','Robotics','Simulation','Design']
 return <section id="projects" className="band"><div className="width">
 <div className="sectionHead"><h2>Selected projects<span>.</span></h2>
 <Options names={filters} index={filter} onChange={setFilter} label="Project filters"/></div>
 <div className="grid">{projects.filter(p=>!filter||p.category.includes(filters[filter])).map(p=><button key={p.key} className={'card '+p.key} onClick={()=>open({project:p})}>
 <div className="poster"><img src={media(p.poster)} loading="lazy" alt=""/>{(p.key==='baja'||p.key==='amr'||p.key==='laptop')&&<span><Box/>3D</span>}<b><Plus/></b></div>
 <div className="cardCaption"><h3>{p.title}</h3><p>{p.subtitle}</p></div>
 </button>)}</div>{filter===0&&<More/>}</div></section>
}
function Model({model}:{model:string}){
 return <Suspense fallback={<span className="wait">Loading viewer…</span>}><ThreeView key={model} model={model}/></Suspense>
}
const labNames=['Arm assembly','Mount','Link 1','Link 2','Link 3','Roll cage','Laptop']
const labKeys=['arm','print0','print1','print2','print3','baja','heat']
const labNotes=['Separate the base, links, wrist and fingers to see how the arm fits together. The component geometry comes from my Fusion assembly. I reconstructed the display pose for this viewer.','Inspect the bolt pattern, central opening and ribbed perimeter of the arm mount.','Follow the curved shoulder from the mounting flange to the first pivot.','Rotate the long link to see the offset between the two pivots.','Inspect the transition from the elbow housing to the wrist connection.','Orbit the early BAJA chassis layout to follow the bracing around the driver. Tube radii are illustrative.','Compare the temperatures on the front and back of the display. The surface colours are sampled from my ANSYS Discovery study.']
function Lab({open,selected=0,full=false}:{open:Open,selected?:number,full?:boolean}){
 const [i,set]=useState(selected),[ready,show]=useState(full)
 const root=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(full)return;const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){show(true);obs.disconnect()}},{rootMargin:'300px'});obs.observe(root.current!);return ()=>obs.disconnect()},[])
 return <div ref={root} className={'lab '+(full?'full':'')}>
 <div className="exhibit">{ready&&<Model model={labKeys[i]}/>}</div>
 <div className="labInfo"><div className="mono"><Rotate3d/>{i===0?'Fusion':i<5?'STL':i===5?'STEP':'ANSYS Discovery'} · 3D viewer</div>
 <h3>{labNames[i]}</h3><p>{labNotes[i]}</p>
 <Options names={labNames} index={i} onChange={set} label="3D models" className="chips"/>
 {!full&&<button className="textlink" onClick={()=>open({lab:i})}><Maximize2/>Expand viewer</button>}
 </div></div>
}
function Credentials({open}:{open:Open}){
 return <section className="band" id="credentials"><div className="width">
 <div className="sectionHead"><h2>Credentials<span>.</span></h2></div>
 <div className="certs">{credentials.map((c,i)=><button key={c.img} onClick={()=>open({cert:i})}><img loading="lazy" src={media(c.img+'.png')} alt=""/><div><div className="mono">{c.short} · {c.date}</div><h3>{c.title}</h3><p>Dassault Systèmes</p><span className="textlink"><FileText/>View certificate</span></div></button>)}</div>
 </div></section>
}
function About(){
 const [index,set]=useState(0)
 return <section className="width band" id="about"><div className="bio"><div><h2>About me<span>.</span></h2>
 <p>I’m Hari, a mechanical engineering student at Saveetha Engineering College in Chennai, graduating in 2029. I lead simulation for our SAEISS BAJA team and work on robotics and machinery monitoring.</p>
 <p>I use Fusion, SOLIDWORKS and Creo for CAD, and ANSYS Mechanical and Fluent for analysis. I also contribute to <a href="https://github.com/dora-rs/dora/pull/1316" target="_blank" rel="noreferrer">Dora</a>, an open-source robotics framework.</p>
 </div><div className="records"><Options label="Experience" names={records.map(s=>s[0])} index={index} onChange={set}/>{records[index][1].map(([year,item,desc])=><div key={item} className="record"><span className="mono">{year}</span><div><b>{item}</b><p>{desc}</p></div></div>)}</div></div></section>
}
function Contact(){
 const [copied,done]=useState('')
 return <footer id="contact"><div className="width"><h2>Get in touch<span>.</span></h2><p>I’m open to internships in mechanical design, simulation and R&amp;D.</p>
 <div className="email"><a href={'mailto:'+email}>{email}</a><button aria-label="Copy email" onClick={async()=>{try{await navigator.clipboard.writeText(email);done('Copied')}catch{done('Select the address to copy it')}setTimeout(()=>done(''),2500)}}>{copied==='Copied'?<Check/>:<Copy/>}</button><span aria-live="polite">{copied}</span></div>
 <div className="foot"><span>© 2026 Hari L</span><Social/><a href="#home">Back to top</a></div></div></footer>
}
function Panel({type}:{type:string}){
 const [sel,set]=useState(0)
 if(type==='monitor'){
 const values=[46.08,51.12,56.73,48.52,57.23]
 return <div className="study"><b>Maximum temperature</b><div className="bigNum">{values[sel]} °C</div><div className="bars">{values.map((n,i)=><button key={n} aria-label={'Reading '+(i+1)+': '+n+' degrees Celsius'} aria-pressed={sel===i} onClick={()=>set(i)}><i style={{height:n/65*100+'%'}}/>{i+1}</button>)}</div><p>Monitor reading</p></div>}
 if(type==='loads')return <div className="study"><Options label="Load case" names={['Side impact','Frontal impact']} index={sel} onChange={set}/><div className="bigNum">{sel?'166.1':'242.9'} MPa</div><b>Peak von Mises stress</b><p>Maximum displacement · {sel?'0.498':'0.708'} mm</p></div>
 if(type==='signals')return <div className="study"><Options label="Alarm scenario" names={['Steady','Brief spike','Persistent rise']} index={sel} onChange={set}/><svg viewBox="0 0 400 100" aria-label="Illustrative vibration amplitude"><polyline points={Array.from({length:201},(_,j)=>[j*2,50+(8+(sel===1&&Math.abs(j-90)<6?36:sel===2?Math.max(0,j-85)*.32:0))*Math.sin(j*1.65)*Math.cos(.13*j)].join(',')).join(' ')} stroke="currentColor" fill="none" strokeWidth="1.8"/></svg><b>{['Within baseline','Wait for persistence','Flag for inspection'][sel]}</b><p>{['Vibration matches the expected range for this operating speed.','A brief spike clears before the next window.','Repeated high vibration and a second elevated signal trigger a warning.'][sel]}</p></div>
 const chain=type==='chain',arr=chain?['chain_link','long_pin','short_pin']:['piston','piston-cylinder','cylinder-connector']
 return <div className="study"><img src={media(arr[sel]+'.png')} alt={arr[sel]}/><Options names={chain?['Chain link','Long pin','Short pin']:['Piston','Cylinder','Connector']} onChange={set} label="Component" index={sel}/></div>
}
function Gallery({project,slide=0}:{project:Project,slide?:number}){
 const [i,set]=useState(slide),s=project.slides[i]
 const [zoom,expand]=useState(false)
 return <><div className="mono">{project.venue}</div><h2>{project.title}</h2><p>{project.body}</p>
 <Options label="Project views" index={i} onChange={j=>{set(j);expand(false)}} names={project.slides.map(s=>s.label)}/>
 <div className={'gallery '+(zoom?'zoomed':'')}>
 {s.image?<button key={s.image} aria-label={zoom?'Fit image':'Enlarge image'} className={'frame '+(s.image==='assembly.webp'?'wide':'')} onClick={()=>expand(!zoom)}><img src={media(s.image)} alt={s.label}/></button>:s.model?<Model model={s.model}/>:<Panel type={s.interactive!} key={s.label}/>}
 </div><p className="caption">{s.caption}</p>
 {project.highlights&&<div className="metrics">{project.highlights.map(([n,l])=><div key={l}><strong>{n}</strong>{l}</div>)}</div>}
 {project.links&&<div className="actions">{project.links.map(([l,h])=><a key={h} className="textlink" href={h} target="_blank" rel="noreferrer"><Box/>{l}</a>)}</div>}</>
}
function Pop({modal:m,close,open}:{modal:Modal,close:()=>void,open:Open}){
 const dialog=useRef<HTMLDialogElement>(null)
 const [i,set]=useState(m.view||0)
 useEffect(()=>{const d=dialog.current!;d.showModal();document.body.style.overflow='hidden';return ()=>{d.close();document.body.style.overflow=''}},[])
 const cert=credentials[m.cert??-1]
 return <dialog ref={dialog} aria-label={m.project?.title||cert?.title||'CAD explorer'} onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
 <div className="inside"><button className="close" onClick={close} aria-label="Close"><X/></button>
 {m.project?<Gallery project={m.project} slide={m.slide}/>:cert?<><h2>{cert.title}</h2><img className="certPic" src={media(cert.img+'.png')} alt={cert.title+' issued to Hari L on '+cert.date}/><p>Credential ID · {cert.id}</p><div className="actions"><a className="button primary" href={'https://cv.virtualtester.com/qr/?b=SLDWRKS&i='+cert.id} rel="noreferrer" target="_blank">Verify credential</a><a className="button" href={'./files/'+cert.pdf+'.pdf'} target="_blank" rel="noreferrer"><FileText/>Open PDF</a></div></>:m.lab!==undefined?<><h2>CAD Lab</h2><Lab full selected={m.lab} open={open}/></>:<>
 <h2>{descriptions[i]}</h2><Options label="CAD views" index={i} onChange={set} names={hero}/>
 <div className="bigCAD"><div className={'heroImage view'+i}><img src={media(hero[i].toLowerCase()+'.webp')} alt={descriptions[i]}/></div></div>
 <div className="actions"><button className="button primary" onClick={()=>open({project:projects[0],slide:1})}><Box/>Explore arm in 3D</button><button className="button" onClick={()=>open({project:projects[0]})}>Project details</button></div></>}
 </div></dialog>
}
function App(){
 const [modal,open]=useState<Modal|null>(null)
 return <><a className="skip" href="#projects">Skip to projects</a><Header/><main><Hero open={open}/><Work open={open}/>
 <section id="lab" className="width band"><div className="sectionHead"><h2>CAD Lab<span>.</span></h2></div><Lab open={open}/></section>
 <Credentials open={open}/><About/></main><Contact/>{modal&&<Pop key={JSON.stringify(modal)} modal={modal} open={open} close={()=>open(null)}/>}</>
}
createRoot(document.getElementById('root')!).render(<App/>)
