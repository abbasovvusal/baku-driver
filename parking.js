/* AZPARKING: yol kənarında ödənişli dayanacaq cibləri, zona lövhələri və dayanmış maşınlar.
   Qiymətlər və saatlar: Nazirlər Kabinetinin 25.06.2023, 213 nömrəli qərarı (mərkəz 1,00; I 0,70; II 0,40; III 0,30 ₼/saat; 22:00-07:00 və bazar günü pulsuz).
   Zonaların sərhədi və doluluq faizləri təxminidir. */
window.PARKING=K=>{
const {T,G,FL,hyp,clamp,lerp,cv,tex}=K;
const P=13.4,ISL=1.6,BL=(P-ISL)/2,OUT=2.2;/* ada (ağac/fənər) + 2 yer; yerin eni bordürdən 2,2 m */
const hash=(a,b)=>{const t=Math.sin(a*12.9898+b*78.233)*43758.5453;return t-Math.floor(t)};
/* avtobus zolağı, tramvay və ya yüksək sürət olan yollarda kənarda dayanmaq olmaz */
const okRoad=r=>!r.ru&&!r.ring&&!K.BUS(r)&&r.w>=6&&r.w<=23&&!/yolu$|şossesi|körpü|tunel/i.test(r.name||'');
const ZN=[['Mərkəz','1.00'],['Zona I','0.70'],['Zona II','0.40'],['Zona III','0.30']];
const zone=(x,z)=>K.inOZ(x,z)?0:(d=>d<2000?1:d<3600?2:3)(hyp(x-K.C0.x,z-K.C0.z));
/* saat üzrə doluluq: mərkəz iş saatlarında dolu, axşam seyrəlir; yaşayış yerlərində gecə dolu olur */
const OC=[[[0,.5],[6,.45],[8,.62],[10,.93],[13,.95],[18,.94],[20,.84],[22,.68],[24,.5]],
 [[0,.7],[6,.68],[8,.66],[10,.84],[13,.86],[18,.86],[20,.82],[22,.76],[24,.7]],
 [[0,.8],[6,.8],[8,.62],[10,.56],[13,.56],[18,.68],[20,.78],[22,.8],[24,.8]],
 [[0,.66],[6,.66],[8,.48],[10,.4],[13,.4],[18,.52],[20,.62],[22,.66],[24,.66]]];
const occ=(z,h)=>{const L=OC[z];for(let i=1;i<L.length;i++)if(h<=L[i][0]){const a=L[i-1],b=L[i];return lerp(a[1],b[1],(h-a[0])/(b[0]-a[0]))}return L[0][1]};
const bays=[],cell=new Map,CS=40,key=(x,z)=>Math.floor(x/CS)*4096+Math.floor(z/CS);

/* ---- yerlərin düzülüşü və çəkilişi ---- */
const layout=()=>{
 const N=K.nodeE,pave=new FL,o={},byRoad=new Map;for(const e of K.edges){if(!byRoad.has(e.road))byRoad.set(e.road,[]);byRoad.get(e.road).push(e)}
 /* zona lövhələri: mavi P, altında Azparking zonası və qiymət */
 const st=tex(cv(512,256,g=>{ZN.forEach(([n,p],i)=>{const x=i*128;g.fillStyle='#1257b0';g.fillRect(x,0,128,128);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(x+6,6,116,116);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='900 100px Arial,sans-serif';g.fillText('P',x+64,70);
  g.fillStyle='#f6f7f8';g.fillRect(x,128,128,128);g.fillStyle='#1257b0';g.fillRect(x,128,128,32);g.fillStyle='#fff';g.font='800 21px Arial,sans-serif';g.fillText('AZPARKING',x+64,145);g.fillStyle='#14233a';g.font='800 23px Arial,sans-serif';g.fillText(n,x+64,176);g.font='800 30px Arial,sans-serif';g.fillText(p+' ₼',x+64,206);g.font='700 17px Arial,sans-serif';g.fillText('saat  07–22',x+64,236)})})),sm=new T.MeshLambertMaterial({map:st,vertexColors:true,side:2});
 for(let i=0;i<4;i++){const g=new G,q=(x0,y0,x1,y1,z,v0,v1,s)=>g.q([x0*s,y0,z],[x1*s,y0,z],[x1*s,y1,z],[x0*s,y1,z],0xffffff,[0,2,z-s],[i/4+.002,v0,(i+1)/4-.002,v0,(i+1)/4-.002,v1,i/4+.002,v1]);
  g.box(0,0,0,.07,2.95,.07,0x9aa1a8);for(let k=0;k<g.u.length;k+=2){g.u[k]=.01;g.u[k+1]=.05}q(-.3,2.3,.3,2.9,.05,.5,1,1);q(-.3,1.68,.3,2.28,.05,0,.5,1);const b0=g.u.length;g.box(0,1.68,.02,.6,1.22,.03,0x9aa1a8);for(let k=b0;k<g.u.length;k+=2){g.u[k]=.01;g.u[k+1]=.05}K.TY['azp'+i]={geo:g.geo(),m:sm}}
 K.roads.forEach((r,ri)=>{if(!okRoad(r))return;K.roadAt(r,0,o);const E=(byRoad.get(ri)||[]).map(e=>({e,s0:r.o.cum[r.pts.indexOf(r.pts.find(p=>p.x==e.pts[0].x&&p.z==e.pts[0].z))]||0}));
  for(const sd of[-1,1]){let run=0,lastSign=-1e9;for(let k=0;12+k*P+P<r.len;k++)for(let j=0;j<2;j++){const s=12+k*P+ISL/2+BL*(j+.5);let e=null;for(const q of E)if(s>=q.s0&&s<=q.s0+q.e.len)e=q;let ok=!!e;
    if(ok){const es=s-e.s0,lim=(kk,d)=>{const J=(K.JT[kk]||[]).find(q=>q.e===e.e&&q.d===d),w=N[kk].length>2?Math.max(...N[kk].map(a=>a[0].half))+10.5:N[kk].length<2?6:3;return Math.max(w,J?J.t+8:0)};if(es<lim(e.e.a,1)+BL/2||e.e.len-es<lim(e.e.b,-1)+BL/2)ok=false}
    K.roadAt(r,s,o);const fx=o.fx,fz=o.fz,rx=-fz*sd,rz=fx*sd,h=r.w/2,at=(u,v)=>[o.x+rx*u+fx*v,o.z+rz*u+fz*v];
    if(ok)for(const v of[-BL/2,0,BL/2]){for(const u of[h+.4,h+OUT+.5]){const [x,z]=at(u,v),n=K.near(x,z,1);if(!n||n.s.road!==ri&&n.e<4||n.e<u-h-.35||K.inJ(x,z)||!K.onLand(x,z)){ok=false;break}}if(!ok)break}
    if(ok&&(K.inGS(...at(h+1,0),14)||K.trackD(...at(h+1,0))<2.5||K.menuClear(...at(h+1,0))))ok=false;
    if(ok)for(const v of[-2,0,2])if(K.hit(...at(h+1.05,v),.95)){ok=false;break}
    const hs=hash(ri*7.3+k*3.1+j,sd*5.7+s*.01);/* həyət girişləri boş qalır */if(ok&&hash(ri+k*1.7,sd*3.3)<.07)ok=false;
    if(!ok){run=0;continue}
    const [x,z]=at(h+1.02,0),dis=run==0&&hs<.16,b={x,z,e:e.e,d:sd,s:sd>0?s-e.s0:e.e.len-(s-e.s0),h:Math.atan2(fx*sd,fz*sd),f:[fx*sd,fz*sd],r:[rx,rz],zn:zone(x,z),hs,hr:hash(ri*3.7,1.3),dis,id:bays.length,st:0,slot:null};bays.push(b);const c=key(x,z);if(!cell.has(c))cell.set(c,[]);cell.get(c).push(b);
    /* asfalt və ağ xətlər: yolun kənar xəttinin üstünü örtür, xaricində bordür */
    const A=K.roadAt(r,s-BL/2,{}),B=K.roadAt(r,s+BL/2,{}),pt=(q,u)=>[q.x-q.fz*sd*u,q.z+q.fx*sd*u],u0=dis?.5:0,p0=pt(A,h-.34),p1=pt(A,h+OUT+.12),p2=pt(B,h+OUT+.12),p3=pt(B,h-.34);pave.tri(p0,p1,p2,[u0,0],[u0+.5,0],[u0+.5,1]);pave.tri(p0,p2,p3,[u0,0],[u0+.5,1],[u0,1]);
    /* lövhə: hər cərgənin əvvəlində, uzun cərgədə ~80 m-dən bir, gələn sürücüyə baxır */
    if(run==0&&Math.abs(s-lastSign)>45||run&&Math.abs(s-lastSign)>80){const v=(j?BL/2+ISL/2:-BL/2-ISL/2)*1,[sx,sz]=at(h+1.75,v),n=K.near(sx,sz,1);if(n&&n.e>1.2&&!K.inJ(sx,sz)&&!K.hit(sx,sz,.25)){K.prop('azp'+b.zn,sx,sz,b.h+Math.PI,{r:.12,m:.12,brk:3.2,pole:1,kind:'metal'});lastSign=s}}
    run++}}});
 const t=tex(cv(512,256,(g,a,b)=>{for(let q=0;q<2;q++){const x=q*256,px=u=>u/(OUT+.46)*256;g.fillStyle='#56535b';g.fillRect(x,0,256,b);for(let i=0;i<5200;i++){g.fillStyle=Math.random()<.5?'#ffffff0d':'#0000001f';g.fillRect(x+Math.random()*254,Math.random()*b,2,2)}
   /* yağ ləkəsi */const og=g.createRadialGradient(x+px(1.4),b*.62,2,x+px(1.4),b*.62,34);og.addColorStop(0,'#00000059');og.addColorStop(1,'#0000');g.fillStyle=og;g.fillRect(x+30,b*.62-40,200,80);
   if(q){g.fillStyle='#1f5fb4';g.fillRect(x+px(.55),b*.05,px(1.72),b*.9);g.strokeStyle=g.fillStyle='#f3f3ee';g.save();g.translate(x+px(1.4),b*.5);g.scale(1,b/256*256/BL/(256/(OUT+.46)));g.rotate(Math.PI/2);g.lineWidth=9;g.beginPath();g.arc(-6,-34,9,0,7);g.fill();g.beginPath();g.moveTo(-6,-22);g.lineTo(-4,8);g.lineTo(20,8);g.lineTo(30,34);g.stroke();g.beginPath();g.arc(-2,16,24,.5,3.9);g.stroke();g.restore()}
   g.fillStyle='#efece4';g.fillRect(x+px(.34),0,px(.13),b);const w=.12/BL*b/2;g.fillRect(x+px(.34),0,px(OUT-.1),w);g.fillRect(x+px(.34),b-w,px(OUT-.1),w);
   g.fillStyle='#a39a8b';g.fillRect(x+256-px(.2),0,px(.2),b);g.fillStyle='#00000040';g.fillRect(x+256-px(.24),0,px(.05),b)}}));t.wrapS=T.ClampToEdgeWrapping;
 if(pave.p.length){const m=new T.MeshStandardMaterial({map:t,side:2,roughness:.9,metalness:0,envMapIntensity:.22});K.ROADM.push(m);K.flat(pave.geo(),m,-14.9)}
 return bays.length};

/* ---- uzaq model: real 3D modelin proyeksiyasından ~450 üçbucaqlı surət ---- */
const LODS={},W_=512,H_=256;
const lodMk=(k,parts,GL0)=>{/* parts: [{geo,map,kind}] */
 let x1=0,y1=0,z0=1e9,z1=-1e9;for(const p of parts){const a=p.geo.attributes.position;for(let i=0;i<a.count;i++){x1=Math.max(x1,Math.abs(a.getX(i)));y1=Math.max(y1,a.getY(i));z0=Math.min(z0,a.getZ(i));z1=Math.max(z1,a.getZ(i))}}
 const NX=24,NZ=72,top=new Float32Array(NX*NZ).fill(-1),L=z1-z0;
 for(const p of parts){const a=p.geo.attributes.position,I=p.geo.index,n=I?I.count:a.count;for(let t=0;t<n;t+=3){const v=[0,1,2].map(j=>{const i=I?I.getX(t+j):t+j;return[Math.abs(a.getX(i))/x1*(NX-1),(a.getZ(i)-z0)/L*(NZ-1),a.getY(i)]}),[A,B,C]=v,D=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]),put=(x,z,y)=>{const i=z*NX+x;if(y>top[i])top[i]=y};
   for(const q of v)put(Math.round(q[0]),Math.round(q[1]),q[2]);if(Math.abs(D)<1e-6)continue;
   for(let z=Math.ceil(Math.min(A[1],B[1],C[1]));z<=Math.max(A[1],B[1],C[1]);z++)for(let x=Math.ceil(Math.min(A[0],B[0],C[0]));x<=Math.max(A[0],B[0],C[0]);x++){const u=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(z-C[1]))/D,w=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(z-C[1]))/D;if(u>=-.001&&w>=-.001&&u+w<=1.001)put(x,z,u*A[2]+w*B[2]+(1-u-w)*C[2])}}}
 /* en kəsiklər */const ST=18,R=[0,.4,.62,.78,.92],pos=[],uv=[],rows=[];
 for(let i=0;i<ST;i++){const t=i/(ST-1),zi=Math.round(t*(NZ-1)),z=z0+t*L;let e=NX-1;while(e>3&&top[zi*NX+e]<.12)e--;const w=(e/(NX-1))*x1;rows.push({z,w,y:R.map(f=>Math.max(.3,top[zi*NX+Math.round(f*e)]))})}
 const S=[0,.5,1,1],vS=y=>.5+y/y1*.5,uZ=z=>(z-z0)/L,vT=x=>(x/x1*.5+.5)*.5;/* yan: üst yarı; tavan: aşağı sol; qabaq/arxa: aşağı sağ */
 const tri=(a,b,c)=>{for(const q of[a,b,c]){pos.push(q[0],q[1],q[2]);uv.push(q[3],q[4])}};
 for(let i=0;i<ST-1;i++){const a=rows[i],b=rows[i+1];for(const s of[-1,1]){const pr=q=>[...R.map((f,j)=>[f*q.w*s,q.y[j],q.z]),[q.w*s,Math.min(q.y[4]-.02,Math.max(.62,q.y[4]*.62)),q.z],[q.w*.985*s,0,q.z]],A=pr(a),B=pr(b);
   for(let j=0;j<6;j++){const side=j>=4||Math.abs(A[j][1]-A[j+1][1])+Math.abs(B[j][1]-B[j+1][1])>1.4*(Math.abs(A[j][0]-A[j+1][0])+Math.abs(B[j][0]-B[j+1][0])),m=p=>[...p,side?uZ(p[2]):uZ(p[2])*.5,side?vS(p[1]):vT(p[0])],p=[A[j],A[j+1],B[j+1],B[j]].map(m);if(s>0){tri(p[0],p[2],p[1]);tri(p[0],p[3],p[2])}else{tri(p[0],p[1],p[2]);tri(p[0],p[2],p[3])}}}}
 for(const [q,f] of[[rows[0],0],[rows[ST-1],1]]){const E=[];for(const s of[-1,1])for(let j=0;j<R.length;j++)E.push([R[j]*q.w*s,q.y[j]]);E.sort((a,b)=>a[0]-b[0]);E.unshift([-q.w,.35]);E.push([q.w,.35]);const m=p=>[p[0],p[1],q.z,.5+(f*.5+(p[0]/x1*.5+.5)*.5)*.5,p[1]/y1*.5];for(let i=1;i<E.length;i++){const a=m(E[i-1]),b=m(E[i]),c=m([E[i][0],.05]),d=m([E[i-1][0],.05]);if(f){tri(d,c,b);tri(d,b,a)}else{tri(c,d,a);tri(c,a,b)}}}
 const geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
 {/* yumşaq normal: eyni nöqtədəki üzlərin ortası */const N=geo.attributes.normal,m=new Map;for(let i=0;i<N.count;i++){const q=pos.slice(i*3,i*3+3).map(v=>v.toFixed(2)).join();let e=m.get(q);if(!e)m.set(q,e=[0,0,0]);e[0]+=N.getX(i);e[1]+=N.getY(i);e[2]+=N.getZ(i)}for(let i=0;i<N.count;i++){const e=m.get(pos.slice(i*3,i*3+3).map(v=>v.toFixed(2)).join()),l=hyp(...e)||1;N.setXYZ(i,e[0]/l,e[1]/l,e[2]/l)}}
 geo.computeBoundingSphere();
 /* atlas: rəng; alfa 0 boş, ~.5 adi, 1 boya */
 const sc=new T.Scene;for(const p of parts){const m=new T.ShaderMaterial({side:2,uniforms:{tx:{value:p.map||null}},vertexShader:`${p.map?'':'attribute vec3 color;'}varying vec2 u;varying vec3 c;varying vec3 n;void main(){u=uv;c=${p.map?'vec3(1.)':'color'};n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 u;varying vec3 c;uniform sampler2D tx;void main(){${p.map?`vec4 t=texture2D(tx,u);${GL0?`float l=dot(t.rgb,vec3(.2126,.7152,.0722));vec3 k=mix(sqrt(t.rgb),vec3(clamp(mix(1.,l/${GL0.toFixed(4)},.6),.2,1.9)/1.9),step(.5,t.a));gl_FragColor=vec4(k,t.a>.5?1.:.5);`:'gl_FragColor=vec4(sqrt(t.rgb),.5);'}`:p.kind=='paint'?'gl_FragColor=vec4(vec3(1./1.9),1.);':p.kind=='glass'?'gl_FragColor=vec4(.17,.2,.24,.5);':'gl_FragColor=vec4(sqrt(c),.5);'}}`});const q=new T.Mesh(p.geo,m);q.frustumCulled=false;sc.add(q)}
 const rt=new T.WebGLRenderTarget(W_,H_,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),ren=K.ren,o={rt:ren.getRenderTarget(),c:ren.getClearColor(new T.Color),a:ren.getClearAlpha(),ac:ren.autoClear,sh:ren.shadowMap.autoUpdate};ren.shadowMap.autoUpdate=false;ren.setClearColor(0x15161a,0);ren.setRenderTarget(rt);ren.clear();ren.autoClear=false;
 const view=(x,y,w,h,l,r,b,t,ex,ey,ez,up)=>{const c=new T.OrthographicCamera(l,r,t,b,.1,60);c.position.set(ex,ey,ez);c.up.set(...up);c.lookAt(ex?0:0,ex||ez?ey:0,ey>9?0:0);c.updateMatrixWorld();rt.viewport.set(x,y,w,h);rt.scissor.set(x,y,w,h);rt.scissorTest=true;ren.setRenderTarget(rt);ren.render(sc,c)};
 /* yan (−x tərəfdən: ekranın sağı +z) */view(0,128,512,128,z0,z1,0,y1,-20,0,0,[0,1,0]);
 /* üst: ekranın sağı +z, yuxarısı +x */view(0,0,256,128,z0,z1,-x1,x1,0,20,0,[1,0,0]);
 /* arxa (−z-dən baxış x-i çevirir; model simmetrikdir) və qabaq */view(256,0,128,128,-x1,x1,0,y1,0,0,-20,[0,1,0]);view(384,0,128,128,-x1,x1,0,y1,0,0,20,[0,1,0]);
 ren.setRenderTarget(o.rt);ren.setClearColor(o.c,o.a);ren.autoClear=o.ac;ren.shadowMap.autoUpdate=o.sh;sc.traverse(q=>q.material&&q.material.dispose());
 const mt=new T.MeshStandardMaterial({map:rt.texture,roughness:.34,metalness:.25,envMapIntensity:1.15,alphaTest:.2,side:2});mt.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec4 t_=texture2D(map,vUv);diffuseColor.a=t_.a;float p_=smoothstep(.7,.85,t_.a);vec3 k_=vec3(1.);
#ifdef USE_INSTANCING_COLOR
k_=vColor;
#endif
diffuseColor.rgb=mix(t_.rgb*t_.rgb,t_.rgb*1.9*k_,p_);`).replace('#include <color_fragment>','')};mt.customProgramCacheKey=()=>'azpl';
 const m=new T.InstancedMesh(geo,mt,220);m.frustumCulled=false;m.count=0;m.setColorAt(0,new T.Color(1,1,1));m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=!K.touch;m.receiveShadow=true;K.scene.add(m);return LODS[k]={m,n:0,gl:!!GL0,tri:pos.length/9}};

/* ---- dayanmış maşınlar ---- */
let D=null,sao=null,act=[],lx=1e9,lz=1e9,lh=0,lt=0,q0=0;const dm=new T.Object3D,cA=new T.Color,cB=new T.Color;
/* model bölgüsü: şəhər trafikindəki kimi */const MIX=[['sedan',.13,0],['bsed',.07,0],['kupe',.05,0],['mini',.06,5],['x_uni',.08,0],['x_ail',.09,0],['x_rod',.02,0],['suv',.09,2],['x_ksuv',.09,2],['x_bsuv',.08,2],['x_dus',.09,2],['x_seh',.05,5],['x_el',.04,5],['taksi',.03,3],['x_van',.02,7],['x_pik',.01,6]];
const pick=b=>{let q=hash(b.id*1.37,b.hr*9.1+b.gen*2.3);let m=MIX[0];for(const o of MIX){if((q-=o[1])<0){m=o;break}}const pc=D.PAINT[Math.floor(hash(b.id*2.11,4.7+b.gen)*D.PAINT.length)];b.gk=m[0];b.t=m[2];b.col=new T.Color(m[0]=='taksi'||m[0]=='bsed'?0xffffff:pc);b.dx=(hash(b.id,7.7)-.5)*.22;b.dz=(hash(b.id,8.8)-.5)*.7;b.da=(hash(b.id,9.9)-.5)*.045};
const lod=k=>{if(LODS[k])return LODS[k];if(D.XI[k])return D.XG[k]&&lodMk(k,D.XI[k].ms.map(q=>({geo:q.geometry,kind:Object.keys(D.xMat).find(n=>D.xMat[n]===q.material)||(q.material.clearcoat?'paint':'dark')})),0);if(D.GM[k])return lodMk(k,[{geo:D.GM[k].geo,map:D.GM[k].tx.map}],k=='taksi'?0:D.GL0[k]||0);return null};
const Rg=()=>K.touch?125:190,Dt=()=>K.touch?17:34;
const run=d=>{D=d;sao=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),D.aoMat,420);sao.frustumCulled=false;sao.renderOrder=-11;sao.count=0;sao.instanceMatrix.setUsage(T.DynamicDrawUsage);K.scene.add(sao)};
const cars=()=>D.tr.filter(c=>c.park);let slots=null;
const free=c=>{if(c.bay){c.bay.slot=null;c.bay=null}c.on=false};
const reset=()=>{for(const b of act)b.st=0;act=[];lx=1e9;if(slots)for(const c of slots)free(c);for(const k in LODS)LODS[k].m.count=0;if(sao)sao.count=0};
const bind=(c,b)=>{const S=D.SPEC[b.gk],T_=D.TT[b.t];c.bay=b;b.slot=c;Object.assign(c,{t:b.t,gk:b.gk,m:T_.m,hw:S?S.hw:T_.hw,hl:S?S.hl:T_.l/2,hw0:1,e:b.e,d:b.d,s:b.s,ln:0,off:b.e.half+1.02,co:b.e.half+1.02,nxt:null,tb:null,blk:0,bt:0,v:0,vm:0,h:b.ch,x:b.cx,z:b.cz,vx:0,vz:0,w:0,free:0,yl:0,on:true,wait:0,y:0,dk:0,gsl:0,haz:0,age:1});c.col.copy(b.col)};
/* hər kadr çağırılır; siyahı yalnız oyunçu 3 m gedəndə, kamera dönəndə və ya 0,5 s-dən bir yenilənir */
const step=(pl,cam,yaris,clock)=>{if(!D)return;if(yaris){if(lx<1e8)reset();return}slots=slots||cars();
 for(const c of slots)if(c.bay){const b=c.bay;if(!c.on){/* oyunçu mindi: yer boşaldı */b.st=-1;b.slot=null;c.bay=null;q0=1}else if(!b.mv&&(c.free>0||Math.abs(c.x-b.cx)+Math.abs(c.z-b.cz)>.05)){b.mv=1;q0=1}}
 const yaw=Math.atan2(cam.matrixWorld.elements[8],cam.matrixWorld.elements[10]);let dy=Math.abs(yaw-lh)%6.2832;dy=Math.min(dy,6.2832-dy);
 const far=hyp(pl.x-lx,pl.z-lz);if(!q0&&far<3&&dy<.2&&clock-lt<.5&&clock>=lt)return;
 const jump=far>60;lx=pl.x;lz=pl.z;lh=yaw;lt=clock;q0=0;const RR=Rg(),dt=Dt(),h=D.hour();
 /* sahəyə girən yerin dolu olub-olmadığı bir dəfə müəyyən edilir ki, gözün qabağında maşın yox olmasın */
 for(let i=act.length;i--;){const b=act[i];if(hyp(b.x-pl.x,b.z-pl.z)>RR+25&&(!b.slot||hyp(b.slot.x-pl.x,b.slot.z-pl.z)>RR+25)){if(b.slot)free(b.slot);b.st=0;b.mv=0;act.splice(i,1)}}
 const n=Math.ceil((RR+10)/CS),cx=Math.floor(pl.x/CS),cz=Math.floor(pl.z/CS);
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)for(const b of cell.get((cx+i)*4096+cz+j)||[]){if(b.st||hyp(b.x-pl.x,b.z-pl.z)>RR+10)continue;act.push(b);b.mv=0;b.gen=Math.floor(clock/240);
  const o=clamp(occ(b.zn,h)+(b.hr-.5)*.16,0,.98)*(b.dis?.35:1);if(hash(b.id*.77,b.gen*1.9+3.1)>o||D.parked.some(q=>hyp(q.x-b.x,q.z-b.z)<5)||hyp(pl.x-b.x,pl.z-b.z)<6||K.hit(b.x,b.z,.5)&&K.hit(b.x+b.f[0],b.z+b.f[1],.5)){b.st=-1;continue}
  b.st=1;pick(b);b.cx=b.x+b.r[0]*b.dx+b.f[0]*b.dz;b.cz=b.z+b.r[1]*b.dx+b.f[1]*b.dz;b.ch=b.h+b.da}
 /* ən yaxın dolu yerlər fiziki maşın olur: toqquşma, minmək, itələmək */
 const px=pl.x+(pl.vx||0)*.45,pz=pl.z+(pl.vz||0)*.45,L=act.filter(b=>b.st>0).map(b=>(b.q=b.mv?-1:hyp(b.cx-px,b.cz-pz),b)).sort((a,b)=>a.q-b.q).slice(0,slots.length),set=new Set(L);
 for(const c of slots)if(c.bay&&!set.has(c.bay))free(c);const fr=slots.filter(c=>!c.bay);for(const b of L)if(!b.slot)bind(fr.pop(),b);
 /* çəkiliş */const cp=cam.position,dx=-Math.sin(yaw),dz=-Math.cos(yaw);for(const k in LODS)LODS[k].n=0;let na=0,made=0;
 for(const b of act){if(b.st<1)continue;const ex=b.cx-cp.x,ez=b.cz-cp.z,r=hyp(ex,ez);b.det=b.slot&&(b.mv||r<dt)?1:0;if(b.mv||r>RR+8||r>16&&ex*dx+ez*dz<r*.25)continue;
  dm.position.set(b.cx,.04,b.cz);dm.rotation.set(0,b.ch,0);const S=D.SPEC[b.gk]||{hw:.9,hl:2.3};if(na<420&&!b.slot){dm.scale.set(S.hw*2+.7,1,S.hl*2+1.1);dm.updateMatrix();sao.setMatrixAt(na++,dm.matrix)}
  if(b.det)continue;let q=LODS[b.gk];if(!q){if(made&&state0())continue;made=1;q=lod(b.gk);if(!q)continue}if(q.n>=220)continue;dm.position.y=0;dm.scale.set(1,1,1);dm.updateMatrix();q.m.setMatrixAt(q.n,dm.matrix);if(q.gl)cB.setRGB(Math.pow(b.col.r,2.2),Math.pow(b.col.g,2.2),Math.pow(b.col.b,2.2));else cB.copy(b.col);q.m.setColorAt(q.n++,cB)}
 sao.count=na;sao.instanceMatrix.needsUpdate=true;for(const k in LODS){const q=LODS[k];q.m.count=q.n;if(q.n){q.m.instanceMatrix.needsUpdate=true;q.m.instanceColor.needsUpdate=true}}};
const state0=()=>warmed;let warmed=false;
/* bütün uzaq modellər "Sür" açılmazdan əvvəl hazırlanır (oyunda donma olmasın) */
const warm=()=>{if(D)for(const o of MIX)try{lod(o[0])}catch(e){console.warn('azparking',o[0],e)}warmed=true};
return{P,okRoad,layout,run,step,reset,warm,bays,get act(){return act},LODS,occ,zone}};
