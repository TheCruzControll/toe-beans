import fs from 'node:fs'
const write=(name,body)=>fs.writeFileSync('dist/'+name,body)
const palette={
 paper:['#FCFCFA','#17181D','Page background'],
 surface:['#FFFFFF','#23242C','Cards, sheets and dialogs'],
 soft:['#F1F2F5','#2E303A','Control wells and hover'],
 ink:['#191A1F','#F7F7F2','Titles and primary text'],
 body:['#30343E','#E1E2EA','Running text'],
 quiet:['#565967','#B9BCCB','Secondary labels'],
 line:['#E2E3E8','#40424C','Decorative dividers'],
 edge:['#838691','#9094A3','Form boundaries'],
 blue:['#214ED6','#9BB5FF','Links, actions and focus'],
 'on-blue':['#FFFFFF','#111F49','Text on the action color'],
 wash:['#E9EFFF','#25335A','Selected items'],
 bean:['#EE4174','#FF80A4','Illustration accent'],
 honey:['#FFBB3D','#FFCE69','Pixel highlights'],
 positive:['#146943','#7CE0B0','Saved and complete'],
 negative:['#B12F44','#FF99AB','Errors and removal'],
 caution:['#85510B','#F3CA79','Attention and pending']
}
const fonts={display:'"TB Lora",Georgia,serif',sans:'"TB Sans",system-ui,sans-serif',mono:'"TB Mono",monospace'}
const space=[0,4,8,12,16,20,24,32,40,48,64,80,96]
const radius={small:8,field:14,panel:24,sheet:32,dialog:44,pill:999}
const type={
 hero:['display',100,1.02,-.063],title:['display',56,1.07,-.052],heading:['display',36,1.14,-.043],
 subheading:['display',24,1.22,-.036],lead:['sans',20,1.46,-.024],body:['sans',16,1.5,-.016],
 control:['sans',15,1.32,-.012],note:['sans',14,1.46,-.008],label:['mono',12,1.4,.045]
}
const motion={press:'120ms',shift:'180ms',enter:'260ms',exit:'180ms',glide:'260ms',ease:'cubic-bezier(.23,1,.32,1)',spring:'cubic-bezier(.34,1.23,.64,1)',leave:'cubic-bezier(.215,.61,.355,1)',slide:'cubic-bezier(.65,0,.35,1)'}
const pairs=(obj,fn)=>Object.fromEntries(Object.entries(obj).map(fn))
const light=pairs(palette,([k,v])=>[k,v[0]]),dark=pairs(palette,([k,v])=>[k,v[1]])
const tokens={color:{light,dark},type,fonts,space,radius,motion}
const json=obj=>JSON.stringify(obj,null,2)+'\n'
const vars=(obj,pre='',unit='')=>Object.entries(obj).map(([n,v])=>'  --tb-'+pre+n+': '+v+unit+';').join('\n')
const css='.tb {\n'+vars(light)+'\n'+vars(fonts,'font-')+'\n'+vars({...space},'space-','px')+'\n'+vars(radius,'radius-','px')+'\n'+vars(motion,'motion-')+'\n  color-scheme: light;\n}\n.tb[data-tb-theme="dark"],.tb [data-tb-theme="dark"] {\n'+vars(dark)+'\n  color-scheme: dark;\n}\n'+Object.entries(type).map(([k,[f,s,h,t]])=>'.tb-'+k+' {font: 400 '+s/16+'rem/'+h+' var(--tb-font-'+f+'); letter-spacing: '+t+'em;'+(k==='label'?' text-transform: uppercase;':'')+'}').join('\n')+'\n'
write('tokens.json',json(tokens))
write('tokens.css',css)
write('palette.json',json({palette,space,type,radius,motion}))
const paths={
  plus:'M5 12h14M12 5v14', minus:'M5 12h14', close:'M6 6l12 12M6 18 18 6',check:'m4 12 5 5L20 6',
  'chevron-down':'m6 9 6 6 6-6','chevron-left':'m15 6-6 6 6 6','chevron-right':'m9 6 6 6-6 6',
  expand:'M14 4h6v6M4 14v6h6M20 4l-6 6M4 20l6-6',
  menu:'M3 6h18M3 12h18M3 18h18',
  copy:'M10 8h9a2 2 0 012 2v9a2 2 0 01-2 2h-9a2 2 0 01-2-2v-9a2 2 0 012-2zM4 16a2 2 0 01-1-2V5a2 2 0 012-2h9a2 2 0 012 1.5',
  code:'m6 7-5 5 5 5M18 7l5 5-5 5M14 4l-4 16',
  download:'M12 3v12m-5-5 5 5 5-5M3.5 15v3a2 2 0 002 2h13a2 2 0 002-2v-3',
  focus:'M4 9V5a1 1 0 011-1h4m6 0h4a1 1 0 011 1v4m0 6v4a1 1 0 01-1 1h-4m-6 0H5a1 1 0 01-1-1v-4M12 10v4m-2-2h4',
  grid:'M4 3h5l1 1v5l-1 1H4L3 9V4zM15 3h5l1 1v5l-1 1h-5l-1-1V4zM4 14h5l1 1v5l-1 1H4l-1-1v-5zM15 14h5l1 1v5l-1 1h-5l-1-1v-5z',
  layers:'m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
  home:'m3 10 9-7 9 7v9a2 2 0 01-2 2h-4v-7H9v7H5a2 2 0 01-2-2z',
  folder:'M2 6a2 2 0 012-2h5l3 3h8a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2z',
  star:'m12 2 3 6.5L22 10l-5 5 1 7-6-3.5L6 22l1-7-5-5 7-1.5z',
  sparkle:'M12 1q0 10 10 11-10 1-10 11Q11 13 2 12 12 11 12 1Z',
  message:'M7 19H5a3 3 0 01-3-3V6a3 3 0 013-3h14a3 3 0 013 3v10a3 3 0 01-3 3h-7l-5 3zM7 9h10M7 13h6',
  send:'M12 20V4m-7 7 7-7 7 7',
  mail:'M4 5h16a2 2 0 012 2v11a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2zM3 6l9 7 9-7',
  heart:'M12 21C9 18 2 14 2 8a5 5 0 0110 0 5 5 0 0110 0c0 6-7 10-10 13Z',
  moon:'M20.7 14A9 9 0 0110 3.3 9 9 0 1020.7 14Z',
  sun:'M17 12a5 5 0 11-10 0 5 5 0 1110 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5',
  'sound-off':'M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5',
  sound:'M2 9h4l5-4v14l-5-4H2zM15 9a4 4 0 010 6m3-9a8 8 0 010 12',
  wave:'M2 11v2m4-6v10m4-14v18m4-13v8m4-10v12m4-7v2',
  play:'M6 4v16l14-8z',pause:'M7 5v14M17 5v14',
  reset:'M3 10a9 9 0 119 11 9 9 0 01-8-5M3 4v6h6',
  search:'M17 10a7 7 0 11-14 0 7 7 0 0114 0zm-2 5 6 6',
  timer:'M20 13a8 8 0 11-16 0 8 8 0 0116 0ZM10 2h4m-2 7v4l3 2m3-8 2-2',
  calendar:'M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2ZM7 3v4m10-4v4M3 10h18m-14 5h2m3 0h2',
  user:'M16 7a4 4 0 11-8 0 4 4 0 018 0ZM4 21a8 7 0 0116 0z',
  computer:'M4 4h16a2 2 0 012 2v10H2V6a2 2 0 012-2zM12 16v4m-4 0h8',
  phone:'M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zm3 17h2',
  sliders:'M3 7h3m4 0h11m-18 10h11m4 0h3M10 7a2 2 0 11-4 0 2 2 0 014 0Zm8 10a2 2 0 11-4 0 2 2 0 014 0Z',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
  pin:'M8 3h8l-1 7 4 4v1H5v-1l4-4zM12 15v7',
  strength:'M2 10v4m3-8v12m3-9v6m8-6v6m3-9v12m3-8v4M8 12h8',
  progress:'M4 20v-6m5 6V9m6 11v-8m5 8V4',
  alert:'M12 8v5m0 3v.2M21 12a9 9 0 11-18 0 9 9 0 0118 0Z',
  lock:'M7 10V7a5 5 0 0110 0v3M6 10h12a2 2 0 012 2v7a2 2 0 01-2 2H6a2 2 0 01-2-2v-7a2 2 0 012-2Zm6 4v3'
}
fs.writeFileSync('ui/icons.json',json(paths))
for(const [name,d] of Object.entries(paths))write('icons/'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>')
// Mono 16-bit PCM. A short attack removes clicks. Pitched mallet modes decay separately.
const sounds={
  tap:['Tap','Confirm a switch',[[0,740,.082,.15],[0,1290,.047,.035]]],
  open:['Lift','Open a focused view',[[0,523.25,.16,.13],[.055,784,.21,.11]]],
  close:['Fold','Return to the page',[[0,659.26,.13,.1],[.048,440,.15,.10]]],
  send:['Send','Send a message',[[0,587.33,.09,.12],[.032,880,.14,.11]]],
  reply:['Hello','Receive a reply',[[0,784,.18,.12],[.074,988,.2,.095]]],
  success:['Done','Finish a task',[[0,523.25,.27,.12],[.056,659.25,.28,.10],[.116,1046.5,.33,.093]]]
}
const cues={}
for(const [id,[name,use,notes]] of Object.entries(sounds)){
 const duration=Math.max(...notes.map(([at,f,len])=>at+len)),rate=44100,n=Math.ceil(duration*rate),buf=Buffer.alloc(44+n*2)
 buf.write("RIFF");buf.writeUInt32LE(buf.length-8,4);buf.write("WAVEfmt ",8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(1,22);buf.writeUInt32LE(rate,24);buf.writeUInt32LE(rate*2,28);buf.writeUInt16LE(2,32);buf.writeUInt16LE(16,34);buf.write("data",36);buf.writeUInt32LE(n*2,40)
 const wave=Array(64).fill(0)
 for(let i=0;i<n;i++){
   const v=notes.reduce((sum,[at,f,len,amp])=>{
    const t=i/rate-at;if(t<0||t>=len)return sum
    const k=t*6.283185*f,env=Math.min(1,t/.005)*Math.exp(-4.7*t/len)*Math.min(1,(len-t)/.024)
    return sum+amp*env*(Math.sin(k)+.23*Math.sin(k*2.013)*Math.exp(-20*t)+.09*Math.sin(k*3.07))
   },0)
   buf.writeInt16LE(Math.round(v*32767),44+i*2)
   const bucket=Math.floor(i*wave.length/n)
   wave[bucket]=Math.max(Math.round(Math.abs(v)*160),wave[bucket])
 }
 write('sounds/'+id+'.wav',buf);cues[id]={name,use,duration:Math.round(duration*1000),wave}
}
write('sounds.json',json(cues))


const favicon=fs.readFileSync('assets/identity/favicon.svg','utf8')
for(const k of ['light','night']){
  write('identity/favicon-'+k+'.svg',favicon.replace(/<style>.*?<\/style>/,'<style>.'+(k==='light'?'night':'day')+'{display:none}.'+(k==='light'?'day':'night')+'{display:inline}</style>'))
}
