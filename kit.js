/* Bộ dựng nhân vật khối mềm, rút gọn từ mã nguồn "Híu tới nè". */
window.KIT=(()=>{const T=THREE;let ctx=null;
const lit=(c,k)=>{const q=new T.Color(c);q.lerp(new T.Color(k<0?'#000':'#fff'),Math.abs(k));return '#'+q.getHexString()};
const tint=(c,k)=>lit(c,k);const E0={T,mats:{},faces:{},look:()=>({}),mat(col,o={}){const k=col+JSON.stringify(o);return this.mats[k]||(this.mats[k]=new T.MeshStandardMaterial(Object.assign({color:new T.Color(col),roughness:.55,metalness:.02},o)))},
tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const sv=ctx;ctx=c.getContext('2d');try{fn(w,h)}finally{ctx=sv}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t},
  studs(col,rx,ry){const k='st'+col+rx+'x'+ry;if(this.mats[k])return this.mats[k];const t=this.tex(64,64,(w,h)=>{ctx.fillStyle=col;ctx.fillRect(0,0,w,h);
      ctx.fillStyle='rgba(0,0,0,0.07)';ctx.fillRect(0,h-2,w,2);ctx.fillRect(w-2,0,2,h);ctx.fillStyle='rgba(255,255,255,0.08)';ctx.fillRect(0,0,w,2);ctx.fillRect(0,0,2,h);
      ctx.fillStyle='rgba(0,0,0,0.16)';ctx.beginPath();ctx.arc(w/2+2.5,h/2+3.5,17,0,7);ctx.fill();
      const g=ctx.createRadialGradient(w/2-6,h/2-7,2,w/2,h/2,18);g.addColorStop(0,tint(col,0.32));g.addColorStop(0.6,tint(col,0.08));g.addColorStop(1,tint(col,-0.06));ctx.fillStyle=g;ctx.beginPath();ctx.arc(w/2,h/2,17,0,7);ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,0.12)';ctx.lineWidth=1.5;ctx.stroke();});
    t.wrapS=t.wrapT=this.T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return this.mats[k]=new this.T.MeshStandardMaterial({map:t,roughness:0.6,metalness:0.02});},
  stripe(col){return this.tex(64,16,(w,h)=>{for(let i=0;i<w;i+=8){ctx.fillStyle=(i/8)%2?'#ffffff':col;ctx.fillRect(i,0,8,h);}});}};
(function(){const E=E0;const GC={};
// ---------- geometry helpers ----------
function rbox(w,h,d,r){const k=[w,h,d,r].map(v=>v.toFixed(3)).join();if(GC[k])return GC[k];r=Math.min(r,w/2-0.002,h/2-0.002,d/2-0.002);
  const s=new T.Shape();const x=-w/2+r,y=-h/2+r,ww=w-2*r,hh=h-2*r,c=r*0.0001;s.moveTo(x,y-0);s.lineTo(x+ww,y);s.lineTo(x+ww,y+hh);s.lineTo(x,y+hh);s.lineTo(x,y);
  const g=new T.ExtrudeGeometry(s,{depth:Math.max(0.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:2});g.center();g.computeVertexNormals();return GC[k]=g;}
function headGeo(R,h,r){const k='hd'+R+h+r;if(GC[k])return GC[k];const pts=[new T.Vector2(0,-h/2)];
  for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;pts.push(new T.Vector2(R-r+Math.cos(a)*r,-h/2+r+Math.sin(a)*r));}
  for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;pts.push(new T.Vector2(R-r+Math.cos(a)*r,h/2-r+Math.sin(a)*r));}pts.push(new T.Vector2(0,h/2));
  return GC[k]=new T.LatheGeometry(pts,40);}
const M=(col,o={})=>E.mat(col,Object.assign({roughness:0.62},o));
function mesh(g,m){const x=new T.Mesh(g,m);x.castShadow=true;x.receiveShadow=true;return x;}
// ---------- cloth textures ----------
const TX={};
function cloth(kind,a,b){const k=kind+a+b;if(TX[k])return TX[k];const t=E.tex(128,128,(w,h)=>{const c=ctx;c.fillStyle=a;c.fillRect(0,0,w,h);
    if(kind==='plaid'){c.fillStyle=b;c.globalAlpha=0.55;for(let i=0;i<4;i++){c.fillRect(i*32+4,0,16,h);c.fillRect(0,i*32+4,w,16);}c.globalAlpha=0.35;for(let i=0;i<4;i++){c.fillRect(i*32+4,0,16,h);c.fillRect(0,i*32+4,w,16);}
      c.globalAlpha=0.12;c.fillStyle='#000';for(let i=0;i<64;i++)c.fillRect(i*2,0,1,h);c.globalAlpha=1;}
    else if(kind==='knit'){c.fillStyle='rgba(255,255,255,0.08)';for(let i=0;i<64;i++)c.fillRect(0,i*2,w,1);c.fillStyle='rgba(0,0,0,0.06)';for(let i=0;i<32;i++)c.fillRect(i*4,0,1,h);}
    else if(kind==='denim'){c.fillStyle='rgba(255,255,255,0.07)';for(let i=-128;i<128;i+=3){c.save();c.translate(i,0);c.rotate(0.6);c.fillRect(0,0,1,300);c.restore();}}
  });t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(kind==='plaid'?1.6:2,kind==='plaid'?1.6:2);return TX[k]=t;}
const CM={};function clothMat(kind,a,b){const k=kind+a+b;return CM[k]||(CM[k]=new T.MeshStandardMaterial({map:cloth(kind,a,b||a),roughness:0.85}));}

// ---------- faces (Roblox classic: black oval eyes, thin brows, open grin) ----------
function face2(mood,glasses){const k='f2'+mood+(glasses?'g':'');if(E.faces[k])return E.faces[k];
  const t=E.tex(320,256,(w,h)=>{const c=ctx;const L=122,R=198,EY=104;c.lineCap='round';c.lineJoin='round';const ink='#16121c';
    const st=(lw,col=ink)=>{c.lineWidth=lw;c.strokeStyle=col;c.stroke();};const fi=(col=ink)=>{c.fillStyle=col;c.fill();};const ov=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);};
    const eye=(x,y,rx=13,ry=21)=>{ov(x,y,rx,ry);fi();ov(x-4,y-8,4,5);fi('#fff');};
    const brow=(x,y,tilt,lw=7)=>{c.beginPath();c.moveTo(x-20,y+tilt);c.quadraticCurveTo(x,y-8,x+20,y-tilt);st(lw);};
    const grin=(big)=>{c.beginPath();c.moveTo(118,150);c.quadraticCurveTo(160,158,202,150);c.quadraticCurveTo(198,big?214:196,160,big?216:198);c.quadraticCurveTo(122,big?214:196,118,150);c.closePath();fi('#4a0d16');
      c.save();c.clip();c.fillStyle='#fff';c.fillRect(110,146,100,17);ov(160,big?214:198,30,16);fi('#e0606e');c.restore();};
    if(mood==='happy'){brow(L,66,4);brow(R,62,-6);eye(L,EY);eye(R,EY);grin(true);}
    else if(mood==='blink'){brow(L,70,2);brow(R,68,-2);c.beginPath();c.moveTo(L-14,EY+4);c.quadraticCurveTo(L,EY+12,L+14,EY+4);st(7);c.beginPath();c.moveTo(R-14,EY+4);c.quadraticCurveTo(R,EY+12,R+14,EY+4);st(7);c.beginPath();c.arc(160,140,30,0.25*Math.PI,0.75*Math.PI);st(7);}
    else if(mood==='cry'){c.beginPath();c.moveTo(L-20,74);c.lineTo(L+18,62);st(7);c.beginPath();c.moveTo(R+20,74);c.lineTo(R-18,62);st(7);
      c.beginPath();c.arc(L,EY+2,14,0.1*Math.PI,0.9*Math.PI);st(7);c.beginPath();c.arc(R,EY+2,14,0.1*Math.PI,0.9*Math.PI);st(7);
      c.fillStyle='rgba(90,195,255,0.9)';c.fillRect(L-9,EY+12,18,150);c.fillRect(R-9,EY+12,18,150);
      c.beginPath();c.moveTo(132,196);c.quadraticCurveTo(160,160,188,196);c.quadraticCurveTo(160,186,132,196);c.closePath();fi('#4a0d16');}
    else if(mood==='angry'){c.beginPath();c.moveTo(L-22,56);c.lineTo(L+16,80);st(10);c.beginPath();c.moveTo(R+22,56);c.lineTo(R-16,80);st(10);
      eye(L+2,EY+6,12,15);eye(R-2,EY+6,12,15);c.beginPath();c.roundRect(126,156,68,30,7);fi('#fff');st(6);c.beginPath();c.moveTo(126,171);c.lineTo(194,171);st(3);}
    else if(mood==='confused'){c.beginPath();c.moveTo(L-18,74);c.lineTo(L+18,72);st(7);brow(R,54,-8);eye(L,EY+4,10,15);eye(R,EY,14,22);
      c.beginPath();c.moveTo(134,174);c.quadraticCurveTo(146,164,158,174);c.quadraticCurveTo(170,184,184,170);st(7);}
    else if(mood==='wise'){brow(L,66,2);brow(R,66,-2);c.beginPath();c.arc(L,EY-4,14,0.15*Math.PI,0.85*Math.PI);st(7);c.beginPath();c.arc(R,EY-4,14,0.15*Math.PI,0.85*Math.PI);st(7);c.beginPath();c.moveTo(134,166);c.quadraticCurveTo(164,184,190,158);st(7);}
    else if(mood==='tired'){brow(L,72,0);brow(R,72,0);ov(L,EY+8,12,14);fi();ov(R,EY+8,12,14);fi();c.fillStyle='#f3cfa9';c.fillRect(L-16,EY-14,32,20);c.fillRect(R-16,EY-14,32,20);
      c.beginPath();c.moveTo(L-14,EY+6);c.lineTo(L+14,EY+6);st(6);c.beginPath();c.moveTo(R-14,EY+6);c.lineTo(R+14,EY+6);st(6);c.beginPath();c.moveTo(138,176);c.quadraticCurveTo(160,168,182,176);st(7);}
    else{brow(L,68,3);brow(R,66,-3);eye(L,EY);eye(R,EY);grin(false);}
    if(glasses){c.beginPath();c.roundRect(L-32,EY-26,64,54,12);c.roundRect(R-32,EY-26,64,54,12);c.fillStyle='rgba(170,220,255,0.15)';c.fill();st(7);c.beginPath();c.moveTo(L+32,EY);c.lineTo(R-32,EY);st(6);}
  });return E.faces[k]=new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false});}
const logoFace=()=>E.face("happy");
E.face=function(mood,glasses){return face2(mood,glasses);};

// ---------- looks ----------
const HAIRS=['swept','short','long','spiky','bun','pony','cap'];
const _look=E.look.bind(E);
E.look=function(kind,m={}){switch(kind){
  case 'hieu':return{top:'jacket',pat:'plaid',col:'#5aa6c2',col2:'#f3efe4',inner:'#fbfbfb',hood:'#f4f4f4',pants:'#2b2b30',shoe:'#f1efe8',hair:'swept',hc:'#6b3d22',phones:'#8fd8f2'};
  case 'boss':return{top:'blazer',col:'#e0335a',inner:'#fff6f8',pants:'#2a1530',skirt:true,shoe:'#c41f4d',hair:'bun',hc:'#24131f',held:'folder'};
  case 'marketer':return{top:'hoodie',col:'#3fbf8f',pants:'#3a5a9a',denim:true,shoe:'#ffffff',hair:'pony',hc:'#7a4424',held:'phone'};
  case 'dev':return{top:'hoodie',col:'#5b6378',pants:'#1f2747',shoe:'#e8e8e8',hair:'short',hc:'#241b22',glasses:true,phones:'#ff3d6e',held:'laptop'};
  case 'fortune':return{top:'robe',col:'#8a5a2b',robe:true,hair:'bald',hat:'#e8c36a',beard:true,glasses:true,held:'ball'};
  case 'robot':return{robot:true,col:'#c9d3e6',pants:'#8a94ad',shoe:'#4a5060'};
  case 'astra':return{top:'robe',col:'#10a37f',float:true,deity:'astra',hair:'none',headCol:'#f7f7f7'};
  case 'fable':return{top:'robe',col:'#e8875a',float:true,deity:'fable',hair:'none',headCol:'#f5efe3',held:'book'};
  default:{const i=(m.hair||0);const tops=['jacket','hoodie','tee','hoodie','jacket','tee','tee'];const tp=tops[i%tops.length];
    return{top:tp,pat:tp==='jacket'?'plaid':'',col:m.shirt||'#5b8cff',col2:'#f3efe4',inner:'#fbfbfb',pants:['#2b3a6b','#2b2b30','#3a5a9a','#4a3b2e'][i%4],denim:i%2===0,shoe:['#f1efe8','#2b2b30','#e8604c'][i%3],hair:HAIRS[i%HAIRS.length],hc:m.hc||'#2b1d14',capc:m.shirt};}}};

// ---------- the avatar ----------
E.makeChar=function(kind,lk){const g=new T.Group(),P={};const skin='#f2c9a0',SK=M(skin,{roughness:0.5});
  const topMat=lk.pat==='plaid'?clothMat('plaid',lk.col,lk.col2):clothMat('knit',lk.col);
  const cuff=M(lk.top==='jacket'?'#f3efe4':lk.col);
  // legs + sneakers (or robe / skirt)
  if(lk.float||lk.robe){const r=mesh(new T.CylinderGeometry(lk.float?0.3:0.32,lk.float?0.52:0.46,lk.float?1.3:1.2,20,1,lk.float),M(lk.col,lk.float?{side:T.DoubleSide,emissive:new T.Color(lk.col),emissiveIntensity:0.18}:{}));r.position.y=lk.float?0.62:0.6;g.add(r);
    const belt=mesh(new T.TorusGeometry(0.31,0.035,8,24),M('#f3d36b'));belt.rotation.x=Math.PI/2;belt.position.y=1.0;g.add(belt);}
  else{const pm=lk.denim?clothMat('denim',lk.pants):M(lk.pants);
    for(const s of [-1,1]){const leg=new T.Group();leg.position.set(s*0.14,0.66,0);
      const th=mesh(rbox(0.27,0.56,0.27,0.05),lk.skirt?SK:pm);th.position.y=-0.3;leg.add(th);
      const sh=mesh(rbox(0.29,0.13,0.36,0.05),M(lk.shoe||'#f1efe8',{roughness:0.5}));sh.position.set(0,-0.6,0.04);leg.add(sh);
      const sole=mesh(rbox(0.3,0.04,0.37,0.015),M('#fafafa'));sole.position.set(0,-0.665,0.04);leg.add(sole);
      if(!lk.skirt){const lace=mesh(new T.BoxGeometry(0.16,0.02,0.1),M('#d8d4c8'));lace.position.set(0,-0.535,0.12);leg.add(lace);}
      g.add(leg);P[s<0?'legL':'legR']=leg;}
    if(lk.skirt){const sk=mesh(new T.CylinderGeometry(0.29,0.36,0.34,20),M(lk.pants));sk.position.y=0.62;g.add(sk);}}
  // torso: inner shirt + top layer
  if(!lk.float&&!lk.robe){
    const tor=mesh(rbox(0.56,0.62,0.28,0.07),lk.robot?M(lk.col,{metalness:0.4,roughness:0.35}):(lk.top==='jacket'||lk.top==='blazer')?M(lk.inner):topMat);tor.position.y=0.96;g.add(tor);P.torso=tor;
    if(lk.top==='jacket'||lk.top==='blazer'){const jm=lk.top==='blazer'?M(lk.col):topMat;
      for(const s of [-1,1]){const pn=mesh(rbox(0.2,0.6,0.07,0.03),jm);pn.position.set(s*0.19,0.96,0.12);g.add(pn);const sd=mesh(rbox(0.07,0.6,0.27,0.03),jm);sd.position.set(s*0.255,0.96,0);g.add(sd);}
      const bk=mesh(rbox(0.56,0.6,0.07,0.03),jm);bk.position.set(0,0.96,-0.12);g.add(bk);
      const hem=mesh(rbox(0.58,0.07,0.3,0.03),M(lk.top==='blazer'?lk.col:'#f3efe4'));hem.position.y=0.67;g.add(hem);}
    if(lk.hood||lk.top==='hoodie'){const hc=lk.hood||lk.col;const hd=mesh(new T.TorusGeometry(0.2,0.075,10,24),M(hc));hd.rotation.x=Math.PI/2;hd.position.set(0,1.27,-0.02);hd.scale.set(1.15,1,1);g.add(hd);
      for(const s of [-1,1]){const dr=mesh(new T.CylinderGeometry(0.012,0.012,0.22,6),M('#e8e8e8'));dr.position.set(s*0.06,1.12,0.155);g.add(dr);}}
    if(lk.top==='hoodie'){const pk=mesh(rbox(0.34,0.14,0.04,0.02),topMat);pk.position.set(0,0.78,0.15);g.add(pk);}}
  else if(!lk.robot){const tor=mesh(rbox(0.5,0.5,0.28,0.08),M(lk.col));tor.position.y=1.06;g.add(tor);P.torso=tor;}
  // arms with C-shaped hands
  for(const s of [-1,1]){const arm=new T.Group();arm.position.set(s*0.405,1.25,0);
    const sl=mesh(rbox(0.25,0.5,0.26,0.07),lk.robot?M(lk.col,{metalness:0.4,roughness:0.35}):(lk.top==='tee'?SK:(lk.top==='blazer'||lk.robe||lk.float?M(lk.col):topMat)));sl.position.y=-0.24;arm.add(sl);
    if(lk.top==='tee'){const sv=mesh(rbox(0.27,0.2,0.28,0.06),topMat);sv.position.y=-0.08;arm.add(sv);}
    else if(!lk.robot){const cf=mesh(new T.CylinderGeometry(0.12,0.12,0.06,16),cuff);cf.position.y=-0.49;arm.add(cf);}
    const hand=mesh(new T.TorusGeometry(0.06,0.042,10,16,Math.PI*1.45),lk.robot?M('#8a94ad'):SK);hand.position.set(0,-0.59,0.02);hand.rotation.set(0,Math.PI/2,Math.PI*0.5+0.4);arm.add(hand);
    g.add(arm);P[s<0?'armL':'armR']=arm;}
  // head
  const head=new T.Group();head.position.y=1.545;g.add(head);P.head=head;
  const HR=0.31,HH=0.56;
  if(lk.robot){const hb=mesh(rbox(0.66,0.54,0.58,0.09),M('#c9d3e6',{metalness:0.45,roughness:0.3}));head.add(hb);
    const fc=new T.Mesh(new T.PlaneGeometry(0.56,0.44),E.face('happy'));fc.position.set(0,0,0.295);fc.renderOrder=2;head.add(fc);P.face=fc;
    const ant=mesh(new T.CylinderGeometry(0.02,0.02,0.3,8),M('#8a94ad'));ant.position.y=0.42;head.add(ant);const tip=mesh(new T.SphereGeometry(0.07,12,10),M('#3de0ff',{emissive:new T.Color('#3de0ff'),emissiveIntensity:1}));tip.position.y=0.6;head.add(tip);}
  else{const hd=mesh(headGeo(HR,HH,0.11),M(lk.headCol||skin,{roughness:0.5}));head.add(hd);
    const fc=new T.Mesh(new T.CylinderGeometry(HR+0.004,HR+0.004,HH-0.16,32,1,true,-0.95,1.9),lk.deity?logoFace(lk.deity==='fable'?'claude':'chatgpt'):E.face('neutral',lk.glasses));fc.renderOrder=2;head.add(fc);P.face=fc;P.logo=!!lk.deity;}
  // hair
  const hm=M(lk.hc||'#2b1d14',{roughness:0.75});
  const cap=()=>{const c=mesh(new T.SphereGeometry(HR+0.035,28,14,0,Math.PI*2,0,Math.PI*0.55),hm);c.scale.y=0.62;c.position.y=HH/2-0.1;head.add(c);
    const back=mesh(new T.CylinderGeometry(HR+0.03,HR+0.03,0.3,28,1,true,Math.PI*0.62,Math.PI*0.76*1.0),hm);back.material=hm;back.position.y=0.06;head.add(back);return c;};
  const tuft=(x,y,z,rx,rz,len=0.3,wd=0.1)=>{const t=mesh(new T.ConeGeometry(wd,len,6),hm);t.scale.z=0.55;t.position.set(x,y,z);t.rotation.set(rx,0,rz);head.add(t);};
  switch(lk.hair){
    case 'swept':{const c=cap();c.scale.set(1.08,0.78,1.08);
      const petal=(x,y,z,rx,ry,rz,sx=0.13,sy=0.06,sz=0.3)=>{const p=mesh(new T.SphereGeometry(1,14,10),hm);p.scale.set(sx,sy,sz);p.position.set(x,y,z);p.rotation.set(rx,ry,rz);head.add(p);};
      // top layers swept to Hiếu's right, like the reference avatar
      [[-0.16,0.36,0.08,-0.35,0.5,0.35],[-0.02,0.4,0.1,-0.45,0.4,0.15],[0.12,0.39,0.06,-0.4,0.3,-0.1],[0.24,0.33,0.02,-0.2,0.2,-0.45],[-0.26,0.3,-0.02,-0.1,0.6,0.7],
       [0.0,0.38,-0.12,0.35,0.2,0.1],[-0.18,0.32,-0.18,0.5,0.5,0.4],[0.18,0.32,-0.18,0.5,-0.3,-0.4],[0.3,0.2,-0.08,0.1,0.1,-1.0],[-0.31,0.2,-0.08,0.1,-0.1,1.0]].forEach(a=>petal(...a));
      // fringe over the forehead
      [[-0.16,0.22,0.27,1.15,0.4,0.55,0.1,0.05,0.19],[-0.03,0.24,0.29,1.2,0.3,0.3,0.1,0.05,0.2],[0.11,0.23,0.28,1.2,0.2,0.05,0.1,0.05,0.18],[0.23,0.2,0.23,1.1,-0.2,-0.3,0.09,0.05,0.15]].forEach(a=>petal(...a));
      // a couple of loose spikes on top
      tuft(-0.05,0.47,0.0,-0.5,0.3,0.2,0.06);tuft(0.1,0.46,-0.04,-0.4,-0.2,0.18,0.055);break;}
    case 'spiky':cap();for(let i=0;i<7;i++)tuft(-0.24+i*0.08,0.36,0.03-(i%2)*0.08,-0.15,(i-3)*0.22,0.3,0.08);break;
    case 'short':cap();[[-0.12,0.2,0.27,1.85,0.3],[0.06,0.21,0.28,1.9,-0.2]].forEach(([x,y,z,rx,rz])=>tuft(x,y,z,rx,rz,0.16,0.09));break;
    case 'pony':cap();{const p=mesh(new T.CapsuleGeometry(0.08,0.32,6,10),hm);p.position.set(0,0.0,-0.36);p.rotation.x=0.35;head.add(p);}break;
    case 'bun':cap();{const b=mesh(new T.SphereGeometry(0.14,16,12),hm);b.position.set(0,0.42,-0.1);head.add(b);}break;
    case 'long':cap();{const b=mesh(rbox(0.62,0.6,0.14,0.06),hm);b.position.set(0,-0.08,-0.26);head.add(b);for(const s of [-1,1]){const l=mesh(rbox(0.1,0.46,0.16,0.04),hm);l.position.set(s*0.31,-0.08,0.04);head.add(l);}}break;
    case 'cap':{cap();const c=mesh(new T.SphereGeometry(HR+0.05,24,12,0,Math.PI*2,0,Math.PI*0.5),M(lk.capc||'#e8604c'));c.scale.y=0.7;c.position.y=HH/2-0.08;head.add(c);const v=mesh(rbox(0.36,0.035,0.22,0.015),M(lk.capc||'#e8604c'));v.position.set(0,HH/2-0.07,0.36);head.add(v);}break;
  }
  if(lk.phones){const band=mesh(new T.TorusGeometry(HR+0.07,0.035,8,28,Math.PI),M(lk.phones));band.position.y=0.06;head.add(band);for(const s of [-1,1]){const e=mesh(new T.CylinderGeometry(0.11,0.11,0.09,20),M(lk.phones));e.rotation.z=Math.PI/2;e.position.set(s*(HR+0.04),0.0,0);head.add(e);const pad=mesh(new T.CylinderGeometry(0.085,0.085,0.03,20),M('#f4f4f4'));pad.rotation.z=Math.PI/2;pad.position.set(s*(HR+0.095),0,0);head.add(pad);}}
  if(lk.hat){const h=mesh(new T.ConeGeometry(0.62,0.42,24),M(lk.hat));h.position.y=0.46;head.add(h);}
  if(lk.beard){const b=mesh(new T.ConeGeometry(0.16,0.4,10),M('#f2f2f2'));b.rotation.x=Math.PI;b.position.set(0,-0.4,0.25);head.add(b);}
  if(lk.held){const h=lk.held;let m;
    if(h==='phone'){m=mesh(rbox(0.1,0.18,0.03,0.012),M('#15112b'));m.position.set(0,-0.62,0.1);P.armR.add(m);}
    if(h==='folder'){m=mesh(rbox(0.26,0.34,0.04,0.01),M('#ffd23f'));m.position.set(0.05,-0.62,0.14);P.armR.add(m);}
    if(h==='laptop'){m=new T.Group();m.add(mesh(rbox(0.6,0.04,0.4,0.015),M('#c9cde6')));const sc=mesh(rbox(0.6,0.4,0.03,0.015),M('#c9cde6'));sc.position.set(0,0.2,-0.2);m.add(sc);const scr=new T.Mesh(new T.PlaneGeometry(0.52,0.32),M('#3de0ff',{emissive:new T.Color('#3de0ff'),emissiveIntensity:0.6}));scr.position.set(0,0.2,-0.18);m.add(scr);m.position.set(0,0.95,0.38);g.add(m);}
    if(h==='ball'){m=new T.Mesh(new T.SphereGeometry(0.2,20,16),new T.MeshStandardMaterial({color:0x8fe8ff,emissive:0x3d9bff,emissiveIntensity:0.6,roughness:0.1,transparent:true,opacity:0.85}));m.position.set(0,0.78,0.42);g.add(m);}
    if(h==='book'){m=mesh(rbox(0.5,0.06,0.34,0.02),M('#fff4dc'));m.position.set(0,1.0,0.38);m.rotation.x=-0.5;g.add(m);}}
  if(lk.deity){const col=lk.deity==='astra'?'#9ff5e0':'#ffd0a8';const halo=new T.Mesh(new T.TorusGeometry(0.34,0.03,8,32),new T.MeshBasicMaterial({color:new T.Color(col),toneMapped:false}));halo.position.y=0.5;head.add(halo);P.halo=halo;
    const glow=new T.PointLight(lk.deity==='astra'?0x7ff0d8:0xffb070,5,6);glow.position.y=1.2;g.add(glow);}
  P.face&&(P.face.castShadow=false);
  g.userData={P,kind,lk};return g;};

})();
(function(){const E=E0;let T;const HR=0.31,HH=0.56;
const M=(col,o={})=>E.mat(col,Object.assign({roughness:0.62},o));
function mesh(g,m){const x=new T.Mesh(g,m);x.castShadow=true;x.receiveShadow=true;return x;}
const _look=E.look.bind(E);
E.look=function(kind,m={}){const l=_look(kind,m);if(m&&m.style)Object.assign(l,m.style);
  if(kind==='marketer')Object.assign(l,{shadesUp:'#ff6b9a',chain:true});
  if(kind==='dev')Object.assign(l,{beanie:'#2b2b30'});
  return l;};
const SKIN=0xf2c9a0;
const _mk=E.makeChar.bind(E);
E.makeChar=function(kind,lk){T=E.T;const g=_mk(kind,lk);const P=g.userData.P,head=P.head;
  if(lk.skin){const sm=M(lk.skin,{roughness:0.5});g.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===SKIN&&o!==P.face)o.material=sm;});}
  const add=(m,par=head)=>{par.add(m);return m;};
  if(lk.afro){const a=add(mesh(new T.SphereGeometry(0.43,20,16),M(lk.hc||'#2a1a12',{roughness:0.95})));a.position.set(0,0.2,-0.05);a.scale.set(1,0.9,0.95);}
  if(lk.twin){for(const s of [-1,1]){const b=add(mesh(new T.SphereGeometry(0.13,14,12),M(lk.hc)));b.position.set(s*0.33,0.24,-0.05);}}
  if(lk.shades){const sm=M('#111118',{roughness:0.15,metalness:0.6});const b=add(mesh(new T.BoxGeometry(0.52,0.035,0.04),sm));b.position.set(0,0.05,HR+0.03);
    for(const s of [-1,1]){const l=add(mesh(new T.BoxGeometry(0.21,0.13,0.035),M(lk.shades===true?'#111118':lk.shades,{roughness:0.1,metalness:0.5})));l.position.set(s*0.13,0.0,HR+0.035);}}
  if(lk.shadesUp){for(const s of [-1,1]){const l=add(mesh(new T.BoxGeometry(0.2,0.1,0.03),M(lk.shadesUp,{roughness:0.1,metalness:0.4})));l.position.set(s*0.12,0.27,HR-0.02);l.rotation.x=-0.5;}}
  if(lk.mask){const k=add(mesh(new T.BoxGeometry(0.42,0.17,0.05),M(lk.mask)));k.position.set(0,-0.13,HR+0.01);}
  if(lk.beanie){const c=add(mesh(new T.SphereGeometry(HR+0.06,24,12,0,Math.PI*2,0,Math.PI*0.52),M(lk.beanie,{roughness:0.9})));c.scale.y=0.85;c.position.y=HH/2-0.12;
    const rim=add(mesh(new T.TorusGeometry(HR+0.05,0.05,8,28),M(lk.beanie,{roughness:0.9})));rim.rotation.x=Math.PI/2;rim.position.y=HH/2-0.12;
    const pp=add(mesh(new T.SphereGeometry(0.08,12,10),M(lk.pom||'#ffffff',{roughness:1})));pp.position.y=HH/2+0.2;}
  if(lk.tophat){const hm=M(lk.tophat,{roughness:0.4});const b=add(mesh(new T.CylinderGeometry(0.4,0.4,0.03,28),hm));b.position.y=HH/2+0.02;const c=add(mesh(new T.CylinderGeometry(0.24,0.25,0.42,24),hm));c.position.y=HH/2+0.24;
    const band=add(mesh(new T.CylinderGeometry(0.255,0.255,0.07,24),M(lk.band||'#e0335a')));band.position.y=HH/2+0.08;}
  if(lk.crown){const gm=M('#ffd23f',{metalness:0.8,roughness:0.25,emissive:new T.Color('#5a4000'),emissiveIntensity:0.3});const r=add(mesh(new T.CylinderGeometry(0.24,0.22,0.1,20,1,true),gm));r.material.side=T.DoubleSide;r.position.y=HH/2+0.06;
    for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const sp=add(mesh(new T.ConeGeometry(0.05,0.14,6),gm));sp.position.set(Math.sin(a)*0.22,HH/2+0.17,Math.cos(a)*0.22);}
    const gem=add(mesh(new T.SphereGeometry(0.04,10,8),M('#ff3d6e',{emissive:new T.Color('#ff3d6e'),emissiveIntensity:0.6})));gem.position.set(0,HH/2+0.06,0.24);}
  if(lk.ears){for(const s of [-1,1]){const e=add(mesh(new T.ConeGeometry(0.1,0.2,4),M(lk.ears)));e.position.set(s*0.19,HH/2+0.1,0);e.rotation.z=-s*0.35;
      const i2=add(mesh(new T.ConeGeometry(0.05,0.12,4),M(lk.earIn||'#ffc2dc')));i2.position.set(s*0.19,HH/2+0.08,0.05);i2.rotation.z=-s*0.35;}}
  if(lk.horns){for(const s of [-1,1]){const e=add(mesh(new T.ConeGeometry(0.06,0.2,10),M('#c41f3d',{emissive:new T.Color('#5a0010'),emissiveIntensity:0.4})));e.position.set(s*0.16,HH/2+0.06,0.05);e.rotation.z=-s*0.4;}}
  if(lk.bow){for(const s of [-1,1]){const w=add(mesh(new T.ConeGeometry(0.09,0.16,4),M(lk.bow)));w.position.set(0.16+s*0.08,HH/2+0.02,0.1);w.rotation.z=s*Math.PI/2;}const k=add(mesh(new T.SphereGeometry(0.04,8,8),M(lk.bow)));k.position.set(0.16,HH/2+0.02,0.1);}
  if(lk.headband){const h=add(mesh(new T.TorusGeometry(HR+0.025,0.035,8,28),M(lk.headband)));h.rotation.x=Math.PI/2;h.position.y=0.17;}
  if(lk.halo){const h=add(mesh(new T.TorusGeometry(0.26,0.03,8,28),new T.MeshBasicMaterial({color:new T.Color(lk.halo),toneMapped:false})));h.rotation.x=Math.PI/2;h.position.y=HH/2+0.22;}
  if(lk.chain){const gm=M('#ffd23f',{metalness:0.85,roughness:0.2});const c=mesh(new T.TorusGeometry(0.2,0.022,8,24),gm);c.rotation.x=Math.PI/2+0.35;c.position.set(0,1.2,0.06);g.add(c);const pd=mesh(new T.CylinderGeometry(0.06,0.06,0.02,12),gm);pd.rotation.x=Math.PI/2;pd.position.set(0,1.05,0.16);g.add(pd);}
  if(lk.backpack){const b=mesh(new T.BoxGeometry(0.42,0.46,0.18),M(lk.backpack));b.position.set(0,0.98,-0.22);g.add(b);}
  if(lk.scarf){const s=mesh(new T.TorusGeometry(0.2,0.07,8,20),M(lk.scarf,{roughness:0.9}));s.rotation.x=Math.PI/2;s.position.set(0,1.27,0);s.scale.set(1.2,1.2,1);g.add(s);}
  return g;};
})();
(function(){const E=E0,T=E.T||window.THREE;
const M=(c,o={})=>E.mat(c,Object.assign({roughness:0.6},o));
const box=(w,h,d,c,o)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof c==='string'?M(c,o):c);m.castShadow=true;m.receiveShadow=true;return m;};
const STY={
  hieu:{baggy:'#2e3138',cargo:true,chunky:'#5aa6c2',socks:'#ffffff',chain:'#d9dde6',bag:'#1c1c22',bagStrap:'#2a2a30',ring:true},
  boss:{chunky:null,pearls:true,handbag:'#2a1530',shades:'head',earrings:'#ffd23f'},
  marketer:{baggy:null,bucket:'#f3efe4',shades:'eyes',tote:'#ffd23f',earrings:'#ffd23f',chunky:'#ff8ac6',socks:'#ffffff'},
  dev:{beanie:'#2b2b30',baggy:'#3a3f52',cargo:true,chunky:'#ff3d6e',backpack:'#2a2f66',socks:'#e8e8e8'},
};
const CROWD=[{beanie:'#e8604c',chunky:'#ffd23f'},{bucket:'#3a5a9a',shades:'eyes',chain:'#ffd23f'},{baggy:'#2b2b30',cargo:true,chunky:'#3de0ff',socks:'#fff'},
  {backpack:'#3fbf8f',chunky:'#ff8ac6'},{shades:'head',chain:'#d9dde6',tote:'#c48bff'},{beanie:'#3fbf8f',baggy:'#4a3b2e',chunky:'#f1efe8',socks:'#fff'},{earrings:'#ffd23f',handbag:'#e8604c'}];
const HEADWEAR=['beanie','tophat','crown','afro','ears','horns','halo','bow','headband','hat'];
const _look=E.look.bind(E);E.look=function(kind,m={}){const lk=_look(kind,m);if(!lk||lk.robot||lk.float||lk.robe)return lk;
  let st=Object.assign({},STY[kind]||CROWD[(m.hair||0)%CROWD.length]);
  // a teammate who already has a designed look only gets the lower-body pieces, so nothing doubles up
  if(m&&m.style)st={baggy:st.baggy,cargo:st.cargo,chunky:st.chunky,socks:st.socks};
  // one item per slot: no hat on a hat, no second pair of shades, chain or backpack
  if(HEADWEAR.some(k=>lk[k])){delete st.beanie;delete st.bucket;}
  if(st.beanie||st.bucket){delete lk.shadesUp;if(st.shades==='head')st.shades='eyes';}
  if(lk.shades||lk.shadesUp||lk.glasses||lk.mask)delete st.shades;
  if(lk.chain)delete st.chain;if(lk.backpack)delete st.backpack;
  lk.sty=st;return lk;};
const _mk=E.makeChar.bind(E);
E.makeChar=function(kind,lk){const g=_mk(kind,lk);const s=lk&&lk.sty;if(!s)return g;const P=g.userData.P||{};const HR=0.31,HH=0.56,head=P.head;
  // wide-leg / cargo pants over the existing legs, chunky soles and socks
  for(const leg of [P.legL,P.legR]){if(!leg||lk.skirt)continue;const sx=leg===P.legL?-1:1;
    if(s.baggy){const fl=box(0.32,0.3,0.32,s.baggy);fl.position.y=-0.4;leg.add(fl);const up=box(0.3,0.28,0.3,s.baggy);up.position.y=-0.16;leg.add(up);
      if(s.cargo){const pk=box(0.05,0.13,0.15,lit(s.baggy,-0.15));pk.position.set(sx*0.165,-0.27,0.02);leg.add(pk);const fp=box(0.06,0.02,0.16,lit(s.baggy,0.15));fp.position.set(sx*0.17,-0.2,0.02);leg.add(fp);}}
    if(s.socks&&!s.baggy){const so=box(0.285,0.06,0.285,s.socks);so.position.y=-0.52;leg.add(so);}
    if(s.chunky){const so=box(0.33,0.075,0.43,'#fbfbfb');so.position.set(0,-0.685,0.05);leg.add(so);const st=box(0.335,0.035,0.2,s.chunky);st.position.set(0,-0.6,0.02);leg.add(st);
      const toe=box(0.3,0.05,0.08,s.chunky);toe.position.set(0,-0.57,0.19);leg.add(toe);}}
  // jewellery and bags on the body
  if(s.chain){const c=new T.Mesh(new T.TorusGeometry(0.14,0.014,6,24,Math.PI),M(s.chain,{metalness:0.8,roughness:0.25}));c.rotation.z=Math.PI;c.scale.y=1.25;c.position.set(0,1.25,0.165);g.add(c);
    const pd=box(0.05,0.06,0.02,M(s.chain,{metalness:0.8,roughness:0.25}));pd.position.set(0,1.05,0.17);g.add(pd);}
  if(s.pearls){for(let i=0;i<9;i++){const a=Math.PI*(0.15+0.7*i/8);const b=new T.Mesh(new T.SphereGeometry(0.022,8,6),M('#fbf6ea',{roughness:0.3}));b.position.set(Math.cos(a)*0.13,1.25-Math.sin(a)*0.12,0.16);g.add(b);}}
  if(s.bag){const st=box(0.035,0.82,0.02,s.bagStrap||s.bag);st.rotation.z=0.72;st.position.set(0.0,0.98,0.168);g.add(st);
    const bg=box(0.22,0.15,0.08,s.bag);bg.position.set(-0.2,0.72,0.16);g.add(bg);const zp=box(0.18,0.015,0.01,'#d9dde6');zp.position.set(-0.2,0.77,0.205);g.add(zp);}
  if(s.backpack){const bp=box(0.44,0.48,0.17,s.backpack);bp.position.set(0,0.98,-0.24);g.add(bp);const fp=box(0.3,0.18,0.05,lit(s.backpack,0.15));fp.position.set(0,0.86,-0.34);g.add(fp);
    for(const x of [-0.15,0.15]){const sp=box(0.06,0.5,0.02,lit(s.backpack,-0.2));sp.position.set(x,1.0,0.162);g.add(sp);}}
  if(s.tote&&P.armL){const t=box(0.26,0.26,0.06,s.tote);t.position.set(0,-0.58,0.12);P.armL.add(t);const h=new T.Mesh(new T.TorusGeometry(0.08,0.012,6,16,Math.PI),M(s.tote));h.position.set(0,-0.45,0.12);P.armL.add(h);}
  if(s.handbag&&P.armL){const t=box(0.22,0.16,0.09,s.handbag,{roughness:0.35});t.position.set(0,-0.62,0.12);P.armL.add(t);const h=new T.Mesh(new T.TorusGeometry(0.06,0.012,6,16,Math.PI),M('#ffd23f',{metalness:0.6}));h.position.set(0,-0.53,0.12);P.armL.add(h);}
  if(s.ring&&P.armR){const r=new T.Mesh(new T.TorusGeometry(0.045,0.012,6,14),M('#d9dde6',{metalness:0.8,roughness:0.25}));r.rotation.y=Math.PI/2;r.position.set(0,-0.47,0);P.armR.add(r);}
  // headwear and eyewear
  if(head){
    if(s.beanie||s.bucket){const hc=lk.hc&&new T.Color(lk.hc).getHex();head.children.forEach(o=>{if(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===hc&&o.position.y>0.15&&o.geometry.type!=='SphereGeometry'||(o.isMesh&&o.material&&o.material.color&&o.material.color.getHex()===hc&&o.position.y>0.3))o.visible=false;});}
    if(s.beanie){const b=new T.Mesh(new T.SphereGeometry(HR+0.07,24,12,0,Math.PI*2,0,Math.PI*0.5),M(s.beanie,{roughness:0.9}));b.scale.y=0.78;b.position.y=HH/2-0.1;head.add(b);
      const fold=new T.Mesh(new T.CylinderGeometry(HR+0.08,HR+0.08,0.12,24),M(lit(s.beanie,-0.12),{roughness:0.9}));fold.position.y=HH/2-0.14;head.add(fold);}
    if(s.bucket){const top=new T.Mesh(new T.CylinderGeometry(HR-0.02,HR+0.05,0.2,24),M(s.bucket,{roughness:0.85}));top.position.y=HH/2+0.02;head.add(top);
      const brim=new T.Mesh(new T.CylinderGeometry(HR+0.07,HR+0.17,0.07,24),M(s.bucket,{roughness:0.85}));brim.position.y=HH/2-0.1;head.add(brim);}
    if(s.shades){const y=s.shades==='head'?HH/2-0.02:0.05,z=s.shades==='head'?0.14:HR+0.012;const fr=M('#15112b',{roughness:0.3});
      for(const x of [-0.12,0.12]){const l=box(0.17,0.1,0.02,fr);l.position.set(x,y,z);head.add(l);}const br=box(0.08,0.025,0.02,fr);br.position.set(0,y+0.02,z);head.add(br);
      if(s.shades==='head'){head.children.slice(-3).forEach(o=>{o.rotation.x=-0.5;});}}
    if(s.earrings){for(const x of [-1,1]){const e=new T.Mesh(new T.TorusGeometry(0.035,0.009,6,14),M(s.earrings,{metalness:0.8,roughness:0.25}));e.position.set(x*(HR+0.005),-0.12,0.02);e.rotation.y=Math.PI/2;head.add(e);}}}
  return g;};
})();
/* ---------- khối dựng cảnh ---------- */
const E=E0;let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a),pk=a=>a[Math.floor(R()*a.length)];
const M=(c,o={})=>E.mat(c,Object.assign({roughness:.5},o));
const N=(c,k=1)=>{const m=E.mats['n'+c+k]||(E.mats['n'+c+k]=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),toneMapped:false,fog:false}));return m};
const geo={};function rb(w,h,d,r=.06){const k=[w,h,d,r].map(v=>v.toFixed(3)).join();if(geo[k])return geo[k];r=Math.min(r,w/2-.002,h/2-.002,d/2-.002);const s=new T.Shape(),x=-w/2+r,y=-h/2+r;s.moveTo(x,y);s.lineTo(-x,y);s.lineTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:2});g.center();return geo[k]=g}
const me=(g,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(g,typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};
const B=(p,w,h,d,m,x=0,y=0,z=0,r)=>me(rb(w,h,d,r),m,p,x,y,z),cyl=(p,a,b,h,m,x=0,y=0,z=0,n=28)=>me(new T.CylinderGeometry(a,b,h,n),m,p,x,y,z),sph=(p,r,m,x=0,y=0,z=0,n=20)=>me(new T.SphereGeometry(r,n,Math.round(n*.7)),m,p,x,y,z),tor=(p,R1,r,m,x=0,y=0,z=0)=>me(new T.TorusGeometry(R1,r,8,56),m,p,x,y,z);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const G=()=>new T.Group();
const FONT='"Be Vietnam Pro",Arial,sans-serif';
/* gộp lưới theo từng khớp để vẽ ít lượt: mỗi nhân vật còn khoảng 12 lượt vẽ thay vì 60 */
const VC={};const vmat=(basic,side,rough,fog)=>{const k=basic+'|'+side+'|'+rough+fog;return VC[k]||(VC[k]=basic?new T.MeshBasicMaterial({vertexColors:true,side,toneMapped:false,fog}):new T.MeshStandardMaterial({vertexColors:true,side,roughness:rough}))};
function bake(root,keep=[]){root.updateMatrixWorld(true);const ks=new Set(keep),jobs=[root,...keep];for(const j of jobs){const inv=new T.Matrix4().copy(j.matrixWorld).invert(),bk=new Map(),rm=[];
 (function walk(o){for(const c of o.children){if(ks.has(c)||c.userData.keep)continue;if(!c.visible){rm.push(c);continue}if(c.isMesh&&!Array.isArray(c.material)){const m=c.material,b=!!m.isMeshBasicMaterial,plain=!m.map&&!m.transparent&&!m.vertexColors&&!(m.emissive&&m.emissive.getHex())&&!(m.metalness>.3)&&(b||m.isMeshStandardMaterial),mt=plain?vmat(b?1:0,m.side,b?0:(m.roughness<.4?.32:.65),m.fog!==false):m;const k=mt.uuid+c.castShadow+c.renderOrder;(bk.get(k)||bk.set(k,{mt,plain,cs:c.castShadow,rs:c.receiveShadow,ro:c.renderOrder,l:[]}).get(k)).l.push(c)}walk(c)}})(j);
 const out=[];for(const q of bk.values()){let nv=0,ni=0;for(const c of q.l){const g=c.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}const P=new Float32Array(nv*3),Nn=new Float32Array(nv*3),U=new Float32Array(nv*2),C=q.plain?new Float32Array(nv*3):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let v0=0,i0=0;const m4=new T.Matrix4(),n3=new T.Matrix3(),v=new T.Vector3();
  for(const c of q.l){const g=c.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;m4.multiplyMatrices(inv,c.matrixWorld);n3.getNormalMatrix(m4);const flip=m4.determinant()<0;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m4).toArray(P,(v0+i)*3);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize().toArray(Nn,(v0+i)*3);if(u){U[(v0+i)*2]=u.getX(i);U[(v0+i)*2+1]=u.getY(i)}if(C){const k=c.material.color;C[(v0+i)*3]=k.r;C[(v0+i)*3+1]=k.g;C[(v0+i)*3+2]=k.b}}
   const cnt=g.index?g.index.count:p.count;for(let i=0;i<cnt;i+=3)for(let k=0;k<3;k++){const s=flip?(k===1?2:k===2?1:0):k;I[i0+i+k]=v0+(g.index?g.index.getX(i+s):i+s)}v0+=p.count;i0+=cnt}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('uv',new T.BufferAttribute(U,2));if(C)g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(new T.BufferAttribute(I,1));const o=new T.Mesh(g,q.mt);o.castShadow=q.cs;o.receiveShadow=q.rs;o.renderOrder=q.ro;out.push([o,q.l])}
 for(const[,l]of out)for(const c of l){const p=c.parent;for(const k of[...c.children])if(ks.has(k)||k.userData.keep)p.attach(k);p.remove(c)}for(const c of rm)c.parent&&c.parent.remove(c);for(const[o]of out)j.add(o)}return root}
const bones=P=>['head','armL','armR','legL','legR','up'].map(k=>P[k]).filter(Boolean);
/* nhân vật: gộp lưới, giữ khớp */
function ch(kind,x=0,y=0,z=0,ry=0,mood='happy',o={},m={}){const lk=Object.assign({},E.look(kind,m),o.lk||{}),g=E.makeChar(kind,lk),P=g.userData.P;if(P.face){P.face.material=E.face(mood,lk.glasses);P.face.userData.keep=1}bake(g,bones(P));for(const[k,b]of[['L','armL'],['R','armR'],['lL','legL'],['lR','legR'],['H','head']])if(o[k]&&P[b])P[b].rotation.set(...o[k]);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(o.s||1);g.userData.keep=1;g.userData.base={};for(const b of bones(P))g.userData.base[b.uuid]=b.rotation.clone();return g}
const shirts=['#e85d75','#5b8cff','#ffb84d','#7ed957','#c48bff','#4dd4c6','#ff8a3d','#ff6fae'],hcs=['#2b1d14','#17121f','#6b3b1f','#e6b75a','#c9486b','#3a5fcf'];
const mate=(x,y,z,ry,o={},mood='happy')=>ch('mate',x,y,z,ry,mood,o,{shirt:pk(shirts),hair:Math.floor(R()*7),hc:pk(hcs)});
/* mặt cười lớn, vẽ cùng kiểu mặt có sẵn */
function laugh(open){const k='lf'+open;if(E.faces[k])return E.faces[k];const t=cv(320,256,c=>{const ink='#16121c';c.lineCap=c.lineJoin='round';const arc=(x)=>{c.beginPath();c.moveTo(x-19,112);c.quadraticCurveTo(x,82,x+19,112);c.lineWidth=9;c.strokeStyle=ink;c.stroke()};arc(120);arc(200);for(const[x,d]of[[118,5],[202,-5]]){c.beginPath();c.moveTo(x-22,66+d);c.quadraticCurveTo(x,52,x+22,66-d);c.lineWidth=7;c.stroke()}c.fillStyle='rgba(255,110,110,.4)';for(const x of[86,234]){c.beginPath();c.ellipse(x,138,17,10,0,0,7);c.fill()}const b=open?228:200;const m=new Path2D();m.moveTo(108,140);m.quadraticCurveTo(160,152,212,140);m.quadraticCurveTo(210,b,160,b+2);m.quadraticCurveTo(110,b,108,140);m.closePath();c.fillStyle='#4a0d16';c.fill(m);c.save();c.clip(m);c.fillStyle='#fff';c.fillRect(100,136,120,20);c.fillStyle='#e0606e';c.beginPath();c.ellipse(160,b,34,19,0,0,7);c.fill();c.restore();c.lineWidth=5;c.strokeStyle=ink;c.stroke(m)});return E.faces[k]=new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})}
function dizzy(){if(E.faces.dz)return E.faces.dz;const t=cv(320,256,c=>{c.strokeStyle='#16121c';c.lineCap='round';c.lineWidth=7;for(const x of[120,200]){c.beginPath();for(let a=0;a<14;a+=.2)c.lineTo(x+Math.cos(a)*a*1.7,104+Math.sin(a)*a*1.7);c.stroke()}c.beginPath();for(let i=0;i<=40;i++)c.lineTo(122+i*1.9,176+Math.sin(i*.75)*8);c.stroke()});return E.faces.dz=new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})}
return{T,E,M,N,B,cyl,sph,tor,me,rb,cv,G,bake,bones,ch,mate,rr,pk,R,laugh,dizzy,FONT,seed:v=>sd=v,shirts,hcs}})();
