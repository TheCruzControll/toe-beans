"use client"
import {useState} from 'react'
import {Card, Button, Progress, Field, Notice, Select, Icon} from 'toe-beans-ui'

type SetEntry={weight:string;reps:string;rpe:string}
export default function Lift({onDone}:{onDone?:()=>void}){
  const [sets,log]=useState<SetEntry[]>([]), [last,remember]=useState<SetEntry>({weight:"135",reps:"8",rpe:"7"})
  const completed=sets.length===3
  const reps=sets.reduce((total,s)=>total+Number(s.reps),0)
  const volume=sets.reduce((total,s)=>total+Number(s.reps)*Number(s.weight),0)
  return <Card className="demo-box demo-lift">
    <div className="demo-head">
      <div><span className="tb-label">Performance Coach</span><h3>Bench press</h3></div>
      <span className="demo-dumbbell" aria-hidden="true"/>
    </div>
    <Progress label="Working sets" value={sets.length} max={3}/>
    <div className="demo-log" aria-label="Set history">
      {[0,1,2].map(i=>{
        const set=sets[i]
        return <div key={i} data-logged={!!set}>
          <span><Icon name={set?'check':'minus'} size={15}/>Set {i+1}</span>
          <span>{set?set.weight+' lb × '+set.reps:'—'}</span>
          <span>{set?'RPE '+set.rpe:'—'}</span>
        </div>
      })}
    </div>
    {completed?<div className="demo-finished"><Notice tone="positive" title="All three sets logged.">
        {reps} reps · {volume.toLocaleString("en-US")} lb total
      </Notice></div>:
      <form onSubmit={event=>{
        event.preventDefault()
        const data=new FormData(event.currentTarget)
        const entry={weight:String(data.get('weight')),reps:String(data.get('reps')),rpe:String(data.get('rpe'))}
        log([...sets,entry]);remember(entry)
        onDone?.()
      }}>
        <div className="demo-fields">
          <Field inputMode="decimal" name="weight" label="Weight (lb)" type="number" min={0} max={9999} step=".5" defaultValue={last.weight} required/>
          <Field inputMode="numeric" name="reps" label="Reps" type="number" min={1} max={999} defaultValue={last.reps} required/>
          <Select name="rpe" label="RPE" defaultValue={last.rpe}>
            {['5','6','7','8','9','10'].map(v=><option key={v}>{v}</option>)}
          </Select>
        </div>
        <Button type="submit"><Icon name="check" size={18}/>Log set {sets.length+1}</Button>
      </form>}
    <Button variant="quiet" disabled={!sets.length} onClick={()=>{remember(sets.at(-1)!);log(sets.slice(0,-1))}}>Undo last set</Button>
  </Card>
}
