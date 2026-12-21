// Scan conversion for devices without hardware 3D. Reuse the projection,
// depth, and color buffers. Most faces sample exactly one painted color.
function renderer(faces,texture){
 let points,ids,coords,uniform,image,pixels,depth,uvX,uvY,lightAt;
 const clamp=n=>n>255?255:n<6?6:n|0;
 const pack=(r,g,b)=>0xff000000|(clamp(b)<<16)|(clamp(g)<<8)|clamp(r);
 function prepare(){
   const indices=new Map();
   ids=new Uint16Array(faces.length*3);
   uniform=new Int32Array(faces.length).fill(-1);
   for(let j=0;j<faces.length;j++){
     const {pos,uv}=faces[j];
     for(let n=0;n<3;n++){
       if(!indices.has(pos[n]))indices.set(pos[n],indices.size*3);
       ids[j*3+n]=indices.get(pos[n])
     }
     if(uv[0][0]===uv[1][0]&&uv[0][0]===uv[2][0]&&uv[0][1]===uv[1][1]&&uv[0][1]===uv[2][1]){
       uniform[j]=3*((uv[0][0]|0)+128*(uv[0][1]|0))
     }
   }
   points=Array.from(indices.keys());
   coords=new Float32Array(points.length*3)
 }
 const tex=texture;
 function sample(i,dx,dy){
   const a=tex[i]+dx*(tex[i+3]-tex[i]);
   return a+dy*(tex[i+384]+dx*(tex[i+387]-tex[i+384])-a)
 }
 return (width,height,angle,scale,pitch,offsetY=0)=>{
   if(!points)prepare();
   const count=width*height;
   if(!depth||depth.length!==count){
     image=new Uint8ClampedArray(count*4);
     pixels=new Uint32Array(image.buffer);
     depth=new Float32Array(count);uvX=new Float32Array(count);uvY=new Float32Array(count);lightAt=new Float32Array(count)
   }
   depth.fill(1e6);pixels.fill(0);lightAt.fill(0);
   const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180),
     cp=Math.cos(pitch*Math.PI/180),sp=Math.sin(pitch*Math.PI/180);
   const size=height*.932*scale/984;
   for(let n=0,t=0;n<points.length;n++,t+=3){
     const p=points[n],z=p[0]*s+p[2]*c,y=p[1]-501;
     coords[t]=width*.5+size*(p[0]*c-p[2]*s)-.5;
     coords[t+1]=height*(.5+offsetY)+size*(y*cp+z*sp)-.5;
     coords[t+2]=z*cp-y*sp
   }
   for(let j=0,n=0;j<faces.length;j++,n+=3){
     const i0=ids[n],i1=ids[n+1],i2=ids[n+2];
     const x0=coords[i0],x1=coords[i1],x2=coords[i2],y0=coords[i0+1],y1=coords[i1+1],y2=coords[i2+1];
     const l=Math.max(0,Math.ceil(Math.min(x0,x1,x2))),r=Math.min(width-1,Math.floor(Math.max(x0,x1,x2)));
     if(l>r)continue;
     const top=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),bottom=Math.min(height-1,Math.floor(Math.max(y0,y1,y2)));
     if(top>bottom)continue;
     const a=x0-x2,b=x1-x2,c=y0-y2,d=y1-y2,det=d*a-b*c;
     if(Math.abs(det)<1e-7)continue;
     const ax=d/det,ay=-b/det,bx=-c/det,by=a/det;
     const z2=coords[i2+2],za=coords[i0+2]-z2,zb=coords[i1+2]-z2;
     const light=faces[j].light,index=uniform[j],flat=index>=0,uv=faces[j].uv;
     const rgb=flat?pack(tex[index]*light,tex[index+1]*light,tex[index+2]*light):0;
     let p0=(l-x2)*ax+(top-y2)*ay,q0=(l-x2)*bx+(top-y2)*by;
     {
       const u2=uv[2][0]-.5,v2=uv[2][1]-.5,
             ua=uv[0][0]-uv[2][0],ub=uv[1][0]-uv[2][0],
             va=uv[0][1]-uv[2][1],vb=uv[1][1]-uv[2][1];
       const ux=ax*ua+bx*ub,vx=ax*va+bx*vb;
       // Clip each scan line to the three half planes before depth testing.
       // The colored cards in particular have many nearly parallel surfaces.
       const zx=ax*za+bx*zb,one=1e-5,ex=-ax-bx,rx=1/ax,ry=1/bx,re=1/ex;
       for(let row=top;row<=bottom;row++,p0+=ay,q0+=by){
         let start=0,end=r-l;
         const rest=1-p0-q0;
         if(ax>0)start=Math.max(start,(-one-p0)*rx);else if(ax<0)end=Math.min(end,(-one-p0)*rx);else if(p0< -one)continue;
         if(bx>0)start=Math.max(start,(-one-q0)*ry);else if(bx<0)end=Math.min(end,(-one-q0)*ry);else if(q0< -one)continue;
         if(ex>0)start=Math.max(start,(-one-rest)*re);else if(ex<0)end=Math.min(end,(-one-rest)*re);else if(rest< -one)continue;
         const from=Math.ceil(start);
         if(from>end)continue;
         let depthAt=z2+za*p0+zb*q0+from*zx;
         const offset=row*width+l,last=offset+Math.floor(end);
         if(flat){
           for(let idx=offset+from;idx<=last;idx++,depthAt+=zx){
             if(depth[idx]>depthAt){pixels[idx]=rgb;depth[idx]=depthAt;lightAt[idx]=0}
           }
         }else{
           let u=u2+p0*ua+q0*ub+from*ux,v=v2+p0*va+q0*vb+from*vx;
           for(let idx=offset+from;idx<=last;idx++,depthAt+=zx,u+=ux,v+=vx){
             if(depth[idx]>depthAt){depth[idx]=depthAt;uvX[idx]=u;uvY[idx]=v;lightAt[idx]=light}
           }
         }
       }
     }
   }
   // Resolve only the nearest surface. Hidden paper layers and tiny overlapping
   // keys on the laptop don't each pay for a filtered texture sample.
   for(let idx=0;idx<count;idx++){
     const light=lightAt[idx];if(!light)continue;
     const u=uvX[idx],v=uvY[idx],tx=u|0,ty=v|0,k=3*(tx+128*ty),dx=u-tx,dy=v-ty;
     pixels[idx]=pack(sample(k,dx,dy)*light,sample(k+1,dx,dy)*light,sample(k+2,dx,dy)*light)
   }
   return image
 }
}
// Niko's Minis. Indexed XYZ positions and UV pairs, followed by the faces and their painted light values.
const minis=(()=>{
 const unpack=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const data=__PORTRAITS__;
 let coatTex;
 const cache=new Map();
 function get(key){
  const id=key;
  if(cache.has(id))return cache.get(id);
  const [yaw,pitch,w,h,encoded]=data[key],a=new Int16Array(unpack(encoded).buffer);
  let cursor=2;
  const pos=Array.from({length:a[0]},()=>[a[cursor++]/32,a[cursor++]/32,a[cursor++]/32]);
  const uv=Array.from({length:a[1]},()=>[a[cursor++]/128,a[cursor++]/128]);
  const geo=[];
  while(cursor<a.length){
    geo.push({pos:[pos[a[cursor++]],pos[a[cursor++]],pos[a[cursor++]]],
              uv:[uv[a[cursor++]],uv[a[cursor++]],uv[a[cursor++]]],light:a[cursor++]/256})
  }
  const texture=coatTex??=unpack('__PORTRAIT_RGB__');
  const model={yaw,pitch,w,h,geo,texture,draw:renderer(geo,texture)};
  cache.set(id,model);return model
 }
 return {get,size:k=>data[k].slice(2,4)};
})();

// 3D poses for the two portrait slots. The turntable and the shelf reuse the same meshes.
const portraits=(()=>{
 const rad=Math.PI/180,sin=Math.sin,cos=Math.cos,clamp=x=>Math.min(1,Math.max(0,x));
 const mix=(a,b,t)=>a+(b-a)*t,cache=new Map();
 const pulse=(t,on,off,ramp)=>{let u=clamp(Math.min(t-on,off-t)/ramp);return u*u*(3-2*u)};
 const blink=(t,at,dur)=>pulse(t,at,at+dur,dur*.35);
 function pivot([cx,cy,cz],yaw,pitch,roll,bob=0){
   const A=cos(yaw*rad),B=sin(yaw*rad),C=cos(pitch*rad),D=sin(pitch*rad),E=cos(roll*rad),F=sin(roll*rad);
   return ([x,y,z])=>{
     x-=cx;y-=cy;z-=cz;
     const a=x*A-z*B,b=x*B+z*A,c=y*C+b*D;
     return [cx+a*E-c*F,cy+c*E+a*F+bob,cz+b*C-y*D]
   }
 }
 function jacket(){
   const a=new Int16Array(Uint8Array.from(atob(denimBody),c=>c.charCodeAt(0)).buffer);
   let i=2;
   const xyz=Array.from({length:a[0]},()=>[a[i++]/32,a[i++]/32,a[i++]/32]);
   const uv=Array.from({length:a[1]},()=>[a[i++]/128,a[i++]/128]);
   const out=[];
   while(i<a.length)out.push({pos:[xyz[a[i++]],xyz[a[i++]],xyz[a[i++]]],uv:[uv[a[i++]],uv[a[i++]],uv[a[i++]]],light:a[i++]/256});
   return out
 }
 // Remap only the eye patches. Eyelids close against the original painted faces.
 function eyes(tex,base,cx,cy,rx,ry,closed){
   const f=Math.round(5*closed)/5;
   for(let x=-rx;x<=rx;x++)for(let y=-ry;y<=ry;y++){
     const nx=x/rx,ny=y/ry;
     if(nx*nx+ny*ny>1.03)continue;
     const j=(cx+x+128*(cy+y))*3,dy=y-f*ry*(.28-.34*nx*nx);
     const sy=Math.round(dy/Math.max(.06,1-f));
     // At full opening restore the original ink, including edge pixels.
     const paint=!f||Math.abs(sy)<=ry*Math.sqrt(Math.max(0,1-nx*nx));
     const k=(cx+x+128*(cy+sy))*3;
     const col=ry<6?[217,175,129]:[227,188,145];
     for(let c=0;c<3;c++)tex[j+c]=f>.75&&Math.abs(dy)<Math.max(.76,.16*ry)&&Math.abs(nx)<.85?[36,28,44][c]:paint?base[k+c]:col[c];
   }
 }
 function build(id){
   const detail=id==='catDetail',cats=detail||id==='loCats';
   const orig=minis.get(detail?'loCats':id);
   const texture=new Uint8Array(orig.texture.length+(cats&&!detail?4*384:0));texture.set(orig.texture);
   const geo=[],joints={};
   // Collect shared vertices once, per moving part. No writes to the source meshes.
   function attach(name,tris,xform=p=>p){
     const links=new Map,points=joints[name]??=[];
     for(const t of tris){
       const pos=t.pos.map(p=>{
         if(!links.has(p)){
           const v=xform(p),q=v.slice();points.push([v,q]);links.set(p,q)
         }
         return links.get(p)
       });
       geo.push({pos,uv:t.uv,light:t.light})
     }
   }
   function move(part,fn){
     for(const [p,q] of joints[part]){const r=fn(p);q[0]=r[0];q[1]=r[1];q[2]=r[2]}
   }
   const g=orig.geo;
   let pose,revision=0;
   function model(){
     return {geo,texture,pose,get revision(){return revision},draw:renderer(geo,texture),yaw:cats?1:8,pitch:cats?1:2,w:orig.w,h:orig.h}
   }
   if(!cats){
     attach('body',g.slice(0,368));
     attach('head',g.slice(368));
     let old=-1,oldWink=-1;
     pose=(t,active=0,phase=0,tx=0,ty=0,watch=0)=>{
       const a=t*Math.PI/4,look=pulse(t,1.11,3.66,.72);
       const breath=-8.7*sin(a*2);
       // The pointer controls the neck independently from the hover nod
       // and wink. Blend angles before rotating so the head stays rigid.
       const nod=active*pulse(phase,.04,.63,.26),greet=active*pulse(phase,.28,1.28,.33);
       const engage=Math.max(active,watch);
       const yaw=mix(23*look-5*sin(2*a),-8+tx*(24+22*watch),engage);
       const pitch=mix(-2+2*sin(a*3)-2*look,-2-ty*(13+12*watch),engage);
       const roll=mix(sin(a*2)*2.4+6*look,-tx*3.4,engage);
       move('head',pivot([0,457,-9],yaw,pitch+19*nod-5*greet,
         roll-3*greet,breath-10*active+21*nod));
       move('body',([x,y,z])=>{
         const v=clamp((934-y)/295);
         return [x*(1-.00078*breath*v),y+breath*v,z+breath*v*.48]
       });
       const eyelid=Math.round(Math.max(blink(t,.78,.25),blink(t,3.05,.24),blink(t,6.45,.26))*3);
       const wink=Math.round(3*active*blink(phase%4.15,.46,.41));
       if(old!==eyelid||oldWink!==wink){
         old=eyelid;oldWink=wink;revision++;
         for(let u of [68,76])for(let i=-1;i<=2;i++)for(let c=0;c<3;c++){
           const j=(8*128+u+i)*3+c;
           texture[j]=mix(orig.texture[j],(i<0||i>1)?orig.texture[j+384]:[126,70,55][c],(u===76?Math.max(wink,eyelid):eyelid)/3)
         }
       }
     }
   }else{
     const by=595,bx=118,bz=-150;
     const scale=(cx,cy,cz,s)=>([x,y,z])=>[cx+(x-cx)*s,cy+(y-cy)*s,cz+(z-cz)*s];
     attach('yHead',g.slice(0,276),scale(-171,398,-65,1));
     attach('yBody',g.slice(276,412));attach('yArm',g.slice(412,440));attach('yPaw',g.slice(440,460));attach('yTail',g.slice(460,528));
     attach('bHead',g.slice(528,804),scale(bx,by,bz,1));
     let yo=-1,bo=-1;
     function lids(y,b){
       if(yo!==y){revision++;for(let x of [8,19])eyes(texture,orig.texture,x,187,4,4,y/5);yo=y}
       if(bo!==b){revision++;for(let x of [16,40])eyes(texture,orig.texture,x,222,8,9,b/5);bo=b}
     }
     if(detail){
       // Only the two heads and painted eyelids move on the turntable.
       // Keep both bodies, tails and every paw on the original mesh.
       attach('bBody',g.slice(804));
       pose=(tilt=0,quick=0,dip=0,slow=0)=>{
         move('yHead',pivot([-171,383,-54],-12*tilt,5*tilt,24*tilt,-8*tilt));
         move('bHead',pivot([bx,by-32,bz+15],9*dip,-9*dip,6*dip,8*dip));
         lids(Math.round(5*quick),Math.round(5*slow))
       };
       return model()
     }
     // Fur wraps under the lifted paw where the sole used to face the floor.
     geo[458].uv=[[86,65],[92,65],[92,70]];geo[458].light=.94;
     geo[459].uv=[[86,65],[92,70],[86,70]];geo[459].light=.92;
     const end=1096;
     attach('bBody',g.slice(804,end));attach('bTail',g.slice(end));
     // Two small articulated pieces use the neck and muzzle coordinate systems.
     // The mouth opens down from the nose and follows the angle of the muzzle.
     const colorAt=(i)=>{
       const uv=[3.5+4*i,257.5];return [uv,uv,uv]
     };
     const inks=[[85,39,51],[58,35,44],[225,112,127],[255,147,147],[254,235,203],[171,76,88],[119,63,68]];
     inks.forEach((rgb,i)=>{for(let y=256;y<260;y++)for(let x=2+i*4;x<6+i*4;x++)texture.set(rgb,3*(x+y*128))});
     const parts=[];
     function polygon(type,verts,colors){
       const v=verts.map(p=>[0,0,0]),center=[0,0,0];
       const mean=[0,1,2].map(n=>verts.reduce((a,p)=>a+p[n],0)/verts.length);
       for(let i=0;i<v.length;i++){
         const j=(i+1)%v.length;
         geo.push({pos:[v[i],v[j],center],uv:colorAt(colors[i%colors.length]),light:1})
       }
       parts.push({type,from:[...verts,mean],to:[...v,center]})
     }
     polygon(0,[[-10,1,0],[10,1,0],[16,19,-13],[14,36,-18],[5,44,-19],[-9,43,-19],[-15,32,-17],[-15,15,-10]],[5,5,2,3,3,2,2,2]);
     polygon(1,[[-18,1,0],[18,1,0],[35,9,1],[39,23,4],[33,51,12],[19,72,19],[0,77,21],[-19,72,19],[-33,50,12],[-38,23,4],[-34,9,1]],[0,0,1,1,6,6,6,6,1,1,0]);
     polygon(1,[[-22,65,9],[-23,51,4],[-13,43,0],[0,44,-2],[13,42,0],[23,51,4],[21,65,9],[0,73,13]],[5,2,3,3,3,2,2,5]);
     for(const s of [-1,1])polygon(1,[[s*16,4,-4],[s*30,7,-4],[s*22,21,-4]],[4]);
     function muzzle(yMotion,bMotion,lick,gape){
       for(const {type,from,to} of parts){
         const size=type?gape:lick;
         for(let i=0;i<to.length;i++){
           const [x,y,z]=from[i];
           const p=type?bMotion([92+x*size,549+y*size,-263+z*size+x*.18*size]):
             yMotion([-139+x*size,366+y*size,-169+z*size-x*.12*size]);
           to[i][0]=p[0];to[i][1]=p[1];to[i][2]=p[2]
         }
       }
     }
     pose=(t,active=0,phase=0,tx=0,ty=0)=>{
       const a=t*Math.PI/4,natural=1-active;
       const rhythm=t%16;
       // On the first pass Yuzu washes a white mitten. Later Boh Boh yawns.
       const wash=natural*pulse(rhythm,.58,4.05,.57);
       const lick=wash*pulse(rhythm,1.06,3.54,.27)*(.5-.5*cos((rhythm-1.07)*Math.PI*2.6));
       const stretch=natural*pulse(rhythm,5.1,7.84,.66);
       const gape=stretch*pulse(rhythm,5.49,7.31,.65);
       const alert=pulse(rhythm,9.73,12.21,.57),perk=pulse(rhythm,12.49,14.78,.47);
       const yb=-6*sin(2*a-.12),bb=-5*sin(3*a+.35);
       const yLook=active*pulse(phase,-.04,10000,.23),bLook=active*pulse(phase,.13,10000,.29);
       const yMotion=pivot([-171,383,-54],mix(-17*alert+5*sin(2*a)-10*wash,18+16*tx,yLook),mix(4*sin(3*a)-4*alert-17*wash-8*lick,-7+ty*9,yLook),mix(-9*alert+4*sin(2*a)+8*wash,15,yLook),yb-22*yLook+19*wash+11*lick);
       const bMotion=pivot([bx,by-32,bz+15],mix(-13*perk+5*sin(2*a+.9)+9*stretch,-18+17*tx,bLook),mix(3*sin(3*a+.4)+4*perk+19*stretch+5*gape,-9+ty*10,bLook),mix(9*perk-3*sin(3*a)-8*stretch,-15,bLook),bb-20*bLook-29*stretch);
       move('yHead',yMotion);
       move('bHead',([x,y,z])=>{
         const jaw=clamp((y-551)/53)*clamp(1.5-Math.abs(x-92)/53)*clamp((-185-z)/38);
         return bMotion([x,y+29*jaw*gape,z-9*jaw*gape])
       });
       muzzle(yMotion,bMotion,lick,gape);
       move('yBody',([x,y,z])=>[x,y+clamp((733-y)/315)*yb,z]);
       // Bend the foreleg at the elbow, then bring the wrist to the tongue.
       const elbow=1.68*wash,cs=cos(elbow),sn=sin(elbow);
       move('yArm',([x,y,z])=>{
         const base=clamp((y-466)/152);
         const lift=clamp((y-618)/116);
         return [x-19*base*wash-21*lift*wash,
           y+yb*(1-base)-38*base*wash+lift*(116*(cs-1)-41*sn),
           z-38*base*wash-lift*(116*sn+41*(cs-1))]
       });
       move('yPaw',([x,y,z])=>{
         const wrist=wash*(1.03+.12*sin(a*8));
         const dy=y-726,dz=(z+99)*(1-.24*wash);
         return [x-40*wash,726-38*wash+116*(cs-1)-41*sn+dy*cos(wrist)+dz*sin(wrist),
           -99-38*wash-116*sn-41*(cs-1)+dz*cos(wrist)-dy*sin(wrist)]
       });
       move('bBody',([x,y,z])=>[x,y+clamp((743-y)/159)*bb,z-clamp((-z-155)/184)*60*stretch]);
       move('bTail',([x,y,z])=>{
         const d=clamp((666-y)/276),s=sin(3*a+d*1.4)+active*.78*sin(phase*8+d)*Math.exp(-phase*.75);
         return [x+24*d*s,y+d*12*cos(3*a+1.4*d),z+d*84*s]
       });
       move('yTail',([x,y,z])=>{
         const d=clamp((125-z)/143);
         return [x+d*d*32*sin(a*2.0),y-d*d*(19+19*cos(4*a+d)),z+d*19*sin(a*2)]
       });
       const y=Math.round(5*Math.max(blink(t%8,1.57,.29),blink(t%8,5.38,.58),wash*.86));
       const b=Math.round(5*Math.max(blink(t%8,.14,.46),blink(t%8,3.32,.64),blink(t%8,6.81,.29),stretch,bLook*blink(phase%4.9,.66,.63)));
       lids(y,b)
     }
   }
   pose(0);
   return model()
 }
 function get(id){if(!cache.has(id))cache.set(id,build(id));return cache.get(id)}
 let figure;
 return {get,figure(){
   if(!figure){
     const geo=jacket(),texture=Uint8Array.from(atob('__FIGURE_RGB__'),c=>c.charCodeAt(0));
     figure={geo,texture,yaw:0,pitch:1,draw:renderer(geo,texture)}
   }
   return figure
 }}
})();

const denimBody="__FIGURE_MESH__";
