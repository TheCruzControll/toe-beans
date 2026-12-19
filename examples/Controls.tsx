"use client"
import {useState} from 'react'
import {
  Accordion, Badge, Button, Card, Chat, Checkbox, Dialog, Field,
  Icon, IconButton, Navigation, Notice, Progress, Select, Switch, Tabs
} from 'toe-beans-ui'

export function Actions(){
  const [busy,save]=useState(false)
  const [saved,done]=useState(false)
  function submit(){
    save(true)
    setTimeout(()=>{save(false);done(true)},850)
  }
  return <div className="demo-actions">
    <Button style={{minWidth:'9.5rem'}} busy={busy} onClick={submit} disabled={saved}>
      {saved&&<Icon name="check"/>}{busy?'Saving…':saved?'Saved':'Save changes'}
    </Button>
    <Button variant="outline" disabled={busy} onClick={()=>done(false)}>Reset</Button>
    <Button variant="quiet" disabled>Unavailable</Button>
  </div>
}

export function Bookmark(){
  const [saved,toggle]=useState(false)
  return <div className="demo-actions">
    <IconButton label={saved?'Remove from favorites':'Add to favorites'}
      aria-pressed={saved} icon="heart" variant={saved?'solid':'outline'}
      onClick={()=>toggle(!saved)}/>
    <span role="status">{saved?'Added to favorites':'Add to favorites'}</span>
  </div>
}

export function Contact(){
  const [name,edit]=useState('')
  return <Field label="Display name" placeholder="Niko Cruz"
    hint="Use up to 20 characters." value={name}
    error={name.length>20?'Remove '+(name.length-20)+' characters.':undefined}
    onChange={e=>edit(e.target.value)}/>
}

export function Choices(){
  const [unit,set]=useState('lb')
  return <Select label="Default weight unit" value={unit} onChange={e=>set(e.target.value)}>
    <option value="lb">Pounds (lb)</option>
    <option value="kg">Kilograms (kg)</option>
  </Select>
}

export function Settings(){
  return <Switch label="Rest timer" hint="Start a timer after each set." defaultChecked/>
}

export function Todo(){
  return <div>
    <Checkbox label="Warm up" defaultChecked/>
    <Checkbox label="Log first set"/>
    <Checkbox label="Start rest timer"/>
  </div>
}

export function Status(){
  return <div className="demo-actions">
    <Badge>Draft</Badge>
    <Badge tone="blue">In progress</Badge>
    <Badge tone="positive">Saved</Badge>
    <Badge tone="caution">Pending</Badge>
    <Badge tone="negative">Failed</Badge>
  </div>
}

export function Meter(){
  const [sets,set]=useState(2)
  return <div className="demo-stack">
    <Progress label="Working sets" value={sets} max={4}/>
    <div className="demo-actions">
      <Button disabled={sets===4} onClick={()=>set(sets+1)}>Log set</Button>
      <Button variant="outline" disabled={!sets} onClick={()=>set(sets-1)}>Undo</Button>
    </div>
  </div>
}

export function Recovery(){
  const [saved,save]=useState(false)
  return <div className="demo-stack">
    {saved?<Notice tone="positive" title="Draft saved."/>:
      <Notice tone="negative" title="Couldn’t save the draft.">Your changes are still here.</Notice>}
    <Button variant="outline" onClick={()=>save(!saved)}>{saved?'Replay error':'Try again'}</Button>
  </div>
}

export function Summary(){
  return <Card className="demo-stack">
    <Badge tone="positive">Complete</Badge>
    <div className="tb-subheading">Saturday strength</div>
    <Progress label="Exercises" value={5} max={5}/>
  </Card>
}

export function Views(){
  return <Tabs label="Training days" items={[
    {id:'today',label:'Today',content:'Upper body · 4 exercises'},
    {id:'next',label:'Tomorrow',content:'Muay Thai · Pad work'},
    {id:'later',label:'Friday',content:'Rest day'}
  ]}/>
}

export function Details(){
  return <Accordion defaultOpen="work" items={[
    {id:'work',title:'What do you work on?',content:'I work on identity and access management at Postman.'},
    {id:'projects',title:'What are you building?',content:'An AI training app and a card collecting game.'},
    {id:'cats',title:'Who are the cats?',content:'Yuzu is the tabby in white socks. Boh Boh is the flame point Siamese.'}
  ]}/>
}

export function Menu(){
  const [current,go]=useState('home')
  return <div className="demo-stack">
    <Navigation current={current} onNavigate={go} items={[
      {id:'home',label:'Home',icon:'home'},
      {id:'saved',label:'Saved',icon:'star'},
      {id:'profile',label:'Profile',icon:'user'}
    ]}/>
    <div aria-live="polite">{current==='home'?'All projects':current==='saved'?'Your starred projects':'Your profile'}</div>
  </div>
}

export function Edit(){
  const [open,setOpen]=useState(false)
  const [name,setName]=useState('Saturday strength')
  return <Dialog title="Rename workout" description="Give this session a name you’ll recognize."
    open={open} onOpenChange={setOpen}
    trigger={<Button variant="ink"><Icon name="sliders"/>Rename workout</Button>}>
    <form className="demo-stack" onSubmit={e=>{
      e.preventDefault()
      setName(String(new FormData(e.currentTarget).get('name')))
      setOpen(false)
    }}>
      <Field name="name" label="Workout name" defaultValue={name} required maxLength={60}/>
      <Button type="submit">Save changes</Button>
    </form>
  </Dialog>
}

export function Conversation(){
  return <div style={{height:360,display:'flex'}}>
    <Chat name="Yuzu" greeting="Ask me about the cats." suggestions={['Who is Boh Boh?','Who is Yuzu?']}
      reply={async(messages)=>{
        await new Promise(resolve=>setTimeout(resolve,600))
        const q=messages.at(-1)!.text
        return /boh/i.test(q)?'Boh Boh is a flame point Siamese.':
          /yuzu/i.test(q)?'I’m Yuzu, the tabby in white socks.':'Try asking about Yuzu or Boh Boh.'
      }}/>
  </div>
}

export function Symbols(){
  return <div className="demo-actions">
    <Icon name="heart"/><Icon name="star"/><Icon name="timer"/>
    <Icon name="message"/><Icon name="sound"/><Icon name="mail"/>
  </div>
}
