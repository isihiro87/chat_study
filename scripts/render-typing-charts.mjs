// Run in marutto-study with the original inputs listed in docs/typing-atlas.md.
import fs from 'node:fs';
import sharp from 'sharp';
const dir='public/typing/atlas/';
const read=f=>fs.readFileSync('tmp/ex-'+f,'utf8');
const features=f=>JSON.parse(read(f)).features;
const save=(image,slug,i)=>image.webp({quality:92}).toFile(dir+slug+'-'+i+'.webp');
const provinceIds=[142,145,131,140,17,130,128,126,124,120,122,138,118,116,114,112,110,134,136,94,91,132,87,85,61,74,72,67,65,63,49,47,41,43,29,4];
const base=read('kmap');
if(base.match(/fill:#fcf5e3/g)?.length!==164)throw Error('Unexpected province map revision');
for(const [i,id] of provinceIds.entries()){
  let n=0;
  const map=base.replace(/fill:#fcf5e3/g,()=>++n===id?'fill:#f35933':'fill:#fffdf7');
  const buf=await sharp(Buffer.from(map),{density:144}).removeAlpha().png().toBuffer();
  const {data,info:{width:w,height:h}}=await sharp(buf).raw().toBuffer({resolveWithObject:true});
  let x0=w,x1=0,y0=h,y1=0;
  for(let j=0;j<data.length;j+=3)if(data[j]>220&&data[j+1]<120&&data[j+2]<95){
    const x=j/3%w,y=Math.floor(j/3/w);
    x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
  }
  if(x1<=x0)throw Error('No province '+id);
  const side=Math.max(500,Math.ceil(Math.max(x1-x0,y1-y0)*1.5));
  const left=Math.min(w-side,Math.max(0,Math.round((x0+x1-side)/2)));
  const top=Math.min(h-side,Math.max(0,Math.round((y0+y1-side)/2)));
  await save(sharp(buf).extract({left,top,width:side,height:side}).resize(600),'province-kanji',i);
}
const ids='Ari Tau Gem Cnc Leo Vir Lib Sco Sgr Cap Aqr Psc Ori Cyg Lyr Aql UMa UMi Cas And Peg CMa CMi Cru Del Dra Crv Lep Hya Gru Pav Phe Vul Lac Tuc Cam'.split(' ');
const lines=features('starline'), stars=features('stars');
const rad=Math.PI/180;
const vector=([a,d])=>[Math.cos(d*rad)*Math.cos(a*rad),Math.cos(d*rad)*Math.sin(a*rad),Math.sin(d*rad)];
for (const [i,id] of ids.entries()){
  const paths=lines.find(x=>x.id===id).geometry.coordinates;
  const vs=paths.flat().map(vector);
  const [x,y,z]=vs.reduce((v,u)=>v.map((c,k)=>c+u[k]),[0,0,0]);
  const a=Math.atan2(y,x),d=Math.atan2(z,Math.hypot(x,y));
  // Stereographic projection, north up and east on the left.
  function project(coord){
    const [x,y,z]=vector(coord),q=x*Math.cos(a)+y*Math.sin(a);
    const den=1+q*Math.cos(d)+z*Math.sin(d);
    return [(x*Math.sin(a)-y*Math.cos(a))/den,(q*Math.sin(d)-z*Math.cos(d))/den];
  }
  const pts=paths.flat().map(project);
  const bounds=[0,1].map(k=>{let v=pts.map(p=>p[k]);return [Math.min(...v),Math.max(...v)]});
  const scale=470/Math.max(...bounds.map(([l,h])=>h-l));
  const pixel=c=>project(c).map((v,k)=>300+scale*(v-(bounds[k][0]+bounds[k][1])/2));
  let svg='<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><defs><radialGradient id="sky"><stop stop-color="#193857"/><stop offset="1" stop-color="#08132c"/></radialGradient><radialGradient id="glow"><stop stop-color="white"/><stop offset="1" stop-color="#75d7ff" stop-opacity="0"/></radialGradient></defs><rect width="600" height="600" fill="url(#sky)"/>';
  const circle=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
  const field=stars.map(s=>[...pixel(s.geometry.coordinates),s.properties.mag]).filter(([x,y])=>x>=0&&x<=600&&y>=0&&y<=600);
  for(const [x,y,m] of field)svg+=circle(x,y,Math.max(.65,2.2-.3*m),'#8ca4c0');
  for(const p of paths)svg+='<polyline points="'+p.map(c=>pixel(c).join(',')).join(' ')+'" stroke="#7ccbf5" stroke-width="3" stroke-linejoin="round" fill="none"/>';
  for (const c of paths.flat()){
    const [x,y]=pixel(c),m=field.find(([u,v])=>Math.hypot(x-u,y-v)<1)?.[2]??5;
    const r=Math.max(4,10-m*1.15);
    svg+=circle(x,y,r*3,'url(#glow)')+circle(x,y,r,'white');
  }
  await save(sharp(Buffer.from(svg+'</svg>')),'constellations',i);
}
fs.writeFileSync(dir+'stars-license.txt','D3-Celestial (https://github.com/ofrohn/d3-celestial)\nXHIP (Anderson & Francis, 2012), IAU constellation lines adapted by Olaf Frohn.\n'+read('stlic'));
