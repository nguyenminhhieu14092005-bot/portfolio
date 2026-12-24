/* Híu ở banner: nhân vật 3D chạy thật. Khớp khuỷu tay, áo choàng mô phỏng vải, đầu theo con trỏ. */
window.HERO3D=function(canvas,calm){const K=KIT,{T,E,M,N,B,cyl,tor,me,cv,bake,bones}=K,V=T.Vector3,Q=T.Quaternion,LIME='#c6ff3d',CY='#3de0ff',GO='#ffd23f';
const CROP=[.25,.02,.5,.84],CAM=[0,1.62,6.35,0,1.27,46];
const r=new T.WebGLRenderer({canvas,antialias:!calm&&devicePixelRatio<2,alpha:true,powerPreference:'high-performance'});r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;
const s=new T.Scene(),c=new T.PerspectiveCamera(CAM[5],16/9,.1,60);c.position.set(CAM[0],CAM[1],CAM[2]);c.lookAt(CAM[3],CAM[4],0);
s.add(new T.HemisphereLight(0xa9a0ff,0x3a1a88,.75));const key=new T.SpotLight(0xfff0cf,150,16,.36,.55,1.6);key.position.set(-1.1,6.6,4);key.target.position.set(0,.9,0);key.castShadow=true;key.shadow.mapSize.set(512,512);key.shadow.bias=-.0004;key.shadow.normalBias=.02;key.shadow.radius=4;s.add(key,key.target);
for(const[k,i,p]of[[0xffd08a,4.2,[0,6,-9]],[0xff5fbe,3.6,[6,4,-6]],[0x3de0ff,3.6,[-6,4,-6]]]){const l=new T.DirectionalLight(k,i);l.position.set(...p);s.add(l)}
const fl=me(new T.CircleGeometry(2.3,48),new T.ShadowMaterial({opacity:.42}),s,0,.004,0);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
/* ----- thân ----- */
const g=E.makeChar('hieu',E.look('hieu')),P=g.userData.P,SC=1.12;g.scale.setScalar(SC);s.add(g);
const DN=new V(0,-1,0);
/* chia cánh tay thành bắp tay và cẳng tay để khoanh tay được */
for(const k of['armL','armR']){const a=P[k],sl=a.children[0],mat=sl.material,fore=new T.Group();fore.position.y=-.255;fore.userData.keep=1;a.remove(sl);B(a,.25,.3,.26,mat,0,-.115,0,.07);const j=me(new T.SphereGeometry(.122,18,12),mat,a,0,-.255,0);j.scale.set(1,1,1.03);B(fore,.236,.27,.246,mat,0,-.11,0,.07);for(const o of[...a.children].slice(0,-2)){if(o===fore)continue;o.position.y+=.255;fore.add(o)}a.add(fore);P[k+'F']=fore}
P.face.userData.keep=1;
const up=new T.Group();up.position.y=.66;for(const o of[...g.children])if(o!==P.legL&&o!==P.legR){o.position.y-=.66;up.add(o)}g.add(up);
B(up,.62,.1,.36,M('#5a28e8'),0,.625,0,.05);B(up,.555,.24,.3,M('#2e3138'),0,-.035,0,.04);const cl=cyl(up,.07,.07,.05,N(LIME,1),0,.61,.2,20);cl.rotation.x=Math.PI/2;for(const q of[-1,1]){const t=tor(P.head,.085,.016,N(CY,1.05),q*.415,0,0);t.rotation.y=Math.PI/2}
/* vương miện "top 1" */
const cr=new T.Group();{const gm=M(GO,{metalness:.55,roughness:.22,emissive:0x6a4200,emissiveIntensity:.5});const b=me(new T.CylinderGeometry(.27,.25,.13,24,1,true),gm,cr,0,0,0);b.material.side=2;for(let i=0;i<7;i++){const a=i/7*Math.PI*2,q=me(new T.ConeGeometry(.065,.19,5),gm,cr,Math.sin(a)*.25,.14,Math.cos(a)*.25);me(new T.SphereGeometry(.03,10,8),N(i%2?'#ff4fb8':CY,1),cr,Math.sin(a)*.25,.25,Math.cos(a)*.25)}}cr.userData.keep=1;cr.visible=true;P.head.add(cr);
bake(g,[up,P.head,P.armL,P.armR,P.legL,P.legR,P.armLF,P.armRF,cr]);cr.visible=false;
/* ----- áo choàng: vải verlet, lưới thưa, chi phí cố định mỗi khung ----- */
const NX=12,NY=13,n1=NX+1,cnt=n1*(NY+1),rest=[],pos=new Float32Array(cnt*3),prv=new Float32Array(cnt*3),nor=new Float32Array(cnt*3),LA=[],LL=[];
for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const u=i/NX,v=j/NY,w=.6+v*.95+v*v*.4,f=Math.sin(u*Math.PI*5+v)*.07*Math.pow(v,.8);rest.push(new V((u-.5)*w,1.31-v*1.2,-.19-v*.3-f+Math.pow(Math.abs(u-.5)*2,2)*.13*(1-v)))}
const lk=(a,b,k)=>{LA.push(a*3,b*3);LL.push(rest[a].distanceTo(rest[b])*SC,k)};for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const a=j*n1+i;if(i<NX&&j)lk(a,a+1,1);if(j<NY)lk(a,a+n1,1);if(i<NX&&j<NY){lk(a,a+n1+1,.5);lk(a+1,a+n1,.5)}if(j<NY-1)lk(a,a+2*n1,.3)}
const A2=new Int32Array(LA),F2=new Float32Array(LL),LN=LL.length/2;
const cg=new T.BufferGeometry(),uv=[],ix=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++)uv.push(i/NX,1-j/NY);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*n1+i;ix.push(a,a+n1,a+1,a+1,a+n1,a+n1+1)}
const pa=new T.BufferAttribute(pos,3);pa.setUsage(T.DynamicDrawUsage);cg.setAttribute('position',pa);const na=new T.BufferAttribute(nor,3);na.setUsage(T.DynamicDrawUsage);cg.setAttribute('normal',na);cg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));cg.setIndex(ix);
const art=e=>cv(512,512,(x,w,h)=>{x.scale(.5,.5);w*=2;h*=2;if(e){x.fillStyle='#000';x.fillRect(0,0,w,h)}else{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#6a35ff');q.addColorStop(.6,'#7f3dff');q.addColorStop(1,'#4a1fd0');x.fillStyle=q;x.fillRect(0,0,w,h)}x.fillStyle=LIME;x.fillRect(0,h-62,w,34);x.fillRect(24,0,20,h);x.fillRect(w-44,0,20,h);x.lineJoin='round';x.lineWidth=26;x.strokeStyle=LIME;x.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;x.lineTo(512+Math.cos(a)*175,470+Math.sin(a)*175)}x.closePath();x.stroke();x.font='900 230px '+K.FONT;x.textAlign='center';x.textBaseline='middle';x.fillText('H',512,482)});
/* chữ H chỉ hiện ở mặt ngoài */
const cape=new T.Mesh(cg,new T.MeshStandardMaterial({map:art(0),emissiveMap:art(1),emissive:0xffffff,emissiveIntensity:.5,side:2,roughness:.45}));cape.castShadow=true;cape.receiveShadow=true;cape.frustumCulled=false;s.add(cape);
const tv=new V(),inv=new T.Matrix4();function pins(){up.updateWorldMatrix(true,false);for(let i=0;i<=NX;i++){tv.copy(rest[i]);tv.y-=.66;tv.applyMatrix4(up.matrixWorld);pos.set([tv.x,tv.y,tv.z],i*3);prv.set([tv.x,tv.y,tv.z],i*3)}}
g.rotation.y=Math.PI;g.updateMatrixWorld(true);rest.forEach((p,i)=>{tv.copy(p).applyMatrix4(g.matrixWorld);pos.set([tv.x,tv.y,tv.z],i*3);prv.set([tv.x,tv.y,tv.z],i*3)});
let gust=0;const iv=new Float32Array(16),mv=new Float32Array(16);
function cloth(dt,t){const by=g.rotation.y,bx=-Math.sin(by),bz=-Math.cos(by),gs=.75+.45*Math.sin(t*.9)+.3*Math.sin(t*2.3+1)+gust;pins();inv.copy(up.matrixWorld).invert();const f=dt*dt*2.2,p3=n1*3,N3=cnt*3;
 for(let a=p3;a<N3;a+=3){const i=a/3,v=((i/n1)|0)/NY,u=(i%n1)/NX,fl=Math.sin(t*5.2-v*6+u*4)*.9+Math.sin(t*8.1-v*9-u*7)*.45,q=1.7*gs+fl*v,x=pos[a],y=pos[a+1],z=pos[a+2];pos[a]+=(x-prv[a])*.955+(bx*q-1.5*gs*v)*f;pos[a+1]+=(y-prv[a+1])*.955+(-3.4+Math.max(0,gust)*v*2.2)*f;pos[a+2]+=(z-prv[a+2])*.955+bz*q*f;prv[a]=x;prv[a+1]=y;prv[a+2]=z}
 for(let k=0;k<5;k++)for(let i=0;i<LN;i++){const A=A2[i*2],C=A2[i*2+1],dx=pos[C]-pos[A],dy=pos[C+1]-pos[A+1],dz=pos[C+2]-pos[A+2],d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,q=(d-F2[i*2])/d*.5*F2[i*2+1],ka=A<p3?0:1,kb=A<p3?2:1;pos[A]+=dx*q*ka;pos[A+1]+=dy*q*ka;pos[A+2]+=dz*q*ka;pos[C]-=dx*q*kb;pos[C+1]-=dy*q*kb;pos[C+2]-=dz*q*kb}
 iv.set(inv.elements);mv.set(up.matrixWorld.elements);for(let a=p3;a<N3;a+=3){const X=pos[a],Y=pos[a+1],Z=pos[a+2];let x=iv[0]*X+iv[4]*Y+iv[8]*Z+iv[12],y=iv[1]*X+iv[5]*Y+iv[9]*Z+iv[13],z=iv[2]*X+iv[6]*Y+iv[10]*Z+iv[14],h=0;if(y<.62&&y>-.7){const d=x*x/.1296+z*z/.04;if(d<1){const q=1/Math.sqrt(d||1e-4);x*=q;z*=q;h=1}if(x<.52&&x>-.52&&z>-.17&&z<.25){z=-.17;h=1}}if(h){pos[a]=mv[0]*x+mv[4]*y+mv[8]*z+mv[12];pos[a+1]=mv[1]*x+mv[5]*y+mv[9]*z+mv[13];pos[a+2]=mv[2]*x+mv[6]*y+mv[10]*z+mv[14]}if(pos[a+1]<.02){pos[a+1]=.02;prv[a]=pos[a]-(pos[a]-prv[a])*.4;prv[a+2]=pos[a+2]-(pos[a+2]-prv[a+2])*.4}}}
/* pháp tuyến lấy từ hàng xóm trên lưới, nhẹ hơn computeVertexNormals */
function skin(){for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const a=(j*n1+i)*3,l=(j*n1+Math.max(0,i-1))*3,r2=(j*n1+Math.min(NX,i+1))*3,u=(Math.max(0,j-1)*n1+i)*3,d=(Math.min(NY,j+1)*n1+i)*3,ax=pos[r2]-pos[l],ay=pos[r2+1]-pos[l+1],az=pos[r2+2]-pos[l+2],bx=pos[u]-pos[d],by=pos[u+1]-pos[d+1],bz=pos[u+2]-pos[d+2];nor[a]=ay*bz-az*by;nor[a+1]=az*bx-ax*bz;nor[a+2]=ax*by-ay*bx}pa.needsUpdate=na.needsUpdate=true}
/* ----- tư thế: hướng bắp tay và cẳng tay trong hệ trục thân ----- */
const pose=(uL,fL,uR,fR,x={})=>({uL,fL,uR,fR,...x});
const PO={idle:t=>pose([-.2+Math.sin(t*1.5)*.02,-1,.03],[-.1,-1,.16],[.2,-1,.03+Math.sin(t*1.5)*.02],[.1,-1,.16]),
 wave:t=>pose([-.24,-1,0],[-.1,-1,.2],[.8,.62,.12],[.28+Math.sin(t*9)*.42,1,.12],{hz:-.05}),
 cross:t=>pose([.2,-.84,.52],[.96,.2,.2],[-.2,-.97,.36],[-.97,.12,.34],{len:1.42,back:-.13}),
 cheer:t=>pose([-.5,.86,.1],[-.1,1,.1],[.5,.86,.1],[.1,1,.1]),
 love:t=>pose([-.52,-.45,.62],[.62,.5,.42],[.52,-.45,.62],[-.62,.5,.42],{len:1.05}),
 dizzy:t=>pose([-.95,-.2+Math.sin(t*9)*.3,.1],[-1,.2,.1],[.95,-.2-Math.sin(t*9)*.3,.1],[1,.2,.1])};
const q1=new Q(),q2=new Q(),qi=new Q(),d1=new V();
/* lò xo chia bước cố định: cùng một cảm giác ở 30, 60 hay 144 khung/giây */
const SP=1/120,spr=(o,tg,k,c,n)=>{for(let i=0;i<n;i++){o.v+=((tg-o.x)*k-o.v*c)*SP;o.x+=o.v*SP}return o.x},S1=x=>({x,v:0});
const arm=[0,1,2,3,4,5,6,7,8,9,10,11].map(()=>S1(0)),cp0=PO.idle(0);['uL','fL','uR','fR'].forEach((k,a)=>{const d=new V(...cp0[k]).normalize();arm[a*3].x=d.x;arm[a*3+1].x=d.y;arm[a*3+2].x=d.z});
const setArm=(k,o)=>{d1.set(arm[o].x,arm[o+1].x,arm[o+2].x).normalize();q1.setFromUnitVectors(DN,d1);qi.copy(q1).invert();d1.set(arm[o+3].x,arm[o+4].x,arm[o+5].x).normalize().applyQuaternion(qi);q2.setFromUnitVectors(DN,d1);P[k].quaternion.copy(q1);P[k+'F'].quaternion.copy(q2)};
let act=null,at=0,hover=0,t=0,mx=0,my=0,seen=-99,face='',sub=0,peek=7,pk=0,onland=null,landed=0,led=0;
const hx=S1(0),hy=S1(0),ln=S1(1),bk=S1(0),sqz=S1(0),tilt=S1(0);
/* xoay người theo đường thời gian: lấy đà, quất nhanh, quá đà rồi về. Không phụ thuộc số khung hình */
const TD=.62;let yaw=Math.PI,ya=Math.PI,yb=Math.PI,yt=9,rate=0;
const turnE=p=>p<.16?-.055*Math.sin(p/.16*Math.PI/2):p<.62?(q=>-.055+(1.115)*(q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2))((p-.16)/.46):1+.06*Math.cos((p-.62)/.38*Math.PI*1.5)*(1-(p-.62)/.38);
const go=to=>{if(Math.abs(to-yb)<.01)return;ya=yaw;yb=to;yt=0};
const DUR={boast:4.1,flip:2,love:2.8,dizzy:2.6};
const FC={happy:E.face('happy'),blink:E.face('blink'),l0:K.laugh(0),l1:K.laugh(1),dizzy:K.dizzy()};
const setFace=f=>{if(face===f)return;face=f;P.face.material=FC[f]};setFace('happy');
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
function upd(dt){t+=dt;at+=dt;yt+=dt;sub+=dt;const n=Math.min(8,Math.floor(sub/SP));sub=n===8?0:sub-n*SP;if(act&&at>DUR[act])act=null;const F=act||hover;
 /* lúc rảnh thỉnh thoảng ngoái lại nhìn */
 if(!F&&t>peek){pk=t;peek=t+8+Math.sin(t*7)*2}const pe=!F&&t-pk<2.1&&pk;go(F?0:pe?Math.PI-.85:Math.PI);
 const p=Math.min(1,yt/TD),y0=yaw;yaw=ya+(yb-ya)*turnE(p);const big=Math.abs(yb-ya)>1.5,mid=p<1&&big?Math.sin(Math.min(1,Math.max(0,(p-.14)/.5))*Math.PI):0;rate+=((dt?(yaw-y0)/dt:0)-rate)*Math.min(1,dt*22);
 let jy=mid*.13,spin=0,sq=0;if(p<.16&&big)sq=.1*Math.sin(p/.16*Math.PI/2);else if(p>.64&&p<1&&big)sq=.11*Math.sin((p-.64)/.36*Math.PI)*(1-p)*2.2;
 if(p>.64&&big&&!landed){landed=1;sqz.v+=1.4;onland&&act!=='flip'&&onland(.6)}if(p<.5)landed=0;
 if(act==='flip'){const c0=.24,air=.92,k=(at-c0)/air;if(k<0)sq+=.2*Math.sin(at/c0*Math.PI/2);else if(k<1){const h=4*k*(1-k);jy=h*.98;spin=ease(k*1.04)*Math.PI*2;sq-=.09*Math.abs(1-2*k);led=0}else{if(!led){led=1;sqz.v+=4.2;onland&&onland(1)}}}
 if(act==='boast'&&at>.62&&!led){led=1;sqz.v+=1.9;onland&&onland(1)}if(!act||at<.1)led=0;if(act==='love')jy=Math.abs(Math.sin(at*7))*.1;
 spr(sqz,0,420,19,n);sq+=sqz.x;g.rotation.y=yaw+spin;g.position.y=jy;const st=Math.min(1,Math.abs(rate)/7)*(big?1:.5),w=Math.sin(yt*21)*.55*st;P.legL.rotation.x=w+(act==='flip'&&jy>.25?-.75:0);P.legR.rotation.x=-w+(act==='flip'&&jy>.25?.45:0);P.legL.position.y=.66+Math.max(0,w)*.12;P.legR.position.y=.66+Math.max(0,-w)*.12;
 g.scale.set(SC*(1+sq*.45),SC*(1-sq*.75),SC*(1+sq*.45));
 const nm=act==='boast'?(at<.6?'idle':'cross'):act==='flip'?(at<.24?'idle':'cheer'):act||(hover&&p>.45?'wave':pe&&t-pk>.5?'wave':'idle'),po=PO[nm](t);
 /* tay văng ra theo lực quay rồi mới vào tư thế */
 const fly=Math.min(1,Math.abs(rate+(spin?7:0))/9)*(nm==='idle'?.75:.3);const T0=[po.uL,po.fL,po.uR,po.fR];for(let a=0;a<4;a++){const L=1/Math.hypot(...T0[a]),s2=a<2?-1:1;for(let i=0;i<3;i++)spr(arm[a*3+i],T0[a][i]*L+(i===0?s2*fly:i===1?fly*.55:0),act==='boast'?250:190,act==='boast'?19:16,n)}setArm('armL',0);setArm('armR',6);spr(ln,po.len||1,220,20,n);P.armLF.scale.y=P.armRF.scale.y=Math.max(.8,ln.x);
 /* thở, đổi trọng tâm, ngả theo đà quay, cười rung vai */
 const br=Math.sin(t*2.1),lg=act==='boast'&&at>.8&&at<3.7?1:0,am=lg?1:0;spr(bk,(po.back||0)*(1+am*.25*Math.sin(t*5))-(act==='flip'&&at<.24?-.25:0),200,17,n);spr(tilt,Math.max(-.2,Math.min(.2,-rate*.022))+(act==='dizzy'?Math.sin(at*7)*.14:0),150,12,n);
 up.rotation.x=bk.x;up.rotation.z=Math.sin(t*1.05)*.018+tilt.x;up.position.y=.66+br*.007+lg*Math.abs(Math.sin(t*12))*.03;up.scale.set(1+br*.006,1+br*.004,1+br*.012);
 /* đầu đi trước thân một nhịp */
 const lv=t-seen<5,lx=lv?mx:Math.sin(t*.45)*.55+Math.sin(t*.17)*.3,ly=lv?my:Math.sin(t*.31)*.25,sg=Math.cos(yaw)>0?1:-1,bz=act==='boast'||act==='flip';const lead=p<.6&&big?Math.max(-.7,Math.min(.7,(yb-yaw)*.45)):0;
 spr(hx,(bz?0:pe?.75*Math.sign(yb-Math.PI||-1):lx*(sg>0?.75:1)*sg)+lead,150,17,n);spr(hy,(act==='boast'&&at>.6?-.22:act==='boast'?.12:0)+(pe?0:ly*.3),150,17,n);P.head.rotation.set(hy.x+lg*Math.sin(t*24)*.05+br*.012,hx.x,-(po.hz||0)-tilt.x*.7+Math.sin(t*.8)*.02+(act==='dizzy'?Math.sin(at*7+1)*.25:0));P.head.position.y=HY-sq*.05;
 P.face.rotation.y=sg>0?Math.max(-.12,Math.min(.12,mx*.14)):0;P.face.position.y=sg>0?-my*.012:0;
 setFace(act==='boast'&&at>.6?(lg&&Math.sin(t*24)>0?'l1':'l0'):act==='love'||act==='flip'&&at>.2?'l1':act==='dizzy'?'dizzy':(t%3.7<.12)?'blink':'happy');
 cr.visible=act==='boast'&&at>.7;if(cr.visible){const q=Math.min(1,(at-.7)/.36),b=q*q,e=at-1.06,z=e>0?Math.abs(Math.sin(e*9))*Math.exp(-e*4)*.16:0;cr.position.set(0,.485+(1-b)*1.6+z,0);cr.rotation.set(0,at*1.2,.1)}
 gust+=((act==='boast'?.9:act==='flip'?1.6:Math.min(1.1,Math.abs(rate)*.1))-gust)*Math.min(1,dt*4)}
const HY=P.head.position.y;
/* ----- mức đồ họa: 0 đủ, 1 vừa, 2 nhẹ, 3 rất nhẹ ----- */
let tier=0,fr=0,acc=0,q0=1;const blob=me(new T.PlaneGeometry(1.7,1.1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:cv(128,128,c=>{const q=c.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(10,4,40,.62)');q.addColorStop(1,'rgba(10,4,40,0)');c.fillStyle=q;c.fillRect(0,0,128,128)})}),s,0,.006,0);blob.rotation.x=-Math.PI/2;blob.castShadow=false;blob.visible=false;
const lamb=new Map(),KI=key.intensity;
/* đổi mức hai chiều: lên lại được khi máy rảnh */
function setTier(n){if(n===tier)return;const was=tier>=2,lo=n>=2;tier=n;if(was!==lo){key.castShadow=!lo;r.shadowMap.enabled=!lo;fl.visible=!lo;blob.visible=lo;key.intensity=lo?KI*.85:KI;s.traverse(o=>{if(!o.isMesh)return;if(lo){if(!o.material.isMeshStandardMaterial)return;const a=o.material;let m=lamb.get(a);if(!m){m=new T.MeshLambertMaterial({color:a.color,map:a.map,emissive:a.emissive,emissiveMap:a.emissiveMap,emissiveIntensity:a.emissiveIntensity,vertexColors:a.vertexColors,side:a.side});lamb.set(a,m)}o.userData.hi=[a,o.castShadow];o.material=m;o.castShadow=false}else if(o.userData.hi){[o.material,o.castShadow]=o.userData.hi;delete o.userData.hi}});r.shadowMap.needsUpdate=true}size()}
const DPR=[1.5,1.15,.95,.7];
function step(dt){dt=Math.min(.06,dt);upd(dt);acc=Math.min(.034,acc+dt);let k=0;while(acc>=1/60&&k<2){cloth(1/60,t);acc-=1/60;k++}if(k)skin();if(blob.visible){const h=1-g.position.y*.55;blob.scale.set(h,h,1);blob.material.opacity=h}}
r.shadowMap.autoUpdate=false;
function size(q){if(q)q0=q;const w=Math.max(2,canvas.clientWidth),h=Math.max(2,canvas.clientHeight);r.setPixelRatio(Math.min(q0,DPR[tier]));r.setSize(w,h,false);const FW=w/CROP[2],FH=h/CROP[3];c.aspect=FW/FH;c.setViewOffset(FW,FH,FW*CROP[0],FH*CROP[1],w,h);c.updateProjectionMatrix()}
const render=()=>{if(tier<2&&(tier===0||!(fr++&1)))r.shadowMap.needsUpdate=true;r.render(s,c)};
/* dịch shader và nạp mọi khuôn mặt từ đầu để lần xoay đầu tiên không khựng */
function warm(){cr.visible=true;for(const k in FC){r.initTexture(FC[k].map)}const m0=P.face.material;for(const k in FC){P.face.material=FC[k];r.compile(s,c)}P.face.material=m0;r.shadowMap.needsUpdate=true;r.render(s,c);cr.visible=false}
for(let i=0;i<70;i++){upd(1/60);cloth(1/60,t)}skin();
return{CROP,step,size,render,warm,r,setTier,get tier(){return tier},set onland(f){onland=f},point(x,y){mx=Math.max(-1,Math.min(1,x));my=Math.max(-1,Math.min(1,y));seen=t},hover:v=>{hover=v?1:0},play(n){act=n;at=0;led=0;if(n==='boast')seen=-99},busy:()=>act,DUR,
 still(n){act=n||null;const to=n==='boast'?1.6:.9;at=to-.8;yb=(act||hover)?0:Math.PI;ya=yaw=yb;yt=9;peek=t+99;for(let i=0;i<48;i++){upd(1/60);cloth(1/60,t)}skin();r.shadowMap.needsUpdate=true;r.render(s,c);if(n)act=null},
 shot(){return canvas.toDataURL('image/png')}}};
