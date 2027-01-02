'use strict';
/* SU: dəniz, göllər, kanal, hovuzlar və fəvvarələr (bütün şeyderlər və teksturalar bu fayldakı kodla yaranır).
   sT  = kameranın ətrafındakı 1024 vahidlik pəncərədə sahilə məsafə (R dəqiq: -8..56, A kobud: 0..255, G göl, B bəndli sahil). Kamera 96 vahid yerini dəyişəndə yenilənir.
   nT  = təkrarlanan dalğa teksturası (RG meyil, B hündürlük, A köpük toru).
   game.js: SU=mkSu({...}); SU.sea, SU.calm, SU.jetM materialları; SU.jet(...) damcı əlavə edir; SU.done() damcıları səhnəyə qoyur; SU.upd(...) hər kadrda. */
window.mkSu=({T,scene,ren,time,sky,sea,rain,glow,touch,YM,rings})=>{
/* ---------- dalğa teksturası ---------- */
const N=256,mkN=()=>{let sd=77;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,H=new Float32Array(N*N),X=new Float32Array(N*N),Y=new Float32Array(N*N),S=new Float32Array(N),C=new Float32Array(N);
  /* itiləşdirilmiş sinus: zirvəsi dar, çuxuru enli */for(let i=0;i<N;i++){const a=i/N*Math.PI*2;S[i]=Math.exp(Math.sin(a)-1)*2-.93;C[i]=Math.cos(a)*Math.exp(Math.sin(a)-1)*2}
  for(let q=0;q<34;q++){const k=2+Math.pow(q/33,1.6)*30,a=.6+(rn()-.5)*2.5,kx=Math.round(Math.cos(a)*k),ky=Math.round(Math.sin(a)*k),m=Math.hypot(kx,ky)||1,A=Math.pow(m,-1.25),p=rn()*N|0;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const f=(kx*i+ky*j+p)&(N-1),o=j*N+i;H[o]+=A*S[f];X[o]+=A*kx*C[f];Y[o]+=A*ky*C[f]}}
  let sh=0,ss=0;for(let i=0;i<N*N;i++){sh+=H[i]*H[i];ss+=X[i]*X[i]+Y[i]*Y[i]}sh=Math.sqrt(sh/N/N);ss=Math.sqrt(ss/N/N/2);
  /* köpük toru: xanalı küyün sərhədləri, iki miqyasda */const cel=(n,u,v,P)=>{const x=u*n,y=v*n,i=x|0,j=y|0;let a=9,b=9;for(let q=-1;q<2;q++)for(let r=-1;r<2;r++){const k=(((j+q+n)%n)*n+(i+r+n)%n)*2,dx=i+r+P[k]-x,dy=j+q+P[k+1]-y,d=dx*dx+dy*dy;if(d<a){b=a;a=d}else if(d<b)b=d}return Math.sqrt(b)-Math.sqrt(a)},P1=Array.from({length:7*7*2},rn),P2=Array.from({length:17*17*2},rn);
  const d=new Uint8Array(N*N*4),c8=v=>Math.max(0,Math.min(255,Math.round(v)));for(let j=0;j<N;j++)for(let i=0;i<N;i++){const o=j*N+i,u=i/N,v=j/N,f=Math.max(0,1-cel(7,u,v,P1)*2.6)*.65+Math.max(0,1-cel(17,u,v,P2)*2.2)*.5;d[o*4]=c8(127.5+X[o]/ss*42);d[o*4+1]=c8(127.5+Y[o]/ss*42);d[o*4+2]=c8(127.5+H[o]/sh*48);d[o*4+3]=c8(f*235)}
  const t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=touch?1:8;t.needsUpdate=true;return t};
/* ---------- sahilə məsafə pəncərəsi ---------- */
const W=256,CL=4,HF=W*CL/2,sD=new Uint8Array(W*W*4),sTx=new T.DataTexture(sD,W,W,T.RGBAFormat);sTx.magFilter=sTx.minFilter=T.LinearFilter;
const SG=[];for(const r of rings)for(let i=0;i<r.P.length;i++){const a=r.P[i],b=r.P[(i+1)%r.P.length];SG.push([a.x,a.z,b.x,b.z,r.lake?1:0,r.quay&&r.quay(a)&&r.quay(b)?1:0])}
const dS=(s,x,z)=>{const dx=s[2]-s[0],dz=s[3]-s[1];let t=((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1);t=t<0?0:t>1?1:t;const u=s[0]+dx*t-x,v=s[1]+dz*t-z;return u*u+v*v};
const nr=new Int16Array(W*W),ds=new Float32Array(W*W);
const uQ={value:0},uS={value:new T.Vector4(1e7,1e7,1/(W*CL),0)};let cx=1e9,cz=1e9,near=0,open_=false,qw=false;
const field=(x,z)=>{cx=Math.round(x/CL)*CL;cz=Math.round(z/CL)*CL;const x0=cx-HF+CL/2,z0=cz-HF+CL/2;near=1e9;const L=[];for(const s of SG){const d=dS(s,cx,cz);if(d<near)near=d;const m=60;if(Math.max(s[0],s[2])>x0-m&&Math.min(s[0],s[2])<x0+HF*2+m&&Math.max(s[1],s[3])>z0-m&&Math.min(s[1],s[3])<z0+HF*2+m)L.push(s)}near=Math.sqrt(near);
  uS.value.set(cx-HF,cz-HF,1/(W*CL),1);open_=false;if(!L.length){/* pəncərə bütöv qurudur və ya bütöv su */let c=false;for(const s of SG)if(s[1]>cz!=s[3]>cz&&cx<(s[2]-s[0])*(cz-s[1])/(s[3]-s[1])+s[0])c=!c;open_=!c;qw=false;for(let o=0;o<sD.length;o+=4){sD[o]=c?0:255;sD[o+1]=sD[o+2]=0;sD[o+3]=c?0:255}sTx.needsUpdate=true;return}qw=L.some(s=>s[5]);
  nr.fill(-1);ds.fill(1e12);const tr=(k,i,j,q)=>{const d=dS(L[q],x0+i*CL,z0+j*CL);if(d<ds[k]){ds[k]=d;nr[k]=q}};
  /* toxum: tərəfin boyunca ən yaxın teksellər */L.forEach((s,q)=>{const n=Math.ceil(Math.hypot(s[2]-s[0],s[3]-s[1])/CL)+1;for(let e=0;e<=n;e++){const i=Math.floor((s[0]+(s[2]-s[0])*e/n-x0)/CL),j=Math.floor((s[1]+(s[3]-s[1])*e/n-z0)/CL);for(let v=0;v<2;v++)for(let u=0;u<2;u++){const a=Math.max(0,Math.min(W-1,i+u)),b=Math.max(0,Math.min(W-1,j+v));tr(b*W+a,a,b,q)}}});
  /* yayılma: iki keçid, qonşunun ən yaxın tərəfi yoxlanır */const nb=(k,i,j,o,di,dj)=>{const a=i+di,b=j+dj;if(a<0||b<0||a>=W||b>=W)return;const q=nr[k+o];if(q>=0&&q!==nr[k])tr(k,i,j,q)};
  for(let j=0;j<W;j++){for(let i=0;i<W;i++){const k=j*W+i;nb(k,i,j,-1,-1,0);nb(k,i,j,-W,0,-1);nb(k,i,j,-W-1,-1,-1);nb(k,i,j,-W+1,1,-1)}for(let i=W-1;i>=0;i--)nb(j*W+i,i,j,1,1,0)}
  for(let j=W-1;j>=0;j--){for(let i=W-1;i>=0;i--){const k=j*W+i;nb(k,i,j,1,1,0);nb(k,i,j,W,0,1);nb(k,i,j,W+1,1,1);nb(k,i,j,W-1,-1,1)}for(let i=0;i<W;i++)nb(j*W+i,i,j,-1,-1,0)}
  /* quru və ya su: sətir üzrə kəsişmələrin cütlüyü (göl qurunun içində deşikdir) */const R=Array.from({length:W},()=>[]);for(const s of SG){const a=Math.min(s[1],s[3]),b=Math.max(s[1],s[3]);if(b<z0||a>z0+HF*2)continue;for(let j=Math.max(0,Math.floor((a-z0)/CL));j<W&&z0+j*CL<=b;j++){const z_=z0+j*CL;if(s[1]>z_!=s[3]>z_)R[j].push((s[2]-s[0])*(z_-s[1])/(s[3]-s[1])+s[0])}}
  for(let j=0;j<W;j++){const r=R[j].sort((a,b)=>a-b);let q=0;for(let i=0;i<W;i++){const x_=x0+i*CL,k=j*W+i,o=k*4;while(q<r.length&&r[q]<x_)q++;const d=Math.sqrt(ds[k]),s=L[nr[k]],v=q&1?-d:d;sD[o]=Math.max(0,Math.min(255,(v+8)/64*255));sD[o+1]=s[4]*255;sD[o+2]=s[5]*255;sD[o+3]=q&1?0:Math.min(255,d)}}
  sTx.needsUpdate=true};
/* ---------- ümumi şeyder hissələri ---------- */
const nT=mkN(),uF={value:new T.Vector2(160,950)},uW={value:0},uH={value:600};
const U={t:time,nT:{value:nT},a:sea,hor:sky.hor,mid:sky.mid,top:sky.top,sd:sky.sd,sc:sky.sc,uG:glow,uR:rain,uF,uW};
const HEAD=`uniform float t,uG,uR,uW;uniform sampler2D nT;uniform vec3 a,hor,mid,top,sd,sc;uniform vec2 uF;
vec3 skyC(float y){vec3 c=mix(hor,mid,smoothstep(0.,.16,y));return mix(c,top,smoothstep(.12,.6,y));}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
/* yağış damcılarının halqaları */vec2 rnR(vec2 p,float D){float k=uR*(1.-smoothstep(10.,38.,D));if(k<.02)return vec2(0.);vec2 g=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(i==0?1.7:2.9)+float(i)*7.3,c=floor(q),l=fract(q)-.5;float s=fract(t*1.4+hs(c)),r=length(l);g+=l/max(r,.03)*sin((r-s*.5)*34.)*(1.-smoothstep(0.,.14,abs(r-s*.5)))*(1.-s);}return g*k;}
`,TAIL=`
#include <tonemapping_fragment>
#include <encodings_fragment>
`;
/* ---------- dəniz və göllər ---------- */
const seaFS=`varying vec3 w;uniform sampler2D sT;uniform vec4 uS;uniform float uQ;
`+HEAD+`void main(){vec3 e=cameraPosition-w;float D=length(e);e/=D;vec2 p=w.xz,uv=(p-uS.xy)*uS.z,q=abs(uv-.5);
float in_=uS.w*(1.-smoothstep(.40,.48,max(q.x,q.y)));vec4 s=texture2D(sT,uv);float d=mix(56.,s.r*64.-8.,in_);
/* qurunun altı: onsuz da örtülür */vec3 c=hor;if(in_<.99||d>-6.){
float lk=s.g*in_,qy=s.b*in_,fg=smoothstep(uF.x,uF.y,D);
vec4 n1=texture2D(nT,p*.0155+t*vec2(.0105,.0065)),n2=texture2D(nT,mat2(.8,.6,-.6,.8)*p*.052-t*vec2(.013,.021)),n0=texture2D(nT,p*.0031+t*vec2(.0016,-.0009));
float am=(1.+uW*.9)*mix(1.,.55,max(lk,qy*.6))*(.6+.8*n0.b);
vec2 g=((n1.rg-.5)*.34+(n2.rg-.5)*.30)*am;float nr=1.-smoothstep(15.,90.,D);if(nr>0.)g+=(texture2D(nT,mat2(.6,-.8,.8,.6)*p*.19+t*vec2(.05,.03)).rg-.5)*.26*nr;g+=rnR(p,D)*.22;
/* uzaqda dalğalar piksellərdən kiçikdir: kələ-kötürlük kimi hesaba alınır */float rg=.07*am+.09*smoothstep(20.,400.,D);
/* alçaq baxışda dalğanın arxa üzü görünmür: meyil azalır, yoxsa əksdə ləkəli konturlar yaranır */g*=mix(.30,1.,smoothstep(.0,.34,e.y));vec3 n=normalize(vec3(-g.x,1.,-g.y));float c0=clamp(dot(e,n),.02,1.);
float F=.02+.98*pow(1.-c0,5.*exp(-2.7*rg))/(1.+22.7*pow(rg,1.5));
vec3 r=reflect(-e,n);r.y=sqrt(r.y*r.y+rg*rg*.6)+rg*.2;r=normalize(r);vec3 R=skyC(r.y);float L=dot(hor,vec3(.33));
/* bəndli sahilin su üzündə əksi: şüa məsafə sahəsi ilə üç addımda sahilə çatır */
if(uQ>.5&&in_>.5&&s.a<.9&&D<400.){vec2 di=normalize(r.xz+1e-4),h=p;float l=0.,k=s.a*255.;h+=di*k;l+=k;vec4 z=texture2D(sT,(h-uS.xy)*uS.z);k=z.a*255.;h+=di*k;l+=k;z=texture2D(sT,(h-uS.xy)*uS.z);k=z.a*255.;h+=di*k;l+=k;z=texture2D(sT,(h-uS.xy)*uS.z);
 float hit=z.b*(1.-smoothstep(.02,.20,z.a))*(1.-smoothstep(220.,400.,D));if(hit>.01){float y=(l+45.)*r.y/max(length(r.xz),.05);vec4 b=texture2D(nT,h*.0043),b2=texture2D(nT,h*.021);float tr=1.-smoothstep(3.,8.+b2.b*5.,y),bl=1.-smoothstep(.75,1.,y/(8.+34.*b.b));
  vec3 o=mix(vec3(.60,.53,.43),vec3(.10,.15,.08),tr)*L;o+=uG*vec3(1.,.66,.32)*(smoothstep(.45,.8,b2.a)*exp(-abs(y-4.5)*.28)*.85+bl*.05);R=mix(R,o,hit*max(tr,bl)*mix(.42,.7,clamp(uG,0.,1.)));}}
/* suyun öz rəngi: dərin yer tünd, sahildə açıq firuzəyi */
float dp=1.-exp(-max(d,0.)/mix(9.,5.,qy)),wv=n1.b*.6+n2.b*.4;vec3 B=a*(.62+.55*wv);vec3 sh=mix(vec3(.38,.60,.54),vec3(.13,.33,.34),max(qy,lk*.7))*L;B=mix(sh,B,mix(dp,1.,.12));
B+=a*vec3(.5,1.1,.9)*max(0.,wv-.55)*max(0.,dot(-e,sd)*.5+.5)*1.2;
c=mix(B,R,clamp(F,0.,1.));
/* günəş və ay parıltısı */
vec3 hv=normalize(e+sd);float nh=max(dot(n,hv),0.),sp=pow(nh,mix(420.,90.,smoothstep(10.,260.,D)))*mix(7.,1.5,smoothstep(10.,260.,D))+pow(nh,26.)*.30;c+=sc*min(sp,3.)*step(0.,sd.y)*(1.-uR*.9);
/* köpük: sahilə yuvarlanan dalğalar, bəndin dibi, küləkdə ağ zirvələr */
float nz=1.-smoothstep(90.,330.,D);if(nz>.01&&(d<20.||uW>.12)){vec4 f1=texture2D(nT,p*.085+g*.25+t*vec2(.006,.004));float web=f1.a,ed=d+(n0.b-.5)*3.+(n2.b-.5)*2.2;
 float ro=fract(ed*.105+t*.085+n0.a*.25),cr=smoothstep(.0,.10,ro)*(1.-smoothstep(.10,.55,ro))*(1.-smoothstep(4.,17.,ed))*(1.-qy)*(1.-lk*.75);
 float fo=cr*(.30+web*1.1)+(1.-smoothstep(.0,mix(2.6,1.3,qy),ed+sin(t*.9+p.x*.12+p.y*.09)*.55))*(.35+web*.9)*mix(1.,.55,max(qy,lk));
 fo+=smoothstep(.80-.17*uW,1.02-.1*uW,n1.b*.62+n2.b*.38)*web*(.5+uW*.8)*(1.-lk)*(1.-.6*qy);
 c=mix(c,vec3(.93,.96,.97)*(L*.95+.03+uG*.05),clamp(fo,0.,.92)*nz);}
c+=uG*vec3(1.,.62,.30)*exp(-max(d,0.)*.16)*qy*.045*(.4+wv);
c=mix(c,hor,fg);}gl_FragColor=vec4(clamp(c,0.,3.),1.);`+TAIL+'}';
const seaU=Object.assign({sT:{value:sTx},uS,uQ},U),seaM=v=>new T.ShaderMaterial({depthWrite:false,userData:{yOff:1},uniforms:Object.assign({},seaU),vertexShader:v||'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:seaFS});
const seaMesh=new T.Mesh(new T.PlaneGeometry(90000,90000).rotateX(-Math.PI/2),seaM());seaMesh.renderOrder=-20;seaMesh.userData.su=1;scene.add(seaMesh);
/* ---------- sakit su: kanal, hovuz, fəvvarə çanağı. aC = (mərkəz x, z, radius); radius 0 = kanal ---------- */
const calm=new T.ShaderMaterial({side:2,uniforms:Object.assign({},U),vertexShader:'attribute vec3 aC;varying vec3 w,vE;varying vec3 vC;void main(){w=(modelMatrix*vec4(position,1.)).xyz;vC=vec3((modelMatrix*vec4(aC.x,0.,aC.y,1.)).xz,aC.z*length(modelMatrix[0].xyz));vE=cameraPosition-w;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
fragmentShader:'varying vec3 w,vE,vC;\n'+HEAD+`void main(){float D=length(vE);vec3 e=vE/D;e.y=max(abs(e.y),.03);vec2 p=w.xz,o=p-vC.xy;float R0=vC.z,po=step(.1,R0),r1=length(o)/max(R0,.1);
vec2 g=((texture2D(nT,p*.075+t*vec2(.018,.011)).rg-.5)*.13+(texture2D(nT,p.yx*.19-t*vec2(.022,.03)).rg-.5)*.11);
/* şırnaqların düşdüyü yerdən yayılan halqalar */if(po>.5)g=g*1.5+o/max(length(o),.05)*sin(length(o)*7.5-t*9.)*.11*(1.-smoothstep(.35,1.,r1))+(texture2D(nT,p*.5+t*vec2(.11,-.09)).rg-.5)*.34*(1.-smoothstep(.2,.7,r1));
g+=rnR(p,D)*.3;vec3 n=normalize(vec3(-g.x,1.,-g.y));float L=dot(hor,vec3(.33)),F=.02+.98*pow(1.-clamp(dot(e,n),0.,1.),5.)*.8;vec3 r=reflect(-e,n);r.y=abs(r.y)+.02;
vec3 R=mix(skyC(r.y),vec3(.52,.50,.42)*L,(1.-smoothstep(.08,.34,r.y+(texture2D(nT,normalize(r.xz+1e-4)*.21).b-.5)*.22))*.6);
/* dib: sınma ilə sürüşən kaşı, üstündə işıq toru */float dh=mix(.9,.42,po);vec2 b=p-e.xz/e.y*min(dh*.7,dh*.7)*(1.-smoothstep(.0,.12,.12-e.y))-g*1.1;
float ca=min(texture2D(nT,b*.11+t*vec2(.017,.012)).a,texture2D(nT,b.yx*.13-t*vec2(.013,.019)).a);
vec2 ti=abs(fract(b*2.2)-.5);float gr=smoothstep(.43,.48,max(ti.x,ti.y))*(1.-smoothstep(8.,34.,D)),tn=hs(floor(b*2.2));
vec3 Bp=mix(vec3(.16,.50,.60),vec3(.30,.66,.72),tn*.5)*(1.-gr*.25),Bk=mix(vec3(.05,.20,.19),vec3(.10,.31,.29),texture2D(nT,b*.035).b);
vec3 B=mix(Bk,Bp,po)*L*(.78+ca*mix(.5,1.5,po)*(1.-uR*.8)*(1.-uG));B+=uG*mix(vec3(.01,.03,.035),vec3(.10,.48,.60)*(.55+.9*ca)*(1.1-r1*.5),po);
vec3 c=mix(B,R,clamp(F,0.,1.));vec3 hv=normalize(e+sd);c+=sc*min(pow(max(dot(n,hv),0.),260.)*5.,2.5)*step(0.,sd.y)*(1.-uR*.9);
if(po>.5){float f=texture2D(nT,p*.33+g*.4-t*vec2(.03,.05)).a;float k=(1.-smoothstep(.18,.62,r1+(f-.4)*.25))*(.25+f)+smoothstep(.93,1.,r1)*.25;c=mix(c,vec3(.94,.98,1.)*(L+uG*.35),clamp(k,0.,.8));}
c=mix(c,hor,smoothstep(uF.x,uF.y,D));gl_FragColor=vec4(clamp(c,0.,2.5),1.);`+TAIL+'}'});
const ring=(geo,x,z,R)=>{const n=geo.attributes.position.count,A=new Float32Array(n*3);for(let i=0;i<n;i++){A[i*3]=x;A[i*3+1]=z;A[i*3+2]=R}geo.setAttribute('aC',new T.BufferAttribute(A,3));return geo};
/* ---------- şırnaq lentləri. MSAA kənar piksellərdə uv-ni 0..1-dən çıxarır, ona görə clamp ---------- */
const JF=`varying vec2 u;varying float f,vD;uniform float t,uG,len;uniform sampler2D nT;uniform vec3 hor;void main(){vec2 q=clamp(u,0.,1.);float e=1.-abs(q.x*2.-1.);e=clamp(e*1.5,0.,1.);e*=e;
float s=texture2D(nT,vec2(q.x*.16+f*.37,q.y*len-t*.95)).b,s2=texture2D(nT,vec2(q.x*.42+f*.71,q.y*len*2.3-t*1.9)).a;float br=smoothstep(.15,.95,q.y);
float A=e*clamp(mix(.62+.35*s,smoothstep(.34,.72,s)*.75+s2*.35,br),0.,1.)*(1.-br*.25);float L=dot(hor,vec3(.33));
vec3 li=mix(vec3(.35,.78,1.),vec3(1.,.55,.78),.5+.5*sin(f*1.7+t*.6)),c=mix(vec3(.80,.90,.96),vec3(1.),s)*(L*1.02+.04);c=mix(c,li*(.55+.5*s),clamp(uG,0.,1.)*.75);
gl_FragColor=vec4(clamp(c,0.,1.2),clamp(A*.85,0.,1.)*(1.-smoothstep(.78,1.,q.y))*(1.-smoothstep(140.,320.,vD)));
#include <encodings_fragment>
}`;
const jetM=(len,pul)=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{t:time,uG:glow,nT:{value:nT},hor:sky.hor,len:{value:len}},vertexShader:(pul?'attribute vec2 aA;':'')+'varying vec2 u;varying float f,vD;uniform float t;void main(){u=uv;vec3 p=position;'+(pul?'f=aA.x;float k=.62+.38*sin(t*1.3+aA.x*.7);p.y=aA.y+(p.y-aA.y)*k;':'f=floor(p.x*1.7+p.z*2.3);')+'vec4 m=modelViewMatrix*vec4(p,1.);vD=-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:JF});
/* ---------- damcılar və su tozu: bütün fəvvarələr bir Points ---------- */
const DP=[],DV=[],DD=[];let ds_=99;const rn=()=>(ds_=(ds_*16807)%2147483647)/2147483647;
/* (x,y,z) çıxış nöqtəsi, (dx,dz) düşdüyü yerə qədər, H zirvə, ph lentin fazası, n damcı sayı, dy düşmə fərqi; pul=0 nəbz yoxdur */
const jet=(x,y,z,dx,dz,H,ph,n=9,dy=0,pul=1)=>{n=Math.max(3,Math.round(n*(touch?.7:1.2)));for(let i=0;i<n;i++){DP.push(x,y,z);DV.push(dx,dz,H,dy);DD.push(ph,(i+rn())/n,.03+rn()*.05,pul)}};
const mist=(x,y,z,R,H)=>{for(let i=0;i<(touch?3:5);i++){DP.push(x+(rn()-.5)*R*.5,y,z+(rn()-.5)*R*.5);DV.push((rn()-.5)*R*.5,(rn()-.5)*R*.5,H*(.5+rn()*.3),0);DD.push(0,rn(),R*.34,2)}};
const done=()=>{if(!DP.length)return;const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(DP,3));g.setAttribute('aV',new T.Float32BufferAttribute(DV,4));g.setAttribute('aD',new T.Float32BufferAttribute(DD,4));g.computeBoundingSphere();
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:time,uG:glow,uH,hor:sky.hor},vertexShader:`attribute vec4 aV,aD;varying float al;varying vec3 vc;uniform float t,uG,uH;uniform vec3 hor;
void main(){vec3 p=position;float mi=step(1.5,aD.w),H=aV.z*mix(1.,.62+.38*sin(t*1.3+aD.x*.7),step(.5,aD.w)*(1.-mi));float T_=mix(.9*sqrt(max(max(H,aV.w*.9),.2)),5.,mi),s=fract(t/T_+aD.y),c=floor(t/T_+aD.y);
vec2 j=fract(sin(vec2(c*12.9+aD.y*78.2,c*39.3+aD.y*11.1))*4375.5)-.5;p.xz+=aV.xy*s+j*(.10+s*.55)*(1.-mi)+vec2(.5,.3)*s*mi;p.y+=4.*H*s*(1.-s)*(1.+j.x*.22)-aV.w*s*s;
vec4 m=modelViewMatrix*vec4(p,1.);float D=max(-m.z,.1),L=dot(hor,vec3(.33));al=mix(.85,.10*sin(s*3.14159),mi)*(1.-smoothstep(70.,130.,D));vec3 li=mix(vec3(.45,.82,1.),vec3(1.,.62,.82),.5+.5*sin(aD.x*1.7+t*.6));vc=mix(vec3(.93,.97,1.)*(L*1.05+.04),li*.95,clamp(uG,0.,1.)*.7);
float px=aD.z*projectionMatrix[1][1]*uH/D;/* piksildən kiçik damcı: ölçü əvəzinə şəffaflıq azalır */al*=min(1.,px/1.6);gl_PointSize=clamp(px,1.6,260.);gl_Position=projectionMatrix*m;if(D>130.||-m.z<.4||al<.01)gl_Position=vec4(2.,2.,2.,1.);}`,
  fragmentShader:`varying float al;varying vec3 vc;void main(){vec2 q=clamp(gl_PointCoord,0.,1.)*2.-1.;float k=max(0.,1.-dot(q,q));gl_FragColor=vec4(vc,clamp(al,0.,1.)*k);
#include <encodings_fragment>
}`}));m.renderOrder=4;m.userData.su=1;scene.add(m);DP.length=DV.length=DD.length=0};
/* ---------- gəmi izi: gövdənin arxasında (-z) ---------- */
let wkM=null,wkG=null;const wake=(boat,L=34,B=9,z0=0)=>{if(!wkM){wkM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:2,uniforms:{t:time,nT:{value:nT},hor:sky.hor,uF},vertexShader:'varying vec2 u;varying float vD;void main(){u=uv;vec4 q=modelMatrix*vec4(position,1.);q.y=.06;vec4 m=viewMatrix*vec4(q.xyz,1.);vD=-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:`varying vec2 u;varying float vD;uniform float t;uniform sampler2D nT;uniform vec3 hor;uniform vec2 uF;void main(){vec2 q=clamp(u,0.,1.);float x=abs(q.x*2.-1.),b=1.-q.y,f=texture2D(nT,vec2(q.x*.5,q.y*1.6+t*.06)).a;
float v=.12+b*.8,ar=(1.-smoothstep(.0,.16,abs(x-v)))*(1.-b*b),mi=(1.-smoothstep(.10,.34+b*.2,x))*(1.-b);float A=clamp((ar*.6+mi)*(.25+f*1.1),0.,.8)*(1.-smoothstep(uF.x,uF.y*.8,vD));gl_FragColor=vec4(vec3(.93,.96,.97)*(dot(hor,vec3(.33))+.03),A);
#include <encodings_fragment>
}`});wkG=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).rotateY(Math.PI).translate(0,0,-.5)}
  const m=new T.Mesh(wkG,wkM);m.scale.set(B,1,L);m.position.set(0,0,z0);m.updateMatrix();m.renderOrder=2;boat.add(m);return m};
const buf=new T.Vector2;
return{seaMesh,seaM,seaU,calm,ring,jetM,jet,mist,done,wake,nT,uS,field,get near(){return near},
 upd(c,fog,far,wind,off,lite){ren.getDrawingBufferSize(buf);uH.value=buf.y*.5;uF.value.set(fog.near,fog.far);uW.value+=(Math.min(1,wind||0)-uW.value)*.05;
  if(off){uS.value.w=0;cx=1e9;seaMesh.visible=true;return}
  if(Math.abs(c.x-cx)>96||Math.abs(c.z-cz)>96)field(c.x,c.z);
  /* güclü yağışda və aşağı qrafikada sahilin əksi hesablanmır */uQ.value=qw&&!lite?1:0;
  /* şəhərin içində su görünmür: dəniz müstəvisi çəkilmir */seaMesh.visible=open_||near<far+150}}};
