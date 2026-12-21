'use strict';
// Mesh coordinates, material UVs, painted lighting and sparse RGB textures.
// Boris card fronts use the three supplied loading screen designs, back to front:
// seraphine, ahri, rammus. Source: https://ddragon.leagueoflegends.com/cdn/img/champion/loading/{Champion}_0.jpg
const accessories=(()=>{
 const bits=__OBJECTS__;
 const cache=new Map();
 function decode(s){
   const raw=atob(s),buf=new Uint8Array(raw.length);
   for(let j=0;j<raw.length;j++)buf[j]=raw.charCodeAt(j);
   return buf
 }
 function get(key){
   if(cache.has(key))return cache.get(key);
   const [yaw,pitch,w,h,groups,bytes,len,ink]=bits[key];
   const a=new Int16Array(decode(bytes).buffer),paint=decode(ink),texture=new Uint8Array(len);
   for(let i=0,j=0;i<paint.length;){
     j+=3*(paint[i++]|(paint[i++]<<8));
     const n=3*paint[i++];
     texture.set(paint.subarray(i,i+n),j);i+=n;j+=n
   }
   let i=2;
   const xyz=Array.from({length:a[0]},()=>[a[i++]/32,a[i++]/32,a[i++]/32]);
   const uv=Array.from({length:a[1]},()=>[a[i++]/32,a[i++]/32]),geo=[];
   while(i<a.length)geo.push({pos:[xyz[a[i++]],xyz[a[i++]],xyz[a[i++]]],uv:[uv[a[i++]],uv[a[i++]],uv[a[i++]]],light:a[i++]/256});
   const model={geo,yaw,pitch,w,h,texture,groups,draw:renderer(geo,texture)};
   cache.set(key,model);return model
 }
 return {get,has:key=>Object.hasOwn(bits,key)}

})();
