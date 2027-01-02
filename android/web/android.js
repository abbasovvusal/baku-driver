/* Yalnız Android tətbiqində yüklənir (android/app/build.gradle onu index.html-ə əlavə edir).
   WebView-da olmayan brauzer imkanlarını tətbiqin özü ilə əvəz edir: paylaşma, şəklin qalereyaya yazılması, naviqatorun səsi, "geri" düyməsi, ekranın istiqaməti. */
(()=>{const N=window.AndroidApp;if(!N)return;window.APP=true;
const $=id=>document.getElementById(id),open=id=>{const e=$(id);return!!e&&!e.hidden};
/* tətbiq onsuz da tam ekrandır */
Element.prototype.requestFullscreen=undefined;
/* PAYLAŞMA VƏ ŞƏKİL */
const b64=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(b)});
const def=(o,k,v)=>Object.defineProperty(o,k,{value:v,configurable:true,writable:true});
def(navigator,'canShare',d=>!d||!d.files||d.files.length==1&&d.files[0].type=='image/jpeg');
def(navigator,'share',async d=>{if(d.files&&d.files.length){if(!N.photo(await b64(d.files[0]),d.files[0].name,true))throw Error('photo')}else N.share([d.text,d.url].filter(Boolean).join('\n'))});
const click=HTMLAnchorElement.prototype.click;
HTMLAnchorElement.prototype.click=function(){if(!this.download||!this.href.startsWith('blob:'))return click.call(this);
  const say=t=>{const p=document.querySelector('#ftV p');if(p)p.textContent=t};
  fetch(this.href).then(r=>r.blob()).then(b64).then(s=>N.photo(s,this.download,false)).catch(()=>false).then(ok=>say(ok?'Şəkil qalereyaya yazıldı.':'Şəkli yazmaq alınmadı.'))};
/* NAVİQATORUN SƏSİ: telefonun öz nitq mühərriki */
const S={onvoiceschanged:null,getVoices:()=>N.voices().split(',').filter(Boolean).map(l=>({lang:l,name:l,localService:true,default:false})),speak:u=>N.speak(String(u.text),u.lang||'az-AZ',u.volume??1),cancel:()=>N.cancel()};
def(window,'speechSynthesis',S);def(window,'SpeechSynthesisUtterance',class{constructor(t){this.text=t;this.volume=1;this.lang=''}});
window.__voices=()=>S.onvoiceschanged&&S.onvoiceschanged();
/* EKRAN: fasilədəki "Ekran" düyməsi tətbiqin özünü çevirir */
const turn=()=>{let l=1;try{l=JSON.parse(localStorage.getItem('baki-surucu')||'{}').land??1}catch(e){}N.landscape(!!l)};
/* SƏNƏDLƏR: məxfilik siyasəti və lisenziyalar oyunun üstündə açılır, oyun bağlanmır */
const doc=u=>{const d=document.createElement('div');d.id='appDoc';d.style.cssText='position:fixed;inset:0;z-index:98;background:#2b1038;display:flex;flex-direction:column;touch-action:auto';const b=document.createElement('button'),f=document.createElement('iframe');b.className='go';b.style.cssText='flex:none;min-height:46px;border-radius:0';b.textContent='Bağla';b.onclick=()=>d.remove();f.src=u;f.style.cssText='flex:1;border:0;width:100%';d.append(f,b);document.body.append(d)};
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&/^(mexfilik|lisenziyalar)\.html$/.test(a.getAttribute('href'))){e.preventDefault();doc(a.getAttribute('href'))}else if(e.target.closest&&e.target.closest('#sLand'))setTimeout(turn)});
addEventListener('DOMContentLoaded',()=>{turn();const d=document.querySelector('#menu details');if(d){const a=document.createElement('a');a.href='lisenziyalar.html';a.style.color='inherit';a.textContent='Bütün lisenziya mətnləri';d.append(' ',a,'.')}});
/* AÇILIŞ ŞƏKLİ: qaraj hazır olana qədər tətbiqin öz şəkli görünür (OpeningView.java) */
{const t=setInterval(()=>{const g=$('go');if(!g||g.disabled||!open('menu'))return;clearInterval(t);requestAnimationFrame(()=>requestAnimationFrame(()=>N.ready()))},100)}
/* GERİ düyməsi: true = oyun özü həll etdi, false = tətbiqdən çıx */
window.__back=()=>{const d=$('appDoc');if(d)d.remove();else if(open('ld'))return true;
  else if(open('onl'))$('onX').click();
  else if(open('over'))$('oMenu').click();
  else if(open('mek'))return true;
  else if(open('menu')){const k=document.querySelector('#menu details[open]');if(!k)return false;k.open=false}
  else document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true}));
  return true};
})();
