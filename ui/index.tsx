"use client";
import React, {useState, useLayoutEffect, useEffect, useRef, useId, type ReactNode} from 'react'
import * as A from '@radix-ui/react-accordion'
import * as D from '@radix-ui/react-dialog'
import * as S from '@radix-ui/react-switch'
import * as T from '@radix-ui/react-tabs'
import paths from './icons.json'

type Props<K extends keyof React.JSX.IntrinsicElements> = React.ComponentProps<K>
export type IconName = keyof typeof paths
export {paths as iconPaths}
export function Icon({name,size=20,...props}: {name:IconName;size?:number}&Props<'svg'>){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d={paths[name]}/>
  </svg>
}
export function Button({variant='solid',size='md',busy=false,className='',disabled,type='button',children,...rest}:
  Props<'button'> & {variant?:'solid'|'ink'|'outline'|'quiet'|'danger';size?:'sm'|'md'|'lg';busy?:boolean}){
  return <button type={type} {...rest} aria-busy={busy||undefined} disabled={disabled||busy}
    className={'tb-btn tb-'+variant+' tb-'+size+' '+className}>
    {busy&&<span aria-hidden="true" className="tb-spinner"/>}{children}
  </button>
}
export function IconButton({icon,label,variant='quiet',...props}:Omit<React.ComponentProps<typeof Button>,'children'> & {icon:IconName;label:string}){
  return <Button aria-label={label} title={props.title??label} variant={variant} {...props} className={'tb-icon-button '+(props.className||'')}><span key={icon} className="tb-symbol"><Icon name={icon}/></span></Button>
}
export function Badge({tone='neutral',children}:{tone?:'neutral'|'positive'|'negative'|'caution'|'blue';children:ReactNode}){
  return <span className={'tb-badge tb-tone-'+tone}>{children}</span>
}
export function Card({className='',...rest}:Props<'div'>){
  return <div className={'tb-card '+className} {...rest}/>
}
export function Field({label,hint,error,id,className='',...props}:Props<'input'> & {label:string;hint?:string;error?:string}){
  const auto=useId(), key=id||auto
  return <div className={'tb-field '+className}>
    <label htmlFor={key}>{label}</label>
    <input {...props} className="tb-input" id={key} aria-invalid={!!error} aria-describedby={error||hint?key+'-msg':undefined}/>
    {(error||hint)&&<span id={key+'-msg'} role={error?'alert':undefined}>{error||hint}</span>}
  </div>
}
export function Select({label,children,id,className='',...rest}:Props<'select'>&{label:string}){
  const auto=useId()
  return <div className={'tb-field '+className}><label htmlFor={id||auto}>{label}</label>
    <div className="tb-select"><select {...rest} id={id||auto} className="tb-input">{children}</select><Icon name="chevron-down" size={16}/></div>
  </div>
}
export function Switch({label,hint,id,...props}:React.ComponentProps<typeof S.Root>&{label:string;hint?:string}){
  const auto=useId(), key=id||auto
  return <div className="tb-switch-row">
    <div><label htmlFor={key}>{label}</label>{hint&&<div id={key+'-hint'}>{hint}</div>}</div>
    <S.Root id={key} aria-describedby={hint?key+'-hint':undefined} {...props} className={'tb-switch '+(props.className||'')}><S.Thumb/></S.Root>
  </div>
}
export function Checkbox({label,...rest}:Props<'input'>&{label:string}){
  return <label className="tb-check"><input type="checkbox" {...rest}/><span><Icon name="check" size={15}/></span>{label}</label>
}
export function Progress({label,value,max=100}:{label:string;value:number;max?:number}){
  const limit=Math.max(max,1), completed=Math.min(limit,Math.max(value,0))
  return <label className="tb-progress"><span>{label} <span>{completed} / {limit}</span></span>
    <progress className="tb-sr" aria-label={label} value={completed} max={limit}/>
    <span className="tb-track" aria-hidden="true"><i style={{transform:"scaleX("+completed/limit+")"}}/></span></label>
}
export function Notice({tone="blue",title,children}:{tone?:'positive'|'negative'|'caution'|'blue';title:string;children?:ReactNode}){
  return <div role={tone==='negative'?'alert':'status'} className={'tb-notice tb-tone-'+tone}><Icon name={tone==='positive'?'check':'alert'}/><div>{title}{children&&<div>{children}</div>}</div></div>
}
export function Accordion({items,defaultOpen}:{
  items:{id:string;title:string;content:ReactNode}[];defaultOpen?:string
}){
  const [open,select]=useState(defaultOpen??'')
  return <A.Root className="tb-accordion" type="single" collapsible value={open} onValueChange={select}
    onPointerDownCapture={mouseInput} onKeyDownCapture={keyInput}>
    {items.map(({id,title,content})=><A.Item key={id} value={id}>
      <A.Header className="tb-question"><A.Trigger>{title}<span aria-hidden="true"/></A.Trigger></A.Header>
      <A.Content forceMount inert={id!==open} aria-hidden={id!==open}>
        <div className="tb-fold"><div>{content}</div></div>
      </A.Content>
    </A.Item>)}
  </A.Root>
}
// Interruption-safe geometry. The highlight moves independently of the text.
// A font swap or a resized label should snap straight to its new resting position.
function keyInput(e:React.KeyboardEvent<HTMLElement>){e.currentTarget.dataset.input='key'}
function mouseInput(e:React.PointerEvent<HTMLElement>){e.currentTarget.dataset.input='pointer'}
function useIndicator<T extends HTMLElement>(selected:string,selector:string){
  const ref=useRef<T>(null)
  useLayoutEffect(()=>{
    const root=ref.current
    if(!root)return
    const bar=root.querySelector<HTMLElement>('.tb-indicator')
    const item=root.querySelector<HTMLElement>(selector)
    if(!bar||!item){root.removeAttribute('data-ready');return}
    const measure=(snap:boolean)=>{
      const x=item.offsetLeft,y=item.offsetTop,w=item.offsetWidth,h=item.offsetHeight
      if(!w||!h)return
      if(snap)bar.style.transition='none'
      const right=root.scrollWidth-x-w,bottom=root.scrollHeight-y-h
      bar.style.clipPath='inset('+y+'px '+right+'px '+bottom+'px '+x+'px round '+(root.classList.contains('tb-nav')?12:30)+'px)'
      if(snap){void bar.offsetWidth;bar.style.transition=''}
      root.dataset.ready='true'
    }
    measure(!root.hasAttribute('data-ready'))
    if(typeof ResizeObserver==='undefined')return
    let first=true
    const ro=new ResizeObserver(()=>{
      if(first){first=false;return}
      measure(true)
    })
    ro.observe(root)
    root.querySelectorAll<HTMLElement>('[data-option]').forEach(node=>ro.observe(node))
    return ()=>ro.disconnect()
  },[selected,selector])
  return ref
}
type Item = {id:string;label:string;icon?:IconName}
export function Tabs({items,label,value,defaultValue,onChange}:{
  items:(Item&{content:ReactNode})[];label:string;value?:string;defaultValue?:string;onChange?:(v:string)=>void
}){
  const [local,set]=useState(defaultValue??items[0]?.id)
  const active=value??local
  const ref=useIndicator<HTMLDivElement>(active,'[role=tab][aria-selected=true]')
  const render=(i:Item)=><>{i.icon&&<Icon name={i.icon} size={17}/>}{i.label}</>
  return <T.Root className="tb-tabs" value={active} onValueChange={v=>{set(v);onChange?.(v)}}>
    <div className="tb-tab-scroll">
      <T.List ref={ref} aria-label={label} onPointerDownCapture={mouseInput} onKeyDownCapture={keyInput}>
        {items.map(i=><T.Trigger key={i.id} value={i.id} data-option="">{render(i)}</T.Trigger>)}
        <span className="tb-indicator" aria-hidden="true">
          {items.map(i=><span key={i.id}>{render(i)}</span>)}
        </span>
      </T.List>
    </div>
    {items.map(i=><T.Content key={i.id} value={i.id}>{i.content}</T.Content>)}
  </T.Root>
}
export function Navigation({items,current,vertical=false,label='Main',onNavigate}:{
  items:(Item&{href?:string})[];current:string;vertical?:boolean;label?:string;onNavigate?:(id:string)=>void
}){
  const ref=useIndicator<HTMLElement>(current,'[aria-current=page]')
  return <nav ref={ref} aria-label={label} className={'tb-nav'+(vertical?' tb-vertical':'')}
    onKeyDownCapture={keyInput} onPointerDownCapture={mouseInput}>
    <i className="tb-indicator" aria-hidden="true"/>
    {items.map(i=>{
    const inner=<>{i.icon&&<Icon name={i.icon} size={19}/>}{i.label}</>
    const active=i.id===current?'page':undefined
    return i.href?<a key={i.id} data-option="" href={i.href} aria-current={active} onClick={()=>onNavigate?.(i.id)}>{inner}</a>:
      <button type="button" key={i.id} data-option="" aria-current={active} onClick={()=>onNavigate?.(i.id)}>{inner}</button>
  })}</nav>
}
export function Dialog({title,description,trigger,children,open,onOpenChange,className='',container}:{
  title:string;description?:string;trigger?:React.ReactElement;children:ReactNode;open?:boolean;
  onOpenChange?:(v:boolean)=>void;className?:string;container?:HTMLElement
}){
  const source=useRef<HTMLElement|null>(null)
  const [instant,setInstant]=useState(false)
  return <D.Root open={open} onOpenChange={onOpenChange}>
    {trigger&&<D.Trigger asChild onPointerDown={()=>setInstant(false)} onKeyDown={()=>setInstant(true)}>{trigger}</D.Trigger>}
    <D.Portal container={container}>
      <D.Overlay className="tb-overlay" data-instant={instant||undefined}/>
      <D.Content data-instant={instant||undefined} onEscapeKeyDown={()=>setInstant(true)}
        onKeyDownCapture={e=>{if(e.key==='Enter'||e.key===' ')setInstant(true)}} onPointerDownCapture={()=>setInstant(false)}
        className={'tb-dialog '+className} {...(!description?{'aria-describedby':undefined}:{})}
        onOpenAutoFocus={()=>{source.current=document.activeElement as HTMLElement}}
        onCloseAutoFocus={e=>{if(!trigger&&source.current?.isConnected){e.preventDefault();source.current.focus()}}}>
        <div className="tb-dialog-top"><D.Title>{title}</D.Title>
          <D.Close asChild><IconButton label="Close dialog" icon="close"/></D.Close>
        </div>
        {description&&<D.Description>{description}</D.Description>}
        {children}
      </D.Content>
    </D.Portal>
  </D.Root>
}
export type ChatMessage = {role:'user'|'assistant';text:string}
export type Reply = (messages:ChatMessage[], signal:AbortSignal)=>Promise<string>
/** The host supplies a response adapter. Nothing leaves the device by default. */
export function Chat({name,greeting,welcome,avatar,reply,suggestions=[],placeholder='Write a message…',onCue}:{
  name:string;greeting:string;welcome?:ReactNode;avatar?:ReactNode;reply:Reply;suggestions?:string[];placeholder?:string;onCue?:(cue:'send'|'reply')=>void
}){
  const [draft,setDraft]=useState(''),[pending,setPending]=useState(false),[error,setError]=useState(false)
  const [messages,setMessages]=useState<ChatMessage[]>([{role:'assistant',text:greeting}])
  const list=useRef<HTMLDivElement>(null),input=useRef<HTMLTextAreaElement>(null),request=useRef<AbortController|null>(null)
  useEffect(()=>()=>request.current?.abort(),[])
  useLayoutEffect(()=>{if(list.current)list.current.scrollTop=list.current.scrollHeight},[pending,messages,error])
  async function send(text:string){
    text=text.trim()
    if(!text||request.current)return
    const ctl=new AbortController()
    request.current=ctl
    const next:ChatMessage[]=[...messages,{role:'user',text}]
    setDraft('');setError(false);setMessages(next);setPending(true);onCue?.('send')
    if(!matchMedia('(pointer:coarse)').matches)input.current?.focus({preventScroll:true})
    try{
      const response=await reply(next,ctl.signal)
      if(!response.trim())throw Error('Empty reply')
      if(!ctl.signal.aborted){setMessages([...next,{role:'assistant',text:response}]);onCue?.('reply')}
    }catch{
      if(!ctl.signal.aborted){setError(true);setDraft(text);setMessages(messages)}
    }finally{request.current=null;if(!ctl.signal.aborted)setPending(false)}
  }
  return <div className="tb-chat">
    <div ref={list} className="tb-log" role="log" aria-label={'Chat with '+name} aria-live="polite">
      {welcome&&messages.length===1?welcome:messages.map((m,i)=><div className={'tb-message tb-'+m.role} key={i} data-first={i===0||undefined}>
        {m.role==='assistant'&&avatar}
        <div><span className="tb-sr">{m.role==='assistant'?name:'You'}</span>{m.text}</div>
      </div>)}
      {pending&&<div className="tb-message tb-assistant">{avatar}<div><span className="tb-typing" aria-label="Replying" role="status"><i/><i/><i/></span></div></div>}
    </div>
    {error&&<Notice tone="negative" title="Couldn’t send. Try again."/>}
    {messages.length===1&&suggestions.length>0&&<div className="tb-prompts">{suggestions.map(q=><Button key={q} size="sm" variant="outline" onClick={()=>send(q)}>{q}</Button>)}</div>}
    <form onSubmit={e=>{e.preventDefault();send(draft)}} className="tb-composer">
      <textarea rows={1} maxLength={2000} ref={input} readOnly={pending} placeholder={placeholder} aria-label="Message" value={draft}
        onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send(draft)}}}/>
      <IconButton icon="send" variant="solid" label="Send message" type="submit" disabled={!draft.trim()||pending}/>
    </form>
  </div>
}
