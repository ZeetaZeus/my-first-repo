import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'mias_karate_journey_v1';

const defaultChecklist = [
  'Required kata practiced','Required kata ready','Basics practiced','Blocks practiced','Kicks practiced','Stances practiced','Self-defense practiced','Sparring requirement met','Attendance requirement met','Instructor approval','Test fee paid','Uniform ready','Parent notes completed'
];

const starterData = {
  student: { name: 'Mia', styleId: 'shodokan', currentBeltId: 'white', nextBeltId: 'yellow', upcomingTestDate: '', dojoName: '', instructorName: '' },
  styles: [
    ['shodokan','Shodokan Karate'],['shotokan','Shotokan Karate'],['shudokan','Shudokan Karate'],['goju','Goju-Ryu'],['shito','Shito-Ryu'],['wado','Wado-Ryu'],['kyokushin','Kyokushin'],['shorin','Shorin-Ryu'],['isshin','Isshin-Ryu'],['american','American Karate'],['kenpo','Kenpo / Kempo'],['custom','Other / Custom']
  ].map(([id,name])=>({id,name,description:'Sample description. Edit to match Mia\'s dojo.',traits:'Discipline, forms, basics, partner work.',notes:'Editable spelling and style details.'})),
  belts: ['White','Yellow','Orange','Green','Blue','Purple','Brown','Black'].map((b,idx)=>({
    id:b.toLowerCase(),name:`${b} Belt`,color:b.toLowerCase(),order:idx,stripes:0,current:b==='White',completed:false,promotionDate:'',instructorName:'',dojoName:'',notes:'Edit this to match Mia\'s actual dojo requirement.',certificate:'',requiredKataIds:[],requiredBasics:'Editable',requiredSelfDefense:'Editable',requiredSparring:'Editable',testChecklist:defaultChecklist.map((t,i)=>({id:`${b}-${i}`,label:t,done:false}))
  })),
  katas: ['Beginner Kata 1','Basic Form 1','Custom Dojo Kata','First Belt Test Form'].map((name,idx)=>({
    id:`kata-${idx+1}`,name,styleId:'shodokan',beltId:idx<2?'white':'yellow',status:'Not Started',difficulty:idx<2?'Beginner':'Intermediate',overview:'Edit this to match Mia\'s actual dojo requirement.',steps:'Placeholder steps only. Edit with your instructor notes.',stances:'Editable',blocks:'Editable',strikes:'Editable',kicks:'Editable',mistakes:'Editable',instructorNotes:'',parentNotes:'',practiceChecklist:['Rhythm','Stance depth','Breathing'].map((x,i)=>({id:`pc-${idx}-${i}`,label:x,done:false})),confidence:1,isCustom:idx===2
  })),
  videos: {}, practiceLogs: [], checklistItems: {}, promotions: [], settings: { messagePool:['One step closer.','Practice builds confidence.','Every belt has a story.','Small steps. Strong spirit.','Ready when you are.'] }
};

const tabs = ['Dashboard','Styles','Belts','Katas','Practice','Checklist','Promotions','Settings'];
const pct = (n,d)=> d? Math.round((n/d)*100):0;
const youtubeEmbed = (url='') => {
  const m = url.match(/(?:v=|youtu\.be\/)([\w-]{6,})/); return m ? `https://www.youtube.com/embed/${m[1]}` : '';
};

export default function App(){
  const [data,setData]=useState(()=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||starterData;}catch{return starterData;}});
  const [tab,setTab]=useState('Dashboard');
  const [kataId,setKataId]=useState(null);
  useEffect(()=>localStorage.setItem(STORAGE_KEY,JSON.stringify(data)),[data]);
  const style = data.styles.find(s=>s.id===data.student.styleId);
  const currentBelt = data.belts.find(b=>b.id===data.student.currentBeltId);
  const nextBelt = data.belts.find(b=>b.id===data.student.nextBeltId);
  const message = useMemo(()=>data.settings.messagePool[new Date().getDate()%data.settings.messagePool.length],[data.settings.messagePool]);

  const update = (path,val)=> setData(d=>({...d,[path]:val}));

  return <div className="app">
    <header><h1>Mia's Karate Journey</h1><p className="muted">Placeholder curriculum only. Please edit all requirements to match Mia's actual dojo and instructor.</p></header>
    <nav>{tabs.map(t=><button key={t} className={tab===t?'active':''} onClick={()=>{setTab(t);setKataId(null);}}>{t}</button>)}</nav>
    {tab==='Dashboard' && <section className="grid"> 
      <Card title="Student Snapshot"><p><b>Name:</b> {data.student.name}</p><p><b>Style:</b> {style?.name}</p><p><b>Current Belt:</b> {currentBelt?.name}</p><p><b>Next Goal:</b> {nextBelt?.name}</p><p><b>Upcoming Test:</b> {data.student.upcomingTestDate||'Not set'}</p></Card>
      <Card title="Progress to Next Belt"><Progress value={pct(data.katas.filter(k=>k.status==='Passed').length, Math.max(1,data.katas.length))}/></Card>
      <Card title="Kata Status"><p>Learned: {data.katas.filter(k=>k.status==='Passed').length}</p><p>Still Needed: {data.katas.filter(k=>k.status!=='Passed').length}</p></Card>
      <Card title="Recent Practice">{data.practiceLogs.slice(-3).reverse().map(l=><p key={l.id}>{l.date}: {l.kataName}</p>)}{!data.practiceLogs.length&&<p>No sessions yet.</p>}</Card>
      <Card title="Recent Promotions">{data.promotions.slice(-3).reverse().map(p=><p key={p.id}>{p.date}: {p.newBelt}</p>)}{!data.promotions.length&&<p>No promotions yet.</p>}</Card>
      <Card title="Message of the Day"><p>{message}</p></Card>
    </section>}

    {tab==='Styles' && <section className="list">{data.styles.map(s=><Card key={s.id} title={s.name}><input value={s.name} onChange={e=>update('styles',data.styles.map(x=>x.id===s.id?{...x,name:e.target.value}:x))}/><textarea value={s.description} onChange={e=>update('styles',data.styles.map(x=>x.id===s.id?{...x,description:e.target.value}:x))}/><textarea value={s.traits} onChange={e=>update('styles',data.styles.map(x=>x.id===s.id?{...x,traits:e.target.value}:x))}/><textarea value={s.notes} onChange={e=>update('styles',data.styles.map(x=>x.id===s.id?{...x,notes:e.target.value}:x))}/><button onClick={()=>update('student',{...data.student,styleId:s.id})}>Set as Mia's style</button></Card>)}</section>}

    {tab==='Belts' && <section className="list">{data.belts.sort((a,b)=>a.order-b.order).map((b,i)=><Card key={b.id} title={b.name}><input value={b.name} onChange={e=>update('belts',data.belts.map(x=>x.id===b.id?{...x,name:e.target.value}:x))}/><label>Stripes<input type="number" value={b.stripes} onChange={e=>update('belts',data.belts.map(x=>x.id===b.id?{...x,stripes:+e.target.value}:x))}/></label><textarea value={b.notes} onChange={e=>update('belts',data.belts.map(x=>x.id===b.id?{...x,notes:e.target.value}:x))}/><button onClick={()=>update('student',{...data.student,currentBeltId:b.id})}>Mark Current</button><button onClick={()=>update('student',{...data.student,nextBeltId:b.id})}>Set Next Goal</button><button onClick={()=>update('belts',data.belts.map(x=>x.id===b.id?{...x,completed:!x.completed}:x))}>Toggle Completed</button><div><button disabled={i===0} onClick={()=>swapBelts(data,setData,i,i-1)}>↑</button><button disabled={i===data.belts.length-1} onClick={()=>swapBelts(data,setData,i,i+1)}>↓</button></div></Card>)}<button onClick={()=>update('belts',[...data.belts,{id:`belt-${Date.now()}`,name:'New Belt',order:data.belts.length,stripes:0,color:'custom',current:false,completed:false,promotionDate:'',instructorName:'',dojoName:'',notes:'',certificate:'',requiredKataIds:[],requiredBasics:'',requiredSelfDefense:'',requiredSparring:'',testChecklist:[]}])}>Add Belt</button></section>}

    {tab==='Katas' && !kataId && <KataList data={data} setData={setData} setKataId={setKataId}/>}
    {tab==='Katas' && kataId && <KataDetail data={data} setData={setData} kataId={kataId} back={()=>setKataId(null)} />}

    {tab==='Practice' && <Practice data={data} update={update}/>}
    {tab==='Checklist' && <Checklist data={data} update={update}/>}    
    {tab==='Promotions' && <Promotions data={data} update={update}/>}    
    {tab==='Settings' && <Settings data={data} setData={setData}/>} 

    {/* Future upgrades: Supabase login, multiple students, instructor account, video upload storage, printable belt test report, calendar reminders, AI kata coach, mobile app version, certificate image uploads. */}
  </div>
}
function Card({title,children}){return <div className="card"><h3>{title}</h3>{children}</div>}
function Progress({value}){return <div><div className="progress"><span style={{width:`${value}%`}}/></div><p>{value}% complete</p></div>}
function swapBelts(data,setData,a,b){const list=[...data.belts];[list[a],list[b]]=[list[b],list[a]];list.forEach((x,i)=>x.order=i);setData({...data,belts:list});}

function KataList({data,setData,setKataId}){const [f,setF]=useState({style:'',belt:'',status:'',difficulty:'',custom:''});
const list=data.katas.filter(k=>(!f.style||k.styleId===f.style)&&(!f.belt||k.beltId===f.belt)&&(!f.status||k.status===f.status)&&(!f.difficulty||k.difficulty===f.difficulty)&&(!f.custom||(f.custom==='yes'?k.isCustom:!k.isCustom)));
return <section><Card title="Filters"><select onChange={e=>setF({...f,style:e.target.value})}><option value=''>All styles</option>{data.styles.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select><select onChange={e=>setF({...f,belt:e.target.value})}><option value=''>All belts</option>{data.belts.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select><select onChange={e=>setF({...f,status:e.target.value})}><option value=''>All status</option>{['Not Started','Learning','Practicing','Ready to Test','Passed'].map(x=><option key={x}>{x}</option>)}</select></Card><div className='list'>{list.map(k=><Card key={k.id} title={k.name}><p>{k.status} · {k.difficulty}</p><p>{k.overview}</p><button onClick={()=>setKataId(k.id)}>Open Kata Detail</button></Card>)}</div><button onClick={()=>setData({...data,katas:[...data.katas,{id:`kata-${Date.now()}`,name:'New Kata',styleId:data.student.styleId,beltId:data.student.currentBeltId,status:'Not Started',difficulty:'Beginner',overview:'Edit this to match Mia\'s actual dojo requirement.',steps:'',stances:'',blocks:'',strikes:'',kicks:'',mistakes:'',instructorNotes:'',parentNotes:'',practiceChecklist:[],confidence:1,isCustom:true}]})}>Add Kata</button></section>}

function KataDetail({data,setData,kataId,back}){const kata=data.katas.find(k=>k.id===kataId);const v=data.videos[kataId]||{main:'',dojo:'',backup:'',notes:''}; const embed=youtubeEmbed(v.main||v.dojo||v.backup);
const save=(patch)=>setData({...data,katas:data.katas.map(k=>k.id===kataId?{...k,...patch}:k)});
return <section className='list'><button onClick={back}>← Back to Library</button><Card title={kata.name}><p>Style: {data.styles.find(s=>s.id===kata.styleId)?.name}</p><textarea value={kata.overview} onChange={e=>save({overview:e.target.value})}/><textarea value={kata.steps} onChange={e=>save({steps:e.target.value})}/><textarea value={kata.mistakes} onChange={e=>save({mistakes:e.target.value})}/><textarea value={kata.parentNotes} onChange={e=>save({parentNotes:e.target.value})}/><textarea value={kata.instructorNotes} onChange={e=>save({instructorNotes:e.target.value})}/><label>Confidence {kata.confidence}<input type='range' min='1' max='5' value={kata.confidence} onChange={e=>save({confidence:+e.target.value})}/></label><button onClick={()=>save({status:'Ready to Test'})}>Mark as Ready to Test</button><button onClick={()=>save({status:'Passed'})}>Mark as Passed</button></Card><Card title='Video Instructions'><input placeholder='Main instruction video URL' value={v.main} onChange={e=>setData({...data,videos:{...data.videos,[kataId]:{...v,main:e.target.value}}})}/><input placeholder="Mia's dojo/instructor video URL" value={v.dojo} onChange={e=>setData({...data,videos:{...data.videos,[kataId]:{...v,dojo:e.target.value}}})}/><input placeholder='Backup video URL' value={v.backup} onChange={e=>setData({...data,videos:{...data.videos,[kataId]:{...v,backup:e.target.value}}})}/><textarea placeholder='Video notes' value={v.notes} onChange={e=>setData({...data,videos:{...data.videos,[kataId]:{...v,notes:e.target.value}}})}/>{embed?<iframe title='video' src={embed} />:<p><a href={v.main||v.dojo||v.backup} target='_blank'>Open External Video Link</a></p>}</Card></section>}

function Practice({data,update}){const add=(e)=>{e.preventDefault();const f=new FormData(e.currentTarget);update('practiceLogs',[...data.practiceLogs,Object.fromEntries(f.entries())]);e.currentTarget.reset();}; return <section className='list'><Card title='Add Practice Session'><form onSubmit={add}><input name='id' defaultValue={`p-${Date.now()}`} hidden/><input name='date' type='date' required/><input name='time' placeholder='Time practiced'/><input name='kataName' placeholder='Kata practiced'/><input name='beltGoal' placeholder='Belt goal'/><textarea name='improved' placeholder='What improved'/><textarea name='needsWork' placeholder='What needs work'/><textarea name='parentNotes' placeholder='Parent notes'/><textarea name='instructorFeedback' placeholder='Instructor feedback'/><input name='confidence' type='number' min='1' max='5' placeholder='Confidence 1-5'/><button>Add Session</button></form></Card>{data.practiceLogs.slice().reverse().map(l=><Card key={l.id} title={`${l.date} · ${l.kataName||'Practice'}`}><p>Belt: {l.beltGoal}</p><p>Week: {new Date(l.date).toISOString().slice(0,10)}</p></Card>)}</section>}
function Checklist({data,update}){const belt=data.belts.find(b=>b.id===data.student.nextBeltId)||data.belts[0];const list=belt.testChecklist||[];return <section className='list'><Card title={`${belt.name} Test Checklist`}>{list.map(i=><label key={i.id}><input type='checkbox' checked={i.done} onChange={()=>update('belts',data.belts.map(b=>b.id===belt.id?{...b,testChecklist:list.map(x=>x.id===i.id?{...x,done:!x.done}:x)}:b))}/>{i.label}</label>)}<button onClick={()=>update('belts',data.belts.map(b=>b.id===belt.id?{...b,testChecklist:[...list,{id:`c-${Date.now()}`,label:'New item',done:false}]}:b))}>Add Item</button></Card></section>}
function Promotions({data,update}){return <section className='list'><Card title='Add Promotion'><button onClick={()=>update('promotions',[...data.promotions,{id:`pr-${Date.now()}`,date:new Date().toISOString().slice(0,10),previousBelt:data.student.currentBeltId,newBelt:data.student.nextBeltId,instructorName:data.student.instructorName,dojoName:data.student.dojoName,notes:'Great effort!',photo:'placeholder'}])}>Record Promotion</button></Card>{data.promotions.slice().reverse().map(p=><Card key={p.id} title={`${p.date} · ${p.newBelt}`}><p>From {p.previousBelt} to {p.newBelt}</p><p>{p.notes}</p></Card>)}</section>}
function Settings({data,setData}){const exportJson=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='mias-karate-journey.json';a.click();};
const importJson=(e)=>{const file=e.target.files[0];if(!file) return;file.text().then(t=>setData(JSON.parse(t)));};
return <section className='list'><Card title='Student Settings'><input value={data.student.name} onChange={e=>setData({...data,student:{...data.student,name:e.target.value}})}/><input placeholder='Dojo name' value={data.student.dojoName} onChange={e=>setData({...data,student:{...data.student,dojoName:e.target.value}})}/><input placeholder='Instructor name' value={data.student.instructorName} onChange={e=>setData({...data,student:{...data.student,instructorName:e.target.value}})}/><input type='date' value={data.student.upcomingTestDate} onChange={e=>setData({...data,student:{...data.student,upcomingTestDate:e.target.value}})}/></Card><Card title='Data'><button onClick={()=>setData(starterData)}>Reset sample data</button><button onClick={exportJson}>Export JSON</button><input type='file' accept='application/json' onChange={importJson}/></Card></section>}
