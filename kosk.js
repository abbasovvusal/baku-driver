/* BAKI KÖŞKLƏRİ: küçədəki mətbuat köşkü (tünd metal gövdə, qabırğalı günbəz, karnizdə naxış, yaşıl markiz).
   Bütün üzlər oyun üçün Blender-də çəkilib (kosk/kosk.webp); köşk 4,2 x 2 m, üzü +z-ə baxır. */
window.KOSK=({T,glow,touch})=>{
  const AW=1536,AH=896,P=[],N=[],C=[],U=[],E=[],c0=new T.Color,WHT=[1510,875];
  /* q: 4 künc, 4 uv (şəkildə piksel), rəng, e = öz işığı (vitrin, lövhə) */
  const q=(v,t,col=0xffffff,e=0,n)=>{const a=v[0],b=v[1],d=v[3],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],m=n||[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...m)||1;c0.set(col);
    for(const i of[0,1,2,0,2,3]){P.push(...v[i]);N.push(m[0]/l,m[1]/l,m[2]/l);C.push(c0.r,c0.g,c0.b);U.push(t[i][0]/AW,1-t[i][1]/AH);E.push(e)}};
  const WT=[WHT,WHT,WHT,WHT],DK=0x39342b;
  /* qabaq, yan və arxa görünüşlər: nöqtənin yerindən şəkildəki piksel */
  const F=(x,y)=>[4+(x+2.32)*190.1,544-y*190.1],S=(h,y)=>[894+(h+1.22)*190.1,544-y*190.1],B=(x,y)=>[4+(2.32-x)*95,892-y*93.6];
  const front=(x0,x1,y0,y1,z,e)=>q([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],[F(x0,y0),F(x1,y0),F(x1,y1),F(x0,y1)],0xffffff,e);
  const back=(x0,x1,y0,y1,z)=>q([[x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z]],[B(x1,y0),B(x0,y0),B(x0,y1),B(x1,y1)]);
  const side=(s,d,y0,y1,x)=>q([[s*x,y0,s*d],[s*x,y0,-s*d],[s*x,y1,-s*d],[s*x,y1,s*d]],[S(-d,y0),S(d,y0),S(d,y1),S(-d,y1)]);
  const flat=(x0,x1,z0,z1,y,col,dn)=>q([[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],WT,col,0,[0,dn?-1:1,0]);
  const W=2.1,D=1,L=-1.22,R=1.3;
  /* gövdə, kürsü, vitrin çuxuru */
  front(-W,L,.16,2.62,D);front(R,W,.16,2.62,D);front(L,R,2.08,2.62,D);front(L,R,.16,2.08,.88,1);
  for(const[x,n]of[[L,1],[R,-1]])q([[x,.16,D],[x,.16,.88],[x,2.08,.88],[x,2.08,D]],WT,DK,0,[n,0,0]);flat(L,R,.88,D,2.08,DK,1);flat(L,R,.88,D,.16,DK);
  side(1,D,.16,2.62,W);side(-1,D,.16,2.62,W);back(-W,W,.16,2.62,-D);
  front(-W-.05,W+.05,0,.16,D+.05);back(-W-.05,W+.05,0,.16,-D-.05);side(1,D+.05,0,.16,W+.05);side(-1,D+.05,0,.16,W+.05);flat(-W-.05,W+.05,D,D+.05,.16,0x8a857b);
  /* lövhə qutusu */
  const sx0=L-.05,sx1=R+.05;front(sx0,sx1,2.165,2.535,D+.07,.8);front(L,R,2.08,2.165,D+.05,.6);for(const[x,n]of[[sx0,-1],[sx1,1]])q([[x,2.16,D+.07],[x,2.16,D],[x,2.54,D],[x,2.54,D+.07]],WT,0x0d4f39,0,[n,0,0]);flat(sx0,sx1,D,D+.07,2.16,0x0d4f39,1);
  /* karniz pillələri və dam */
  for(const[y,o,h]of[[2.62,.05,.05],[2.67,.11,.05],[2.72,.17,.07],[2.79,.2,.04]]){const w=W+o,d=D+o;front(-w,w,y,y+h,d);back(-w,w,y,y+h,-d);side(1,d,y,y+h,w);side(-1,d,y,y+h,w);flat(-w,w,-d,d,y,DK,1)}flat(-2.3,2.3,-1.2,1.2,2.83,0x4a463d);
  /* naxış: kəsilmiş şəkil */
  const O=(x,y)=>[4+(x+2.32)*190.1,617-y*191];const cr=(p,r,hw,k=1)=>{const v=(a,y)=>[p[0]+r[0]*a,p[1]+y*k,p[2]+r[1]*a];q([v(-hw*k,0),v(hw*k,0),v(hw*k,.34),v(-hw*k,.34)],[O(-hw,0),O(hw,0),O(hw,.34),O(-hw,.34)],0xffffff,0,[r[1]*-1,0,r[0]])};
  cr([0,2.82,1.17],[1,0],2.3);cr([0,2.82,-1.17],[-1,0],2.3);cr([2.27,2.82,0],[0,-1],1.2);cr([-2.27,2.82,0],[0,1],1.2);
  /* səkkizguşəli günbəz */
  const ring=(r,y)=>Array.from({length:9},(_,i)=>{const a=(i-.5)*Math.PI/4,k=r/Math.cos(Math.PI/8);return[Math.sin(a)*k,y,Math.cos(a)*k]});
  const band=(r0,y0,r1,y1,t,col)=>{const a=ring(r0,y0),b=ring(r1,y1);for(let i=0;i<8;i++)q([a[i],a[i+1],b[i+1],b[i]],t||WT,col)};
  band(.72,2.83,.72,2.9,0,DK);band(.72,2.9,.66,2.9,0,0x5a5447);band(.66,2.9,.66,3.24,[[914,647],[1066,647],[1066,552],[914,552]]);band(.66,3.24,.74,3.27,0,DK);band(.74,3.27,.74,3.32,0,0x5a5447);band(.74,3.32,.62,3.33,0,DK);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;cr([Math.sin(a)*.71,3.31,Math.cos(a)*.71],[Math.cos(a),-Math.sin(a)],.34,.62)}
  const pr=[[.63,3.33],[.62,3.45],[.57,3.59],[.47,3.73],[.33,3.85],[.19,3.94],[.09,4.01],[.06,4.08]];let ln=0;const sl=[0];for(let i=1;i<pr.length;i++)sl.push(ln+=Math.hypot(pr[i][0]-pr[i-1][0],pr[i][1]-pr[i-1][1]));
  for(let i=1;i<pr.length;i++){const a=882-sl[i-1]/ln*256,b=882-sl[i]/ln*256;band(...pr[i-1],...pr[i],[[453,a],[707,a],[707,b],[453,b]])}
  for(const[r0,y0,r1,y1]of[[.06,4.08,.1,4.11],[.1,4.11,.04,4.16],[.022,4.16,.018,4.3],[.018,4.3,.06,4.34],[.06,4.34,.018,4.39],[.018,4.39,.004,4.62]])band(r0,y0,r1,y1,0,0x6b6049);
  /* markiz */
  {const y0=2.61,y1=2.535,z=1.52,G=0x2f6150;q([[-2.28,y1,z],[2.28,y1,z],[2.28,y0,D],[-2.28,y0,D]],WT,G,0,[0,1,.2]);q([[-2.28,y1-.004,z],[2.28,y1-.004,z],[2.28,y0-.004,D],[-2.28,y0-.004,D]],WT,0x33483f,0,[0,-1,0]);q([[-2.28,y1-.065,z],[2.28,y1-.065,z],[2.28,y1,z],[-2.28,y1,z]],WT,0x3f7763);for(const s of[-1,1])q([[s*2.28,y1-.065,z],[s*2.28,y0-.065,D],[s*2.28,y0,D],[s*2.28,y1,z]],WT,G,0,[s,0,0])}
  /* piştaxta */
  {const X=(x,y)=>[716+(x+.2)*190,824-y*190.4],a=-.16,b=.76,f=(y0,y1,z0,z1,e)=>q([[a,y0,z0],[b,y0,z0],[b,y1,z1],[a,y1,z1]],[X(a,y0),X(b,y0),X(b,y1),X(a,y1)],0xffffff,e);f(0,.36,1.4,1.4,0);f(.36,1,1.4,1.3,.25);
    for(const[x,n]of[[a,-1],[b,1]]){q([[x,0,1.4],[x,0,D],[x,.36,D],[x,.36,1.4]],WT,0x1a5f9e,0,[n,0,0]);q([[x,.36,1.4],[x,.36,D],[x,1,D],[x,1,1.3]],WT,0xa9adb0,0,[n,0,0])}
    flat(a-.03,b+.03,D,1.42,1.035,0xe4e2da);q([[a-.03,1,1.42],[b+.03,1,1.42],[b+.03,1.035,1.42],[a-.03,1.035,1.42]],WT,0xd8d6ce);flat(a-.03,b+.03,D,1.42,1,0x77756f,1)}
  /* qəzet dayağı və şirniyyat dayağı */
  const cut=(x,z,r,w,h,px)=>{const c=Math.cos(r)*w/2,s=-Math.sin(r)*w/2;q([[x-c,0,z-s],[x+c,0,z+s],[x+c,h,z+s],[x-c,h,z-s]],[[px[0],px[3]],[px[2],px[3]],[px[2],px[1]],[px[0],px[1]]],0xffffff,.1,[Math.sin(r),.35,Math.cos(r)])};
  cut(1.74,1.36,-.22,.7,1.9,[1368,4,1501,365]);for(const r of[.25,1.3,-.8])cut(1.12,1.5,r,.5,1.36,[1368,374,1463,632]);
  const geo=new T.BufferGeometry;for(const[k,a,n]of[['position',P,3],['normal',N,3],['color',C,3],['uv',U,2],['aE',E,1]])geo.setAttribute(k,new T.Float32BufferAttribute(a,n));
  const px=new T.DataTexture(new Uint8Array([70,64,54,255]),1,1);px.encoding=T.sRGBEncoding;px.needsUpdate=true;
  const m=new T.MeshLambertMaterial({vertexColors:true,map:px,alphaTest:.5,side:2});
  m.onBeforeCompile=s=>{s.uniforms.uG=glow;s.vertexShader='attribute float aE;varying float vE;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvE=aE;');
    s.fragmentShader='uniform float uG;varying float vE;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vE*(.1+.72*uG);')};m.customProgramCacheKey=()=>'kosk';
  new T.TextureLoader().load('kosk/kosk.webp',t=>{t.encoding=T.sRGBEncoding;t.anisotropy=touch?4:8;m.map=t},undefined,()=>console.warn('kosk'));
  return{geo,m}};
