import {Mesh} from './engine.js';import {sites,rooms,docks,deliveryRoutes} from './data.js';
const C={wall:'#e8e5d9',trim:'#9e3032',steel:'#a9b7b9',dark:'#42515a',wood:'#a77f52',glass:'#6f9fae',floor:'#dbddd4'};
export function build(engine){let m=new Mesh(),roofs=[],colliders=[],labels=[],flow=new Mesh(),selection=new Mesh();const b=(...a)=>m.box(...a),c=(...a)=>m.cyl(...a);const rect=(x,z,w,d,y=.03,col='#b8beb7')=>b(x,y,z,w,.05,d,col);const solid=(x,z,w,d,y=1.55,h=3.1,col=C.wall)=>{b(x,y,z,w,h,d,col);colliders.push({x,z,w,d})};let seed=42;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
// Landscape, asphalt, paths and markings.
// Tile the terrain so Canvas near-plane clipping cannot hide the entire ground.
for(let xx=-75;xx<75;xx+=5)for(let zz=-47.5;zz<57.5;zz+=5)rect(xx+2.5,zz+2.5,5,5,-.12,'#77946b');rect(0,7,86,8,.01,'#515c61');rect(1,20,7,37,.015,'#515c61');rect(0,-24,86,5,.01,'#646e70');rect(-22,-8,34,24,.045,'#b9b9a8');rect(17,-8,24,24,.045,'#b9b9a8');rect(22,22,18,17,.045,'#b9b9a8');rect(-22,2.8,30,1.6,.10,'#d3c7b1');rect(17,2.8,20,1.6,.10,'#d3c7b1');for(let x=-40;x<=40;x+=4)rect(x,7,1.8,.12,.055,'#e8d8a5');for(let z=14;z<38;z+=4)rect(1,z,.12,1.8,.055,'#e8d8a5');for(let x=-38;x<30;x+=4){rect(x,11.5,2,.10,.07,'#e4e4dc');rect(x-1,13,.10,3,.07,'#e4e4dc')}for(let x=-4;x<5;x+=.7)rect(x,10,.35,2,.07,'#e9e4d5');
// Rice plots and trees.
for(let i=0;i<3;i++){let x=-25+i*9;rect(x,25,8,18,.0,'#85975e');for(let j=0;j<10;j++){rect(x,17+j*1.6,7.5,.26,.04,'#5d824a');for(let k=0;k<8;k++)c(x-3.3+k*.9,.22,17+j*1.6,.13,.36,'#a4c56b',5,.03)}}
function tree(x,z,s=1){c(x,1.3*s,z,.19*s,2.6*s,'#785a41',8);for(let j=0;j<3;j++)c(x+(j-1)*.65*s,2.7*s+j*.35*s,z+(j%2)*.5*s,1.35*s,1.8*s,['#547b53','#71945b','#658c5b'][j],9,.15*s);rect(x,z,1.5*s,1.5*s,.025,'#71825a')}
for(let x=-43;x<=43;x+=7){tree(x,-28,.9+rand()*.3);if(x<-34||x>31)tree(x,17,1.1)}for(let z=-20;z<=32;z+=8){tree(-44,z,.9);tree(38,z,.9)}
function lamp(x,z){c(x,1.8,z,.065,3.6,'#59686c',8);b(x+.28,3.5,z,.65,.12,.23,'#65767c');b(x+.50,3.42,z,.22,.08,.22,'#fff2b6')}for(let x=-37;x<40;x+=12)lamp(x,12);for(let x=-35;x<40;x+=12)lamp(x,-21);
// Building shell with portals, window frames and actual openings.
const bounds={kop:[-37,-7,-18,2],sppg:[7,27,-18,2],school:[16,28,16,28]};
function wall(x1,z1,x2,z2,external=false,open=true){let hor=z1===z2,len=hor?x2-x1:z2-z1,mid=(hor?x1+x2:z1+z2)/2,base=hor?z1:x1;const piece=(a,l,y,h,col,coll=false)=>{if(l<.01)return;let x=hor?a:base,z=hor?base:a,w=hor?l:.16,d=hor?.16:l;if(coll)solid(x,z,w,d,y,h,col);else b(x,y,z,w,h,d,col)};let gap=open?Math.min(1.5,len*.35):0;if(!open){piece(mid,len,1.55,3.1,C.wall,true);return}let side=(len-gap)/2;piece(mid-gap/2-side/2,side,1.55,3.1,C.wall,true);piece(mid+gap/2+side/2,side,1.55,3.1,C.wall,true);piece(mid,gap,2.75,.7,C.wall);piece(mid-gap/2,.09,1.2,2.4,C.dark);piece(mid+gap/2,.09,1.2,2.4,C.dark);piece(mid,gap,2.42,.09,C.dark);if(external){piece(mid,len,3.12,.18,C.trim);for(let s of [-1,1])if(side>1.2){let p=mid+s*(gap/2+side/2);piece(p,Math.min(1.5,side*.65),1.65,1.04,C.glass);piece(p,.045,1.65,1.05,C.dark);}}}
let edges=new Map();for(const r of rooms){rect(r.x,r.z,r.w-.08,r.d-.08,.105,r.c);const x0=r.x-r.w/2,x1=r.x+r.w/2,z0=r.z-r.d/2,z1=r.z+r.d/2;for(const e of [[x0,z0,x1,z0],[x0,z1,x1,z1],[x0,z0,x0,z1],[x1,z0,x1,z1]]){let key=e.join(',');edges.set(key,{e,site:r.site})}}
// Partition walls follow the room grid; open sub-zones of one room share a continuous floor.
function facade(x1,z1,x2,z2,site,external,open,window=false,wide=false){
 const hor=z1===z2,len=hor?x2-x1:z2-z1,mid=(hor?x1+x2:z1+z2)/2,base=hor?z1:x1;
 const H=external?(site==='kop'?4.8:3.2):3.0;
 const finish=site==='kop'?'#eeece5':'#e1edf0',accent=site==='kop'?'#a12b31':'#43a9d3';
 const piece=(a,l,y,h,col,depth=.16,coll=false)=>{if(l<.015||h<.015)return;let x=hor?a:base,z=hor?base:a,w=hor?l:depth,d=hor?depth:l;if(coll)solid(x,z,w,d,y,h,col);else b(x,y,z,w,h,d,col)};
 if(window&&len>1.4){let gw=Math.min(len-.38,wide?len*.83:1.35),side=(len-gw)/2;for(let sign of [-1,1])piece(mid+sign*(gw/2+side/2),side,H/2,H,finish,.19,true);piece(mid,gw,.44,.88,finish,.19,true);piece(mid,gw,(2.5+H)/2,H-2.5,finish,.19);piece(mid,gw,1.68,1.62,'#799aa7',.10,true);piece(mid,gw,2.49,.09,'#e3e5e1',.23);piece(mid,gw,.88,.09,'#e3e5e1',.23);for(let k=-1;k<=1;k++)piece(mid+k*gw/2,.065,1.68,1.62,'#e3e5e1',.20);
 }else if(open&&len>1.1){let gap=Math.min(wide?3.5:1.15,len-.32),side=(len-gap)/2,dh=wide&&site==='kop'?3.3:2.25;for(let sign of [-1,1]){piece(mid+sign*(gap/2+side/2),side,H/2,H,finish,.19,true);piece(mid+sign*gap/2,.075,dh/2,dh,'#66777c',.20)}piece(mid,gap,(H+dh)/2,H-dh,finish,.19);piece(mid,gap,dh,.08,'#66777c',.20);
 }else piece(mid,len,H/2,H,finish,.19,true);
 if(external){if(!open)piece(mid,len,.35,.54,accent,.205);if(site==='kop')piece(mid,len,4.12,.48,'#4e5a5e',.21);else piece(mid,len,3.11,.14,'#83bdcf',.22)}
}
function hip(mesh,x,z,w,d,y,h,ridge,clr){let A=[x-w/2,y,z-d/2],B=[x+w/2,y,z-d/2],C=[x+w/2,y,z+d/2],D=[x-w/2,y,z+d/2],E=[x-ridge/2,y+h,z],F=[x+ridge/2,y+h,z];mesh.quad(A,E,F,B,clr);mesh.quad(D,C,F,E,clr);mesh.tri(A,D,E,clr);mesh.tri(B,F,C,clr);mesh.box(x,y+h,z,ridge+.1,.12,.18,clr);}
for(const site of ['kop','sppg']){
 let rr=rooms.filter(r=>r.site===site),[x0,x1,z0,z1]=bounds[site];
 for(let hor of [true,false]){let lines=[...new Set(rr.flatMap(r=>hor?[r.z-r.d/2,r.z+r.d/2]:[r.x-r.w/2,r.x+r.w/2]).map(n=>+n.toFixed(5)))];
 for(let line of lines){let spans=rr.filter(r=>Math.abs(Math.abs((hor?r.z:r.x)-line)-(hor?r.d:r.w)/2)<.0001).map(r=>({r,a:hor?r.x-r.w/2:r.z-r.d/2,b:hor?r.x+r.w/2:r.z+r.d/2}));let cuts=[...new Set(spans.flatMap(s=>[s.a,s.b]).map(n=>+n.toFixed(5)))].sort((a,b)=>a-b);
 for(let i=0;i<cuts.length-1;i++){let a=cuts[i],e=cuts[i+1],adj=spans.filter(s=>s.a<=a+.0001&&s.b>=e-.0001).map(s=>s.r);if(!adj.length||adj.length===2&&adj[0].group===adj[1].group)continue;let ext=adj.length===1;let front=hor&&Math.abs(line-z1)<.01,ids=adj.map(r=>r.id);let open=false,win=false,wide=false;
 if(ext){if(site==='kop'){open=front&&ids.some(id=>['gerai','klinik','apotek','logistik'].includes(id));wide=ids.includes('logistik');win=front&&!open||!hor&&ids.includes('klinik');}else{open=front&&ids.some(id=>['lobby','loading','dispatch'].includes(id))||ids.includes('gas')&&!hor;wide=ids.includes('loading')||ids.includes('dispatch');win=!open&&adj[0].kind!=='toilet'&&adj[0].kind!=='gas';}}
 else{let pair=(a,b)=>ids.includes(a)&&ids.includes(b);if(site==='kop')open=!ids.includes('lpg')&&!ids.includes('pupuk');else{open=ids.some(id=>id.startsWith('toilet'))&&ids.some(id=>['staff1a','staff1','staff2','staff2a','headA','head','adminA','admin','janitor'].includes(id))||['loading','prep','prepA','prepB','result','portion','packingA','lobby','lockerA'].some(id=>ids.includes(id))||pair('wash','receive')||pair('cook','prep')||pair('cook','result');if(ids.includes('gas'))open=false;if(ids.includes('dirty')&&ids.includes('portion'))open=false;if(pair('storage','prep')||pair('wet','prep')||pair('milk','prepB')||pair('tools','prep')||pair('tools','prepA')||pair('janitor','prepA')||pair('dirty','loading')||pair('tray','loading')||pair('women','dirty')||pair('men','lockerA')||pair('nutrition','lobby')||pair('admin','lobby'))open=true;}}
 if(site==='kop'&&front&&ids.includes('gerai')){let n=5;for(let k=0;k<n;k++)facade(a+(e-a)*k/n,line,a+(e-a)*(k+1)/n,line,site,true,k===0||k===4,k!==0&&k!==4,true);continue;}
 if(site==='sppg'&&ext&&ids.includes('gas')){ // roof height stays low for the utility annex
   if(hor)wall(a,line,e,line,false,open);else wall(line,a,line,e,false,open);
 }else if(hor)facade(a,line,e,line,site,ext,open,win,wide);else facade(line,a,line,e,site,ext,open,win,wide);
 }} }
 let x=(x0+x1)/2,z=(z0+z1)/2,w=x1-x0,d=z1-z0,roof=new Mesh();let y=site==='kop'?4.85:3.3,clr=site==='kop'?'#ba3d32':'#8fa6ad';
 roof.box(x,y-.06,z,w+1.2,.14,d+1.2,site==='kop'?'#e4e5df':'#b9c6ca');hip(roof,x,z,w+1.2,d+1.2,y,site==='kop'?2.0:3.3,site==='kop'?22:7,clr);
 // Raised ridge / ribbed metal roof and smaller entry roofs, per elevation references.
 for(let xx=x0+1;xx<x1;xx+=.55){let ridge=site==='kop'?22:7,dist=Math.abs(xx-x),h=(site==='kop'?2:3.3)*Math.max(0,Math.min(1,(w/2+.6-dist)/(w/2+.6-ridge/2)));if(h<.03)continue;for(let sign of [-1,1]){let dz=(d/2+.6)*h/(site==='kop'?2:3.3);let a=[xx,y,z+sign*(d/2+.6)],e=[xx,y+h,z+sign*(d/2+.6-dz)]; // ribs on roof plane
 let rib=.035;let pts=[[a[0]-rib,a[1]+.022,a[2]],[e[0]-rib,e[1]+.022,e[2]],[e[0]+rib,e[1]+.022,e[2]],[a[0]+rib,a[1]+.022,a[2]]];if(sign>0)pts.reverse();roof.quad(...pts,site==='kop'?'#d25a47':'#b2c6cd');}}
 if(site==='kop'){roof.box(x-2.5,2.88,z1+.75,w-5,.14,1.65,'#ae3030');for(let xx=x0+.4;xx<x1-5;xx+=3.1)b(xx,1.45,z1+.8,.31,2.9,.31,'#ac3035');b(x1-2.5,3.86,z1+.11,4.6,.35,.20,'#a22e31');for(let xx=x0+.5;xx<x1-4.5;xx+=1.05)b(xx,4.12,z1+.14,.065,.49,.06,'#c4c8c5');}
 else{for(let xx of [x0+8.5,x0+15]){hip(roof,xx,z1+.72,3.35,2.4,2.85,.85,1.1,'#9eb1b7');for(let dx of [-1.45,1.45])b(xx+dx,1.42,z1+1.52,.19,2.85,.19,'#e0e8e8');rect(xx,z1+1,3.35,2.0,.11,'#d4d6d2')}roof.box(x1+.75,3.17,z0+5.25,1.8,.16,3.8,'#8fa6ad');b(x1+2.25,1.9,z0+12,.16,3.8,.16,'#9da9ac');for(let dx of [-.42,.42])for(let dz of [-.42,.42])b(x1+2.25+dx,1.65,z0+12+dz,.08,3.3,.08,'#aa4b44');c(x1+2.25,3.85,z0+12,.58,.85,'#d9dfdc',16);}
 let ro=engine.add(roof);ro.roof=true;roofs.push(ro);labels.push({p:[x,site==='kop'?7.3:7.0,z],text:site==='kop'?'KOPERASI DESA MERAH PUTIH':'SPPG • BGN 2025',site,main:true});
}
// Split overlapping edges into minimal segments; only one shared wall per edge.
for(const site of ['school']){let rr=rooms.filter(r=>r.site===site),[x0,x1,z0,z1]=bounds[site];for(const hor of [true,false]){let coord=[...new Set(rr.flatMap(r=>hor?[r.z-r.d/2,r.z+r.d/2]:[r.x-r.w/2,r.x+r.w/2]))];for(const line of coord){let spans=rr.filter(r=>hor?Math.abs(Math.abs(r.z-line)-r.d/2)<.001:Math.abs(Math.abs(r.x-line)-r.w/2)<.001).map(r=>hor?[r.x-r.w/2,r.x+r.w/2]:[r.z-r.d/2,r.z+r.d/2]);let cuts=[...new Set(spans.flat())].sort((a,b)=>a-b);for(let i=0;i<cuts.length-1;i++){let a=cuts[i],e=cuts[i+1];if(!spans.some(s=>s[0]<=a&&s[1]>=e))continue;let ext=hor?(line===z0||line===z1):(line===x0||line===x1);let open=!ext||(hor&&(line===z1||line===z0))||(!hor&&site==='sppg'); // SPPG dirty-wash room isolated from clean dispatch by closed partition.
if(site==='sppg'&&!hor&&line===13&&a===-4)open=false;
if(site==='sppg'&&hor&&line===-4&&a===7)open=false;
if(hor)wall(a,line,e,line,ext,open);else wall(line,a,line,e,ext,open)}}}
let {center}=sites[site],x=center[0],z=center[2],w=x1-x0,d=z1-z0,roof=new Mesh();roof.box(x,3.22,z,w+.8,.18,d+.8,site==='kop'?'#b34542':'#5b6a6a');roof.roof(x,z,w+.9,d+.9,3.32,site==='kop'?2.9:2.2,site==='kop'?'#a44946':site==='sppg'?'#697d7f':'#ae624a');for(let j=-d/2;j<d/2;j+=1.25)roof.box(x,3.33,z+j,w+.8,.08,.045,'#625b57');let roofObj=engine.add(roof);roofObj.roof=true;roofs.push(roofObj);b(x,3.17,z1+.6,w+.2,.25,1.3,site==='kop'?'#b23e3f':'#e4e5dc');for(let xx=x0+.3;xx<x1;xx+=Math.max(4,w/4))b(xx,1.55,z1+.65,.2,3.1,.2,'#deddd4');b(x,2.9,z1+.13,Math.min(w-1,13),.36,.10,site==='kop'?'#b13437':site==='sppg'?'#316b67':'#b48543');labels.push({p:[x,6.5,z],text:site==='kop'?'KOPERASI DESA MERAH PUTIH':site==='sppg'?'SPPG • DAPUR MBG':'SEKOLAH',site,main:true});}
// Furniture kit, stainless equipment, shelves, crates, office desks.
function table(x,z,w=1.7,d=.75,col=C.steel){b(x,.91,z,w,.09,d,col);for(let dx of [-1,1])for(let dz of [-1,1])b(x+dx*(w/2-.10),.46,z+dz*(d/2-.10),.07,.87,.07,C.dark);b(x,.25,z,w-.12,.06,d-.12,C.steel)}
function crate(x,y,z,w=.55,col='#b08a59'){b(x,y,z,w,.34,.43,col);b(x,y+.03,z+.22,w*.5,.045,.016,'#695d4a')}
function shelf(x,z,w=2,d=.65,typ='boxes'){for(let dx of [-1,1])for(let dz of [-1,1])b(x+dx*w/2,1.05,z+dz*d/2,.07,2.1,.07,C.dark);for(let k=0;k<4;k++){let y=.24+k*.55;b(x,y,z,w,.07,d,C.steel);for(let j=0;j<Math.floor(w/.42);j++){let xx=x-w/2+.22+j*.42;if(typ==='products'){let colors=['#d5a553','#b95f50','#e5d7a0','#8fae81','#a6c1cb'];b(xx,y+.18,z,.28,.29,.29,colors[(j+k)%5]);b(xx,y+.18,z+d/2-.16,.2,.10,.015,'#e8e6d9')}else crate(xx,y+.21,z,.34,typ==='fert'?'#d1cda3':'#b99366')}}}
function longRackX(x,z,w=5.6,d=.78,typ='boxes'){shelf(x,z,w,d,typ)}
function longRackZ(x,z,w=.82,d=4.2,typ='products'){
  for(let dx of [-1,1])for(let dz of [-1,1])b(x+dx*w/2,1.05,z+dz*d/2,.07,2.1,.07,C.dark);
  for(let k=0;k<4;k++){
    let y=.24+k*.55;b(x,y,z,w,.07,d,C.steel);
    for(let j=0;j<Math.max(1,Math.floor(d/.58));j++){
      let zz=z-d/2+.34+j*.58;
      if(typ==='products'){
        let colors=['#d5a553','#b95f50','#e5d7a0','#8fae81','#a6c1cb'];
        b(x,y+.18,zz,.30,.29,.28,colors[(j+k)%5]);
        b(x+w/2-.12,y+.18,zz,.015,.10,.18,'#e8e6d9');
      }else crate(x,y+.21,zz,.34,typ==='fert'?'#d1cda3':'#b99366');
    }
  }
}
function populateKopdesStore(r){
  let {x,z,w,d}=r,left=x-w/2+.95,right=x+w/2-.95,back=z-d/2+.95,front=z+d/2-1.0;
  let aisleX=[left+1.7,x,right-1.7],rackDepth=Math.max(3.9,d-1.45);
  for(let px of aisleX)longRackZ(px,z-.1,.82,Math.min(4.35,rackDepth),'products');
  table(right-.6,front,2.0,.76,C.wood);b(right-.6,1.13,front,.42,.35,.24,C.dark);
  table(left+.35,front,1.2,.56,C.wood);
}
function populateKopdesWarehouse(r){
  let {x,z,w,d}=r,left=x-w/2+.95,right=x+w/2-.95,back=z-d/2+.95,front=z+d/2-.95;
  let span=Math.max(3.8,w-3.2),rows=[back+1.15,z,z+Math.min(2.65,d/2-1.3)];
  for(let zz of rows)longRackX(x,zz,Math.min(8.8,span),.92,'boxes');
  // side pallets for additional bulk storage
  for(let zz=back+.75;zz<front-.4;zz+=1.15){crate(left+.15,.22,zz,.55);crate(right-.15,.22,zz,.55)}
}
function sink(x,z,w=1.8){table(x,z,w,.8);b(x,.968,z,w*.66,.035,.55,'#657f88');b(x,.99,z,w*.56,.04,.46,'#3e5b65');c(x,1.14,z-.3,.035,.33,C.steel,8);b(x,1.29,z-.19,.06,.06,.25,C.steel)}
function fridge(x,z){b(x,1.10,z,.9,2.05,.85,'#b2c3cb');b(x,1.1,z+.43,.83,1.97,.035,'#dce5e7');b(x+.32,1.17,z+.47,.045,.45,.07,C.dark);b(x,1.77,z+.46,.30,.14,.04,'#426b72')}
function siteColor(site){return site==='kop'?'#679951':'#9ca8ab'}
function chair(x,z){b(x,.46,z,.42,.10,.43,'#7f9298');b(x,.80,z-.18,.43,.55,.09,'#7f9298');for(let dx of [-1,1])for(let dz of [-1,1])b(x+dx*.16,.24,z+dz*.16,.055,.48,.055,C.dark)}
function desk(x,z){table(x,z,1.55,.76,C.wood);b(x,1.22,z-.2,.55,.36,.08,C.dark);b(x,1.22,z-.15,.49,.30,.025,'#8db4bf');b(x,1.0,z-.05,.38,.04,.22,C.dark);chair(x,z+.65)}
function stove(x,z){b(x,.52,z,1.65,1,.86,'#87999e');b(x,1.03,z,1.70,.09,.91,'#394a50');for(let dx of [-.42,.42]){c(x+dx,1.1,z,.23,.06,'#1e2d32');c(x+dx,1.32,z,.23,.38,'#b8c7c9');c(x+dx,1.53,z,.25,.05,'#dbe3e2');c(x+dx,1.58,z,.06,.07,C.dark)}b(x,2.52,z,1.9,.32,1.05,'#9eafb1');b(x,2.85,z,.43,.55,.43,'#9eafb1')}
for(let r of rooms){
  let {x,z,w,d,kind}=r;
  if(kind!=='none')labels.push({p:[x,.3,z],text:r.name,site:r.site,room:r.id});
  let left=x-w/2+.85,right=x+w/2-.85,back=z-d/2+.85,front=z+d/2-.9;
  switch(kind){
    case 'store':
      if(r.id==='gerai') populateKopdesStore(r);
      else {
        for(let xx=left+.8;xx<right-.6;xx+=2.2){shelf(xx,back,1.65,.75,'products');if(d>7)shelf(xx,z-.35,1.65,.75,'products')}
        table(right-1,front,1.8,.75,C.wood);b(right-1,1.13,front,.42,.35,.24,C.dark);
      }
      break;
    case 'pharmacy':
      for(let xx=left+.8;xx<right-.6;xx+=2.2){shelf(xx,back,1.65,.75,'products');if(d>7)shelf(xx,z-.35,1.65,.75,'products')}
      table(right-1,front,1.8,.75,C.wood);b(right-1,1.13,front,.42,.35,.24,C.dark);
      break;
    case 'warehouse':
      if(r.id==='gudang') populateKopdesWarehouse(r);
      else {
        for(let zz=back;zz<front-1;zz+=(r.id==='gudang'?3.4:2.25))for(let xx=left+.6;xx<right-.4;xx+=(r.id==='gudang'?4:2.35))shelf(xx,zz,1.65,.82,'boxes');
        if(r.id==='storage')fridge(right,front);
      }
      break;
    case 'fertilizer':
      for(let zz=back;zz<front-1;zz+=2.25)for(let xx=left+.6;xx<right-.4;xx+=2.35)shelf(xx,zz,1.65,.82,'fert');
      break;
    case 'cold':for(let xx=left;xx<=right;xx+=1.25)fridge(xx,back);for(let zz=z-2;zz<front-1;zz+=2)shelf(x,zz,2.5,.8);break;
    case 'clinic':desk(x,back+1);b(x,.62,z+1,.85,.20,1.95,'#7395ac');b(x,.30,z+1,.65,.45,1.65,C.steel);b(x,.76,z+.3,.55,.13,.37,'#eeeae0');break;
    case 'bed':b(x-.4,.42,z,.95,.28,1.9,'#9e8064');b(x-.4,.64,z,.95,.19,1.85,'#eee9dd');b(x-.4,.79,z-.58,.76,.14,.40,'#f5f3ed');b(right,1.0,back,.55,1.9,.55,'#afaaa0');break;
    case 'toilet':b(x-.3,.39,z,.46,.37,.60,'#f1f0e9');c(x-.3,.49,z+.13,.26,.19,'#eceee9',12);b(x-.3,.76,z-.26,.42,.45,.18,'#e1e7e6');b(x+.48,.82,z-.30,.50,.14,.38,'#e9ece8');break;
    case 'locker':for(let zz=z-d/2+.4;zz<z+d/2-.2;zz+=.48){b(x-w/2+.26,1.02,zz,.42,1.95,.44,'#adb9bb');b(x-w/2+.49,1.1,zz,.035,.12,.07,'#4d666e')}break;
    case 'gas':for(let xx=x-w/2+.4;xx<x+w/2-.2;xx+=.6)for(let zz=z-d/2+.5;zz<z+d/2-.2;zz+=.8){c(xx,.35,zz,.24,.62,siteColor(r.site),12);c(xx,.71,zz,.12,.10,siteColor(r.site),10)}break;
    case 'janitor':shelf(x,z,Math.min(w-.35,2),.5);break;
    case 'lobby':for(let xx=x-w/2+.6;xx<x+w/2-.3;xx+=.65)chair(xx,back);table(x,z+.6,1.35,.6,C.wood);break;
    case 'office':if(w<4||d<3.5){desk(x,z-.4);break}desk(left+.7,back+.4);desk(right-.7,back+.4);table(x,z+1,2.5,1.1,C.wood);chair(x-.8,z+2);chair(x+.8,z+2);chair(x-.8,z);chair(x+.8,z);break;
    case 'loading':case 'receive':case 'dispatch':for(let xx=left+.2;xx<right;xx+=1.1){b(xx,.19,back,.9,.16,.9,C.wood);for(let k=0;k<3;k++)crate(xx,.45+k*.35,back,.75,kind==='dispatch'?'#819da3':'#b89163')}table(x,front,1.7,.75);b(x,1.05,front,.42,.15,.42,C.dark);break;
    case 'wash':case 'dirty':sink(x,back,Math.min(3.4,w-1));sink(x,z,Math.min(3.4,w-1));shelf(x,front,Math.min(2.6,w-1),.6);break;
    case 'prep':case 'portion':for(let zz=back+.25;zz<front-.2;zz+=1.75){table(x-1.3,zz,2.05,.78);table(x+1.3,zz,2.05,.78);for(let dx of [-1.6,-1,1,1.6])b(x+dx,1.00,zz,.39,.09,.3,kind==='prep'?'#a1b972':'#d6e0e1')}break;
    case 'cook':for(let xx=left+.3;xx<right-.4;xx+=2.1)stove(xx,back);for(let zz=z-1;zz<front;zz+=2.3){table(x,zz,2.8,1.0);c(left,1.0,zz,.43,.72,'#b5c6c9',14);b(right,.9,zz,.85,1.6,.75,'#a9b7b9')}table(x,z,2.8,1.0);for(let dx of [-.7,.7])c(x+dx,1.18,z,.24,.43,'#bac8ca');break;
    case 'class':for(let zz=back+1.7;zz<front-1;zz+=1.55)for(let xx=x-1.4;xx<x+1.7;xx+=1.4){table(xx,zz,.9,.55,C.wood);chair(xx,zz+.55)}b(x,1.9,back-.65,3.5,.95,.1,'#41655c');break;
  }
}
// Village utility shed, loading canopies, parking blocks, landscaping.
// Retire obsolete rear loading shelters; loading bays are now on the front apron.
for(const id of ['logistik','loading','dispatch','class2']){const [x,z]=docks[id];rect(x,z,2.65,4.9,.078,'#67747a');for(const dx of [-1.35,1.35])rect(x+dx,z,.09,4.9,.11,'#eee6c9');rect(x,z+(id==='class2'?2.45:-2.45),2.7,.12,.11,'#eee6c9');}
for(let x of [-34,-25,-16,12,30]){rect(x,14,4,2,.06,'#81918b');for(let j=0;j<3;j++)c(x-1.3+j*1.3,.42,14,.44,.70,'#6d9863',8,.22)}
engine.add(m);
function truckMesh(col){let t=new Mesh();t.box(0,.78,0,1.9,.30,4.5,'#37474b');t.box(0,1.65,.9,1.8,1.48,2.7,col);t.box(0,1.44,-1.35,1.8,1.1,1.55,'#e6e7df');t.box(0,1.74,-2.13,1.56,.54,.06,'#7396a5');t.box(0,.9,-2.15,1.7,.16,.1,'#515e64');for(let dx of [-.71,.71])t.box(dx,.99,-2.22,.24,.16,.06,'#f2e5ad');for(let dx of [-.93,.93])for(let dz of [-1.4,1.45]){t.box(dx,.46,dz,.25,.78,.78,'#273438');t.box(dx*1.13,.46,dz,.04,.35,.35,'#a7b3b5')}return t}
let trucks=[engine.add(truckMesh('#a93e40')),engine.add(truckMesh('#4d8e82'))];const paths=deliveryRoutes;
function arrow(x,z,dx,dz,col){let a=Math.atan2(dx,dz),l=1.45;flow.box(x,.18,z,.20,.08,l,col,a);flow.box(x+dx*.6-dz*.28,.18,z+dz*.6+dx*.28,.16,.08,.75,col,a+.72);flow.box(x+dx*.6+dz*.28,.18,z+dz*.6-dx*.28,.16,.08,.75,col,a-.72)}
for(let x=docks.logistik[0]+2;x<docks.loading[0];x+=3)arrow(x,8.9,1,0,'#f0bd65');for(const id of ['logistik','loading'])arrow(docks[id][0],4.8,0,-1,'#f0bd65');arrow(docks.dispatch[0],7.9,0,1,'#7ee3c0');arrow(docks.class2[0],11.7,0,1,'#7ee3c0');let flowObj=engine.add(flow);flowObj.visible=false;
// Four small corner markers show currently inspected room.
for(let x of [-1,1])for(let z of [-1,1]){selection.box(x*.5,.16,z*.5,.26,.05,.07,'#fff3b0');selection.box(x*.5,.16,z*.5,.07,.05,.26,'#fff3b0')}let marker=engine.add(selection);marker.visible=false;
return {roofs,colliders,labels,flowObj,trucks,paths,marker};}
