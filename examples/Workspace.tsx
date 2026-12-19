"use client"
import {useState} from 'react'
import {Navigation, Card, Icon, IconButton, Button, type IconName} from 'toe-beans-ui'

const nav=[
  {id:'home',icon:'home',label:'Home'},
  {id:'projects',icon:'folder',label:'Projects'},
  {id:'saved',icon:'star',label:'Saved'}
] as const
const files:{title:string;detail:string;icon:IconName;project:boolean}[]=[
  {title:'Performance Coach',detail:'Training log',icon:'strength',project:true},
  {title:'Boris',detail:'Card collection',icon:'layers',project:true},
  {title:'Ask Yuzu',detail:'Chat prototype',icon:'message',project:true},
  {title:'Voice notes',detail:'Sound sketches',icon:'wave',project:false}
]
export default function Workspace(){
  const [page,go]=useState('home')
  const [saved,save]=useState(['Boris'])
  function toggle(title:string){
    save(old=>old.includes(title)?old.filter(v=>v!==title):[...old,title])
  }
  const visible=files.filter(file=>page==='saved'?saved.includes(file.title):page==='home'||file.project)
  return <Card className="demo-box demo-space">
    <div className="demo-rail">
      <div className="demo-title"><span className="demo-paw"/>Niko Cruz</div>
      <Navigation items={[...nav]} current={page} onNavigate={go} vertical label="Workspace"/>
    </div>
    <div className="demo-library">
      <h3>{nav.find(item=>item.id===page)?.label}</h3>
      {visible.length===0&&<div className="demo-empty">
        <div aria-hidden="true"><Icon name="star" size={38}/><Icon name="sparkle" size={12}/><Icon name="sparkle" size={8}/></div>
        <p role="status">Star a project to keep it here.</p>
        <Button variant="outline" size="sm" onClick={()=>go('projects')}>Browse projects</Button>
      </div>}
      {visible.map(({title,detail,icon})=><div key={title} className="demo-file" data-icon={icon}>
        <Icon name={icon}/><div>{title}<small>{detail}</small></div>
        <IconButton label={(saved.includes(title)?'Unstar ':'Star ')+title} icon="star"
          aria-pressed={saved.includes(title)} onClick={()=>toggle(title)}/>
      </div>)}
    </div>
  </Card>
}
