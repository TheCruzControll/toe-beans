"use client"
import {Card, Accordion} from 'toe-beans-ui'

const items=[
  {id:'name',title:'Why Toe Beans?',content:'It started with a tiny paw for Niko’s browser tab. The pink pads and ginger cuff are a nod to Yuzu and Boh Boh.'},
  {id:'type',title:'Which fonts do you use?',content:'Lora for titles, DM Sans for reading and controls, and DM Mono for small labels and numbers.'},
  {id:'motion',title:'Can I turn off motion?',content:'Yes. The kit follows your device’s reduced motion setting. You can also pause the objects in the Motion section.'},
  {id:'sound',title:'When does it make sound?',content:'Only when you turn on sound or press a key in the sampler. Hover, scrolling and idle moments stay quiet.'}
]
export default function Questions(){
  return <Card className="demo-box demo-questions">
    <span className="demo-envelope" aria-hidden="true"/>
    <h3>Good to know</h3>
    <Accordion items={items} defaultOpen="name"/>
  </Card>
}
