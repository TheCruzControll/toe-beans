"use client"
import {useState} from 'react'
import {Card, Chat, IconButton, Icon, type Reply} from 'toe-beans-ui'

const sample:Reply = async (messages,signal)=>{
  await new Promise(resolve=>setTimeout(resolve,730))
  if(signal.aborted) throw new Error("Canceled")
  const q=messages.at(-1)!.text.toLowerCase()
  if(/boh|cat|yuzu|sock|pet/.test(q))
    return "I’m Yuzu, the tabby in white socks. Boh Boh is the flame point Siamese. We share the spotlight on Niko’s site."
  if(/project|boris|coach|build|gym|game|made/.test(q))
    return "Niko’s building Performance Coach, an AI training app, and Boris, a card collecting game featuring League of Legends champions."
  if(/experience|career|work|postman|job|meta|blend|niko/.test(q))
    return "Niko works on identity and access management at Postman. Before that, he worked on advertiser metrics at Meta and home insurance at Blend."
  if(/design|brand|paw|toe|bean/.test(q))
    return "The paw is called Toe Beans. Niko paired it with Lora for big titles, DM Sans for controls and tiny, low-poly versions of us."
  return "I’ve got a few stories here. Try asking about Niko’s work, his projects, or the two cats on his site."
}
type Props = {reply?:Reply; onCue?:(event:'send'|'reply')=>void}
export default function AskYuzu({reply=sample,onCue}:Props){
  const [thread,reset]=useState(0)
  return <Card className="demo-box demo-chat">
    <div className="demo-head">
      <div className="demo-title">
        <span className="demo-avatar" aria-hidden="true"/>
        <div><h3>Ask Yuzu</h3><small>{reply===sample?'Sample replies':'Niko’s assistant'}</small></div>
      </div>
      <IconButton icon="reset" label="New conversation" onClick={()=>reset(n=>n+1)}/>
    </div>
    <Chat key={thread} name="Yuzu" reply={reply} onCue={onCue}
      greeting="Hi, I’m Yuzu. What would you like to know about Niko?"
      welcome={<div className="demo-hello">
        <div aria-hidden="true"><Icon name="sparkle" size={14}/><Icon name="sparkle" size={9}/></div>
        <h4>Hi, I’m Yuzu.</h4>
        <p>What would you like to know about Niko?</p>
      </div>}
      suggestions={['His work', 'His projects', 'Meet the cats']}
      placeholder="Ask Yuzu anything…"/>
  </Card>
}
