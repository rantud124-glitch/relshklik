// Relsh Klik: Firebase version (login, shared posts, chat, followers, report/block/delete)
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signInWithCredential,signOut,deleteUser} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {initializeFirestore,collection,doc,getDoc,setDoc,deleteDoc,addDoc,query,where,orderBy,limit,onSnapshot,getDocs,getCountFromServer,serverTimestamp,writeBatch,increment,updateDoc,arrayUnion,arrayRemove} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";

try{const r0=new URLSearchParams(location.search).get('ref');if(r0)localStorage.setItem('rk.ref',r0)}catch(_){}
const PLAY_LINK='https://play.google.com/store/apps/details?id=com.yourname.relshklik'; // change after the app is live
const CATS=['All','Music','Food','Travel','Comedy','Fashion','Gaming','Study','Pets','Fitness'];
const ART={Music:['🎧','#ff9ccf','#b79cff'],Food:['🍕','#ffc857','#ff7a59'],Travel:['🌄','#6cc3ff','#b79cff'],Comedy:['😹','#ffd36e','#ff8fb8'],
 Fashion:['🧣','#ff9ccf','#ffd1a6'],Gaming:['🕹️','#7a8cff','#5fd6b0'],Study:['✏️','#ffe27a','#8fe3c3'],Pets:['🐕','#ffb88a','#ff8fb8'],Fitness:['🏃','#5fd6b0','#6cc3ff']};
const REASONS=['Spam','Nudity or sexual content','Hate or abuse','Violence','Fake or scam','Something else'];
const BGS=['#ffd1e3','#ffe2b8','#cfeeff','#e3d6ff','#ffd6d6','#d3f5e8','#fff0b8','#ffe5cc'];
const EMS=['🦊','🐼','🐰','🦄','🐯','🐸','🐥','🐻'];
const VER='1.0',REL=new Date('2026-12-03T00:00:00+05:30'),NEXT=new Date(REL.getTime());NEXT.setMonth(NEXT.getMonth()+2);

const app0=initializeApp(firebaseConfig);
const RK_V3=1;
const CLOUD='fzez84tc',PRESET='rkclip';
const LOGOIMG='data:image/webp;base64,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';
let auth;
try{auth=initializeAuth(app0,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver})}catch(_){auth=getAuth(app0)}
/* keep the login: ask the browser not to wipe our storage, and refresh the token whenever the app comes back */
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(ok=>{try{localStorage.setItem('rk.persist',ok?'1':'0')}catch(_){}}).catch(()=>{})}catch(_){}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&auth&&auth.currentUser)auth.currentUser.getIdToken().catch(()=>{})});
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(_){}
const okVid=s=>typeof s==='string'&&/^https:\/\/res\.cloudinary\.com\/[A-Za-z0-9_-]+\/video\/upload\/[^\s"'<>]+$/.test(s);
const thumbOf=s=>s.replace('/upload/','/upload/so_0,w_360,h_480,c_fill,f_jpg/').replace(/\.[A-Za-z0-9]+$/,'.jpg');
const db=initializeFirestore(app0,{experimentalAutoDetectLongPolling:true});

const $=id=>document.getElementById(id);
const S={uid:null,me:null,users:{},posts:[],following:{},followersN:0,blocked:{},banned:null,chats:[],tab:'home',cat:'All'};
const mem={step:'boot',busy:false};
const meta={};            // postId -> {likes,liked,comments}
let unsubs=[],unsubThread=null,unsubCm=null,pending=false;

/* ---------- helpers ---------- */
const esc=t=>{const d=document.createElement('div');d.textContent=t==null?'':String(t);return d.innerHTML};
const dfmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const daysLeft=()=>Math.max(0,Math.ceil((NEXT-new Date())/864e5));
const fmt=n=>n>=1e4?(n/1e3).toFixed(1)+'K':n>=1e3?(n/1e3).toFixed(1)+'K':String(n);
const hash=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const okImg=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
function ms(ts){return ts&&ts.toMillis?ts.toMillis():Date.now()}
function ago(ts){const s=Math.max(1,Math.floor((Date.now()-ms(ts))/1000));
  if(s<60)return 'just now';if(s<3600)return Math.floor(s/60)+'m ago';if(s<86400)return Math.floor(s/3600)+'h ago';return Math.floor(s/86400)+'d ago'}
function user(uid){const u=S.users[uid];if(!u)uNeed(uid);return u?{...u,id:uid}:{id:uid,name:'Someone',handle:'user',em:'🙂'}}
function avatar(u,size){if(okImg(u.pic))return `<div class="av${onCls(u)}" data-av="${esc(u.id||'')}" style="width:${size}px;height:${size}px;overflow:hidden"><img alt="" src="${u.pic}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`;
  return `<div class="av${onCls(u)}" data-av="${esc(u.id||'')}" style="background:${BGS[hash(u.id||u.handle)%BGS.length]};width:${size}px;height:${size}px;font-size:${Math.round(size*.5)}px">${esc(u.em||'🙂')}</div>`}
const IC={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 stage:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
 reel:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M10 8.5v7l6-3.5z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 chat:'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.2-4.5A8 8 0 1 1 21 12z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 heart:'<path d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.800-8 11-8 11z"/>',
 cmt:'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.2-4.5A8 8 0 1 1 21 12z"/>',
 send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
 moon:'<path d="M20 14.5A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z"/>',
 back:'<path d="M15 5l-7 7 7 7"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 bm:'<path d="M6 3h12v18l-6-5-6 5z"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
 grid:'<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/>',
 wa:'<path d="M21 12a9 9 0 0 1-13.400 7.800L3 21l1.300-4.400A9 9 0 1 1 21 12z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-1 .8c-1-.5-2-1.500-2.500-2.500l.8-1-1-2z"/>',
 save:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.700 21a2 2 0 0 1-3.400 0"/>',
 spark:'<path d="M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900z"/><path d="M19 16l.7 1.800L21.500 18.500l-1.800.7L19 21l-.7-1.800-1.800-.7 1.800-.7z"/>',
 share:'<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/>',
 hub:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6"/><circle cx="17.500" cy="9" r="2.500"/><path d="M17 14.200c2.600.2 4.500 2 4.500 5"/>',
 filter:'<path d="M4 6h9M19 6h1M4 12h3M13 12h7M4 18h11M21 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 note:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'
};
const HANDIMG='data:image/jpeg;base64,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';
const LOGO=(n)=>`<img class="logo-mark" src="${HANDIMG}" width="${n}" height="${n}" alt="" style="border-radius:24%;object-fit:cover;display:block">`;
const GLOGO='<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.500c3.500 0 6.600 1.200 9.100 3.500l6.800-6.800C35.800 2.400 30.300 0 24 0 14.600 0 6.500 5.400 2.600 13.200l7.900 6.100C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M46.500 24.500c0-1.600-.1-3.100-.4-4.500H24v9h12.700c-.6 3-2.300 5.500-4.800 7.200l7.600 5.900c4.400-4.100 7-10.100 7-17.600z"/><path fill="#FBBC05" d="M10.500 28.700c-.5-1.500-.8-3.100-.8-4.700s.3-3.200.8-4.700l-7.900-6.100C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.600-5.900c-2.100 1.400-4.900 2.300-8.300 2.300-6.300 0-11.600-4.200-13.500-9.800l-7.900 6.100C6.500 42.600 14.600 48 24 48z"/></svg>';

const ic=n=>`<svg viewBox="0 0 24 24">${IC[n]}</svg>`;
function toast(m){const e=document.createElement('div');e.className='toast';e.textContent=m;$('app').appendChild(e);setTimeout(()=>e.remove(),2600)}
function errMsg(e){const c=(e&&e.code)||'';
  if(c.includes('popup-closed')||c.includes('cancel'))return 'Login cancelled';
  if(c.includes('too-many-requests'))return 'Too many tries. Please wait a while and try again';
  if(c.includes('invalid-credential'))return 'Login failed. Please try again';
  if(c.includes('permission-denied'))return 'Not allowed. Please log in again';
  if(c.includes('network'))return 'No internet. Please check and retry';
  return 'Something went wrong. Please try again'}
const appURL=()=>location.origin+location.pathname;

/* ---------- auth ---------- */
const isNative=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
let FA=null;
function nativeAuth(){if(!FA){const C=window.Capacitor;FA=(C.Plugins&&C.Plugins.FirebaseAuthentication)||C.registerPlugin('FirebaseAuthentication')}return FA}
async function googleLogin(){
  if(isNative()){
    const r=await nativeAuth().signInWithGoogle();
    const t=r&&r.credential&&r.credential.idToken;
    if(!t)throw new Error('no-token');
    await signInWithCredential(auth,GoogleAuthProvider.credential(t));
  }else{
    await signInWithPopup(auth,new GoogleAuthProvider());
  }
}
function authView(){
  if(mem.step==='boot'){return `<div class="welcome"><div class="wbrand">${LOGO(76)}<b>Relsh<br>Klik</b></div><p>Opening the app...</p></div>`}
  if(mem.step==='wait'){return `<div class="welcome"><div class="wbrand">${LOGO(76)}<b>Relsh<br>Klik</b></div><h1>Connecting...</h1><p>Your internet is slow. You are logged in, just wait a little. Retrying automatically.</p><div class="wcard"><button class="gbtn" id="retryload"><span>Try again now</span></button></div></div>`}
  if(mem.step==='login'){
    return `<div class="welcome"><div class="wave" aria-hidden="true"></div>
    <div class="wbrand">${LOGO(76)}<b>Relsh<br>Klik</b></div>
    <h1>Welcome to Relsh Klik</h1><p>Share photos, clips, and moments with your circle.</p>
    <div class="wcard"><div style="margin-bottom:10px">${uiPicker()}</div><button class="gbtn" id="glogin">${GLOGO}<span>${mem.busy?'Please wait...':'Continue with Google'}</span></button></div>
    <div class="small wnote">By continuing, you agree to our <a href="privacy.html">Terms and Privacy Policy</a>.</div></div>`;
  }
  return `<div class="auth"><div class="wbrand small">${LOGO(52)}<b>Relsh Klik</b></div><h1>Set up your profile</h1>
    <div class="field"><input id="nm" maxlength="24" placeholder="Your name"></div>
    <div class="field"><span>@</span><input id="hd" maxlength="20" placeholder="username" autocapitalize="none"></div>
    <div class="small">Pick what you like (like channels on YouTube)</div><div class="pick" id="pk">${CATS.slice(1).map(c=>`<button class="chip" data-c="${c}">${c}</button>`).join('')}</div>
    <button class="btn" id="fin">${mem.busy?'Saving...':'Start'}</button><button class="small" id="lo">Log out</button></div>`;
}
function authBind(){
  if($('glogin'))$('glogin').onclick=async()=>{
    if(mem.busy)return;
    mem.busy=true;render(true);
    try{await googleLogin()}catch(e){toast(errMsg(e))}
    mem.busy=false;render(true)};
  if($('lo'))$('lo').onclick=()=>signOut(auth);
  if($('retryload'))$('retryload').onclick=()=>{if(auth.currentUser)loadUser(auth.currentUser)};
  if($('pk'))$('pk').onclick=e=>{const b=e.target.closest('.chip');if(b)b.classList.toggle('on')};
  if($('fin'))$('fin').onclick=async()=>{
    const n=$('nm').value.trim(),h=$('hd').value.trim().toLowerCase().replace(/[^a-z0-9._]/g,'');
    if(!n||h.length<3){toast('Add your name and a username (3+ letters)');return}
    if((await getDocs(query(collection(db,'users'),where('handle','==',h),limit(2)))).docs.some(d=>d.id!==S.uid)){toast('That username is taken');return}
    const cats=[...document.querySelectorAll('#pk .chip.on')].map(b=>b.dataset.c);
    mem.busy=true;render(true);
    try{
      const profile={name:n,handle:h,cats,em:EMS[hash(S.uid)%EMS.length],bio:'New on Relsh Klik ✨',createdAt:serverTimestamp()};
      try{const r1=localStorage.getItem('rk.ref');if(r1&&r1!==S.uid){const g=await getDoc(doc(db,'users',r1));if(g.exists())profile.refBy=r1}}catch(_){}
      profile.coins=0;
      await setDoc(doc(db,'users',S.uid),profile);
      S.me={...profile};startData();
    }catch(e){toast(errMsg(e))}
    mem.busy=false;render(true)};
}

/* ---------- data ---------- */
function stopData(){unsubs.forEach(u=>u());unsubs=[];if(unsubThread)unsubThread();if(unsubCm)unsubCm();unsubThread=unsubCm=null;
  prvStop();S.users={};S.posts=[];S.stories=[];S.following={};S.followersN=0;S.blocked={};S.banned=null;S.chats=[];S.notifs=[];S.reqs=[];S.requested={};S.asked={};mem.nsub=false;mem.sessDone=false}
function startData(){
  stopData();const uid=S.uid,D=(d,s)=>d.data({serverTimestamps:'estimate'});
  const sub=(q,fn)=>unsubs.push(onSnapshot(q,fn,e=>{if(e.code!=='permission-denied')toast(errMsg(e))}));
  sub(doc(db,'users',uid),d=>{if(!d.exists())return;S.users[uid]=d.data();if(onlySeen()){dotPaint();return}S.me=S.users[uid];dailyBonus();applyTheme();applyAccess();sessInit();sessCheck();notifStart();kitCheck();prvSync();rr()});
  sub(doc(db,'banned',uid),d=>{const was=!!S.banned;S.banned=d.exists()?d.data():null;if(S.banned&&window.__xovx)window.__xovx();if(was||S.banned)render(true)});
  postsSub();storiesSub();
  sub(query(collection(db,'posts'),where('authorId','==',uid)),s=>{mineList=s.docs.map(d=>({id:d.id,...D(d)}));prvMerge()});
  sub(collection(db,'users',uid,'following'),s=>{S.following={};s.forEach(d=>{S.following[d.id]=true;delete S.requested[d.id]});prvSync();rr()});
  sub(collection(db,'users',uid,'followers'),s=>{S.followersN=s.size;rr()});
  sub(query(collection(db,'calls'),where('to','==',uid),limit(10)),callIncoming);
  sub(collection(db,'users',uid,'blocked'),s=>{S.blocked={};s.forEach(d=>S.blocked[d.id]=true);rr()});
  sub(query(collection(db,'chats'),where('members','array-contains',uid)),s=>{S.chats=s.docs.map(d=>({id:d.id,...D(d)}));rr()});
}
async function ensureMeta(id){
  if(meta[id])return;meta[id]={likes:0,liked:false,comments:0};
  try{
    const [l,c,mine]=await Promise.all([getCountFromServer(collection(db,'posts',id,'likes')),getCountFromServer(collection(db,'posts',id,'comments')),getDoc(doc(db,'posts',id,'likes',S.uid))]);
    meta[id]={likes:l.data().count,comments:c.data().count,liked:mine.exists()};rr();
  }catch(e){}
}
function uset(id){const u=id===S.uid?S.me:S.users[id];if(!u)uNeed(id);return (u&&u.set)||{}}
function visible(p){
  if(S.blocked[p.authorId])return false;if(p.archived)return false;if(p.authorId===S.uid)return true;
  if((uset(S.uid).hc||[]).includes(p.cat))return false;
  if(uset(p.authorId).priv&&!S.following[p.authorId])return false;
  const my=uset(S.uid);if((my.muted||[]).includes(p.authorId))return false;
  const hw=my.hw||[];if(hw.length){const c=(p.cap||'').toLowerCase();if(hw.some(w=>c.includes(w)))return false}
  return true;
}
function fl(n){return uset(S.uid).hidecnt?'':fmt(n)}
const otherUsers=()=>(loadAll(),Object.keys(S.users).filter(id=>id!==S.uid&&!S.blocked[id]).map(user).sort((a,b)=>((b.rw&&b.rw.gold)?1:0)-((a.rw&&a.rw.gold)?1:0)));

/* ---------- views ---------- */
function postHTML(p){
  const u=user(p.authorId),m=meta[p.id]||{likes:0,liked:false,comments:0},mine=p.authorId===S.uid,a=ART[p.cat]||ART.Music;
  const arr=Array.isArray(p.imgs)?p.imgs.filter(okImg):[];
  const art=arr.length>1?`<div class="pcar">${arr.map(x=>`<img alt="Post by ${esc(u.name)}" src="${x}">`).join('')}</div><span class="pcnt">1/${arr.length}</span>`:okImg(p.img)?`<img alt="Post by ${esc(u.name)}" src="${p.img}">`:`<div style="width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,${a[1]},${a[2]})">${a[0]}</div>`;
  const f=S.following[p.authorId];
  return `<article class="post"><div class="phead">${avatar(u,40)}<div style="flex:1;min-width:0"><b>${esc(u.handle)}${bdg(p.authorId)}</b><small>${esc(p.cat)} · ${ago(p.createdAt)}${sponTag(p)}</small></div>
   ${mine?'':`<button class="cbtn ${f?'on':''}" data-fol="${p.authorId}">${fbl(p.authorId)}</button>`}<button class="dots" data-pm="${p.id}" aria-label="More">⋯</button></div>
   <div class="art">${art}${p.aud&&okVid(p.aud)?`<button class="pmus" data-aud="${p.aud}" aria-label="Play music">\u266b</button>`:''}<span class="tag">${ic('note')}${esc(p.cat)}</span></div>
   <div class="pact"><button data-like="${p.id}" class="${m.liked?'liked':''}" aria-label="Spark">${ic('spark')}<span>${fl(m.likes)}</span></button>
   <button data-cm="${p.id}" aria-label="Thoughts">${ic('cmt')}<span>${m.comments}</span></button>
   ${waA(p,u)}${favBtn(p)}</div>
   <div class="pcap"><b>${esc(u.handle)}</b> <span class="ctext${(p.cap||'').length>110?' clamp':''}">${esc(p.cap)}</span>${(p.cap||'').length>110?' <button class="more" data-more="1" type="button">more</button>':''}${trLink(p.cap)}</div></article>`;
}
function homeView(){
  const chips=`<div class="chips fchips">${CATS.map(c=>`<button class="chip ${S.cat===c?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>`;
  const list=S.posts.filter(p=>visible(p)&&p.kind!=='video'&&p.kind!=='long'&&(S.cat==='All'||p.cat===S.cat)).filter(feedFilt).sort(feedSort);
  return stStrip()+chips+(list.length?list.map(postHTML).join(''):`<div class="empty">${S.cat==='All'?'No posts yet. Be the first! Tap Create to share a photo.':'Nothing in '+esc(S.cat)+' yet. Be the first to post!'}</div>`);
}
function reelHTML(p){
  const u=user(p.authorId),m=meta[p.id]||{likes:0,liked:false,comments:0},mine=p.authorId===S.uid,f=S.following[p.authorId];
  return `<section class="reel" data-rid="${p.id}"><video src="${esc(vsrc(p.vid))}" poster="${esc(thumbOf(p.vid))}" playsinline loop preload="metadata"></video><div class="rplay" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div><button class="rmute" data-mute="1" type="button" aria-label="Sound">${mem.muted?'\ud83d\udd07':'\ud83d\udd0a'}</button>
   <div class="rside"><button data-like="${p.id}" class="${m.liked?'liked':''}" aria-label="Spark">${ic('spark')}<span>${fl(m.likes)}</span></button>
   <button data-cm="${p.id}" aria-label="Thoughts">${ic('cmt')}<span>${m.comments}</span></button>
   ${waA(p,u)}
   <button class="dots" data-pm="${p.id}" aria-label="More">\u22ef</button></div>
   <div class="rinfo"><div class="rwho">${avatar(u,34)}<b>@${esc(u.handle)}</b>${mine?'':`<button class="cbtn ${f?'on':''}" data-fol="${p.authorId}">${fbl(p.authorId)}</button>`}</div><p>${sponTag(p)}${esc(p.cap)}</p></div></section>`;
}
function reelsView(){
  const all=S.posts.filter(p=>p.kind==='video'&&okVid(p.vid)&&visible(p));
  const list=mem.cf==='circle'?all.filter(p=>p.authorId===S.uid||S.following[p.authorId]):all;
  const tg=`<button class="cplus" data-newclip="1" aria-label="Create">+</button><div class="ctoggle"><button data-cf="all" class="${mem.cf==='circle'?'':'on'}">Clips</button><button data-cf="circle" class="${mem.cf==='circle'?'on':''}">Circle</button></div><button class="cplus" data-newclip="1" aria-label="New clip">+</button><button class="gbtn ${mem.gest?'on':''}" data-gest="1"><i>\u270b</i><span class="gl"> Hands-free ${mem.gest?'ON':'OFF'}</span></button>`;
  if(!list.length)return `<div class="clips">${tg}<div class="cglass"><img class="eimg" src="${LOGOIMG}" alt=""><h3>${mem.cf==='circle'?'No clips from your Circle yet':'No clips yet'}</h3><p>${mem.cf==='circle'?'Connect with people to see their clips here.':'Be the first to share a short video.'}</p><button class="btn" data-newclip="1">Create a clip</button></div></div>`;
  return `<div class="clips">${tg}<div class="reels">${list.map(reelHTML).join('')}</div></div>`;
}
const hubSeg=t=>`<div class="hubseg"><button data-nav="me" class="${t==='me'?'on':''}">Profile</button><button data-nav="stage" class="${t==='stage'?'on':''}">Stage</button></div>`;
function chatId(a,b){return [a,b].sort().join('_')}
function chatView(){
  if(mem.thread){
    const u=user(mem.thread),msgs=mem.msgs||[];
    return `<div class="thread"><div class="thead"><button class="iconbtn" data-back="1" aria-label="Back">${ic('back')}</button>${avatar(u,40)}<div style="flex:1"><b>${esc(u.name)}</b><br><small>@${esc(u.handle)}</small></div><button type="button" class="callbtn" data-call="a:${u.id}" aria-label="Audio call">\ud83d\udcde</button><button type="button" class="callbtn" data-call="v:${u.id}" aria-label="Video call">\ud83d\udcf9</button><button class="dots" data-pu="${u.id}" aria-label="More">⋯</button></div>
     <div class="msgs" id="msgs">${thrHTML(u,msgs)}</div>
     <form class="mform" id="mf"><input id="mi" maxlength="300" placeholder="Message" autocomplete="off" aria-label="Message"><button class="btn" type="submit" aria-label="Send">${ic('send').replace('<svg','<svg style="width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2.2"')}</button></form></div>`;
  }
  const chats=S.chats.filter(c=>c.last).sort((a,b)=>ms(b.updatedAt)-ms(a.updatedAt)).map(c=>({c,u:user(c.members.find(x=>x!==S.uid))})).filter(x=>!S.blocked[x.u.id]);
  const inChat=new Set(chats.map(x=>x.u.id)),others=otherUsers().filter(u=>!inChat.has(u.id));
  const q=(mem.mq||'').trim().toLowerCase();
  const row=(u,sub,when)=>{const k=(u.name+' '+u.handle).toLowerCase();return `<button class="mrowc" data-th="${u.id}" data-k="${esc(k).replace(/"/g,'&quot;')}" ${q&&!k.includes(q)?'hidden':''}>${avatar(u,54)}<span class="grow"><b>${esc(u.name)}</b><small>${esc(sub)}</small></span>${when?`<em>${when}</em>`:''}</button>`};
  return `<div class="mhead"><h2>Messages</h2><button class="cbtn solid" id="newchat">+ New Chat</button></div>
   <input class="msearch" id="msq" type="search" placeholder="Search" aria-label="Search chats" value="${esc(mem.mq||'').replace(/"/g,'&quot;')}">
   <div class="stround">${stStrip()}</div>`+
   (chats.length?chats.map(x=>row(x.u,x.c.last,x.c.updatedAt?ago(x.c.updatedAt):'')).join(''):`<div class="empty">No chats yet. Tap New Chat to say hi.</div>`)+
   (others.length?`<div class="sec" id="startchat">Start a chat</div>`+others.map(u=>row(u,'@'+u.handle,'')).join(''):'');
}
document.addEventListener('input',e=>{
  if(e.target.id!=='msq')return;mem.mq=e.target.value;const q=mem.mq.trim().toLowerCase();
  document.querySelectorAll('.mrowc').forEach(r=>{r.hidden=!!q&&!r.dataset.k.includes(q)});
});
{const st=document.createElement('style');st.textContent=`
.msearch{display:block;width:calc(100% - 24px);margin:4px 12px;box-sizing:border-box;height:44px;border-radius:14px;border:0;padding:0 16px;font-size:15px;background:var(--soft,#eef5f4);color:inherit}
.stround .stbar{gap:12px;padding:10px 12px 6px}
.stround button.stile{width:68px;height:88px;border:0;border-radius:0;background:none;overflow:visible;color:inherit}
.stround button.stile img{width:68px;height:68px;border-radius:50%;box-sizing:border-box;border:3px solid var(--line,#d5e2e0);padding:2px}
.stround button.stile.new img{border-color:#ff5a4f}
.stround button.stile span{position:absolute;left:0;right:0;bottom:0;padding:0;background:none;text-align:center;font-size:11px}
.stround button.stile:not(:has(img)):not(.add)::before{content:'';display:block;width:68px;height:68px;border-radius:50%;background:linear-gradient(160deg,#10212b,#14b8a6)}
.stround button.stile.add i{width:68px;height:68px;box-sizing:border-box;border:2px dashed #14b8a6;border-radius:50%;display:grid;place-items:center;margin:0 0 20px}
.mrowc{display:flex;align-items:center;gap:12px;width:100%;background:none;border:0;color:inherit;text-align:left;padding:9px 14px}
.mrowc[hidden]{display:none}
.mrowc .av{border-radius:50%}
.mrowc .grow{flex:1;min-width:0}.mrowc b,.mrowc small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mrowc small{opacity:.65;font-size:13px}.mrowc em{font-style:normal;font-size:12px;opacity:.55;flex:none}
`;document.head.appendChild(st)}
function personRow(u,extra=''){const f=S.following[u.id];
  return `<div class="row">${avatar(u,40)}<div class="grow"><b>${esc(u.name)}</b><small>@${esc(u.handle)} · ${esc((u.cats||[]).slice(0,2).join(', '))}</small></div><button class="cbtn ${f?'on':''}" data-fol="${u.id}">${fbl(u.id)}</button>${extra}</div>`}
function resultsHTML(q){
  q=(q||'').trim().toLowerCase();
  const f=mem.sflt||'all',any=!!q||f!=='all';
  const cats=(f==='all'||f==='ch')?CATS.slice(1).filter(c=>!q||c.toLowerCase().includes(q)):[];
  const ppl=(any&&(f==='all'||f==='ppl'))?otherUsers().filter(u=>!q||(u.name+' '+u.handle+' '+(u.cats||[]).join(' ')).toLowerCase().includes(q)).slice(0,20):[];
  const posts=(any&&(f==='all'||f==='pst'))?S.posts.filter(p=>visible(p)&&p.kind!=='video'&&p.kind!=='long'&&(!q||(p.cap+' '+p.cat+' '+user(p.authorId).handle).toLowerCase().includes(q))).slice(0,f==='all'?6:20):[];
  const vids=(any&&(f==='all'||f==='vid'))?S.posts.filter(p=>visible(p)&&(p.kind==='video'||p.kind==='long')&&(!q||((p.cap||'')+' '+p.cat+' '+user(p.authorId).handle).toLowerCase().includes(q))).slice(0,f==='all'?6:20):[];
  let h='';
  if(cats.length)h+=`<div class="sec" style="margin:4px 2px">Channels</div><div class="pick" style="justify-content:flex-start">${cats.map(c=>`<button class="chip" data-sc="${c}">${ART[c]?ART[c][0]+' ':''}${c}</button>`).join('')}</div>`;
  if(ppl.length)h+=`<div class="sec" style="margin:8px 2px 4px">People</div>`+ppl.map(u=>personRow(u,`<button class="btn sm ghost" data-th="${u.id}">Chat</button>`)).join('');
  if(posts.length)h+=`<div class="sec" style="margin:8px 2px 4px">Posts</div>`+posts.map(p=>`<button class="row" data-sc="${p.cat}">${avatar(user(p.authorId),48)}<div class="grow"><b>@${esc(user(p.authorId).handle)}</b><small>${esc(p.cap)}</small></div></button>`).join('');
  if(vids.length)h+=`<div class="sec" style="margin:8px 2px 4px">Videos</div>`+vids.map(p=>`<button class="row" ${p.kind==='long'?`data-play="${p.id}"`:`data-sc="${p.cat}"`}>${avatar(user(p.authorId),48)}<div class="grow"><b>@${esc(user(p.authorId).handle)}</b><small>${p.kind==='long'?'Stage \u00b7 ':'Clip \u00b7 '}${esc(p.cap)}</small></div></button>`).join('');
  return h||`<div class="empty">No results for "${esc(q)}". Try a channel like Music or Food.</div>`;
}
const XCATS=['Trending',...CATS.slice(1)];
function exploreBody(q){
  if((q||'').trim()||(mem.sflt&&mem.sflt!=='all'))return resultsHTML(q);
  const x=mem.xcat||'Trending';
  const tiles=S.posts.filter(p=>visible(p)&&okImg(p.img)&&(x==='Trending'||p.cat===x)).slice(0,30);
  const people=otherUsers().slice(0,6);
  return (tiles.length?`<div class="mgrid">${tiles.map(p=>`<button class="mtile" data-sc="${p.cat}" aria-label="${p.cat}"><img alt="" src="${p.img}"><span class="mtag">${esc(p.cat)}</span></button>`).join('')}</div>`:`<div class="empty">${x==='Trending'?'Photos from everyone will show here.':'Nothing in '+esc(x)+' yet.'}</div>`)+
   (people.length?`<div class="sec">People to Connect</div>`+people.map(u=>personRow(u)).join(''):'');
}
function exploreView(){
  return `<div class="sfield" style="margin-top:4px">${ic('search')}<input id="sq" type="search" autocomplete="off" placeholder="Search Relsh Klik..." aria-label="Search"><button class="fic" id="sfbtn" type="button" aria-label="Filter">${ic('filter')}</button></div>
   <div class="chips" id="sflt" style="margin-top:8px;display:${mem.sfo?'flex':'none'}">${[['all','All'],['ppl','People'],['pst','Posts'],['vid','Videos'],['ch','Channels']].map(([k,l])=>`<button class="chip ${(mem.sflt||'all')===k?'on':''}" data-sf="${k}">${l}</button>`).join('')}</div>
   <div class="chips" style="margin-top:8px">${XCATS.map(c=>`<button class="chip ${(mem.xcat||'Trending')===c?'on':''}" data-xs="${c}">${c}</button>`).join('')}</div><div id="sres">${exploreBody('')}</div>`;
}
function profileView(){
  const me=user(S.uid);Object.assign(me,S.me||{});const mine=S.posts.filter(p=>p.authorId===S.uid&&p.kind!=='video'&&p.kind!=='long'&&!p.archived);
  const wa='https://wa.me/?text='+encodeURIComponent(`Connect with me on Relsh Klik: @${me.handle}\n${appURL()}`);
  const myVids=S.posts.filter(p=>p.authorId===S.uid&&p.kind==='video'&&okVid(p.vid));
  const grid=mine.length?`<div class="pgrid">${mine.map(p=>{const c=ART[p.cat]||ART.Music;return `<div class="ptile">${okImg(p.img)?`<img alt="" src="${p.img}">`:`<div style="width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,${c[1]},${c[2]})">${c[0]}</div>`}</div>`}).join('')}</div>`:
   `<div class="emptyp"><div class="eic eiclogo">${LOGO(84)}</div><h3>Create your first post</h3><p>Share your first moment on Relsh Klik.</p><button class="btn" id="fp">Create</button></div>`;
  const hubCards=`<div class="sec">Your tools</div><button class="invcard" id="ebtn" style="background:linear-gradient(135deg,#0f766e,#14b8a6)"><span>💰 My earnings<small>Ad earnings from Stage videos, video by video</small></span><i>›</i></button><button class="invcard" id="dlbtn" style="background:linear-gradient(135deg,#7c3aed,#db2777)"><span>🤝 Brand Deals<small>Do brand projects, earn 80%</small></span><i>›</i></button><button class="invcard" id="mkbtn" style="background:linear-gradient(135deg,#0f766e,#2563eb)"><span>📄 Media Kit<small>Your profile card to show brands</small></span><i>›</i></button><button class="rmbtn2" id="rmbtn"><span>🎙️ Party Room<small>Talk to friends on live voice</small></span><i>›</i></button><button class="invcard" id="invbtn"><span>🎁 Invite and Earn<small>${(S.me&&S.me.coins)||0} Spark Coins · bring friends, get rewards</small></span><i>›</i></button>`;
  return hubSeg('me')+`<div class="pcard"><div class="banner"><button class="iconbtn" id="menu" aria-label="Menu">${ic('menu')}</button></div>
   <div class="pbody"><div class="pav" id="pav">${avatar(me,76)}<span class="pedit">${ic('plus')}</span></div><div class="pinfo"><h2>${esc(me.name)}</h2><div class="phandle">@${esc(me.handle)}${bdg(S.uid)}${(me.cats||[]).length?`<span class="pill">${ic('note')}${esc(me.cats[0])}</span>`:''}</div></div>
   <div class="pstats"><div><b>${mine.length}</b><small>${mine.length===1?'Post':'Posts'}</small></div><div><b>${fmt(S.followersN)}</b><small>Connections</small></div><div><b>${Object.keys(S.following).length}</b><small>Circle</small></div></div>
   <div class="pbtns2"><button id="editp">Edit Profile</button><a id="shp" class="solid" target="_blank" rel="noopener" href="${wa}">Share Profile</a></div></div></div>
   ${(S.reqs||[]).length?`<button class="btn" data-reqopen="1">\ud83d\udd12 ${S.reqs.length} Connect request</button>`:''}<div class="pulse"><b>${ic('spark')}Creator Pulse</b><span>${fmt(S.followersN)} ${S.followersN===1?'connection':'connections'} · ${mine.length} ${mine.length===1?'post':'posts'}</span></div>
   <div class="ptabs2"><button data-pt="posts" class="${mem.pt==='clips'?'':'on'}">${ic('grid')}Posts</button><button data-pt="clips" class="${mem.pt==='clips'?'on':''}"><img class="tlogo" src="${LOGOIMG}" alt="">Clips</button></div>${mem.pt==='clips'?(myVids.length?`<div class="pgrid">${myVids.map(p=>`<button class="ptile vt" data-pv="${p.id}"><img alt="" src="${esc(thumbOf(p.vid))}"><span class="vplay">${ic('reel')}</span></button>`).join('')}</div>`:`<div class="emptyp"><img class="eimg" src="${LOGOIMG}" alt=""><h3>Create your first clip</h3><p>Record a short video with your camera.</p><button class="btn" data-newclip="1">Create a clip</button></div>`):grid}
   <div class="sec">People to Connect</div>`+(otherUsers().length?otherUsers().map(u=>personRow(u)).join(''):'<div class="empty">Invite friends to join Relsh Klik!</div>')+hubCards;
}
const sheet=inner=>`<div class="sheet"><div>${inner}</div></div>`;
const head=(t,id)=>`<div style="display:flex;justify-content:space-between;align-items:center"><h2>${t}</h2><button class="iconbtn" id="${id}" aria-label="Close">✕</button></div>`;
function createSheet(){
  const lg=mem.cm==='long',clip=mem.cm==='clip'||lg;
  const modes=`<div class="modes"><button data-mode="photo" class="${clip?'':'on'}">${ic('grid')}Photo</button><button data-mode="clip" class="${mem.cm==='clip'?'on':''}"><img src="${LOGOIMG}" alt="">Clip</button><button data-mode="long" class="${lg?'on':''}">${ic('stage')}Lambi</button></div>`;
  const media=clip?
   `${bigCard()}${mem.vurl?`<div class="vprev"><video src="${mem.vurl}" controls playsinline muted></video></div>`:`<div class="vpick"><img class="eimg" src="${LOGOIMG}" alt="">${lg?'':'<button class="btn" id="recbtn" type="button">Camera</button>'}<label class="btn ${lg?'':'ghost'}" for="vfile">Gallery</label>${lg?'<div class="small">Up to 10 minutes and 100 MB. If the video is big, lower its quality.</div>':''}<input type="file" id="vfile" hidden accept="video/*"></div>`}
    ${mem.vurl?`<button class="small" id="vclear" type="button">Remove this video</button>`:''}${CLOUD?'':'<div class="small">Video setup is not finished yet.</div>'}`:
   `${(mem.medias||[]).length?`<div class="cbw"><img class="cbig" alt="Preview" src="${mem.medias[0]}"><button class="cedit" data-pedit="0" type="button">\u270e Edit</button></div>`:`<div class="cpick"><img class="eimg" src="${LOGOIMG}" alt=""><b>New photo</b><div class="crow"><label class="btn" for="file">Gallery</label><label class="btn ghost" for="pcam">Camera</label></div></div>`}<div class="mstrip">${(mem.medias||[]).map((x,i)=>`<div class="mth"><img data-pedit="${i}" alt="Preview" src="${x}"><button data-mrm="${i}" type="button" aria-label="Remove">\u2715</button></div>`).join('')}${(mem.medias||[]).length&&(mem.medias||[]).length<6?`<label class="mth madd" for="file">+<small>${(mem.medias||[]).length?'Add photos':'Choose photo'}</small></label>`:''}</div><div class="small">Up to 6 photos in one post. Swipe to see them.</div><input type="file" id="file" hidden accept="image/*" multiple><input type="file" id="pcam" hidden accept="image/*" capture="environment">`;
  if(!clip)return photoSheet(modes);
  return sheet(head('Create','sx')+media+
   (lg?longForm():`<textarea id="cap" maxlength="200" placeholder="Write a caption..."></textarea><div class="small">Category</div><div class="pick" id="pc">${CATS.slice(1).map((c,i)=>`<button class="chip ${i===0?'on':''}" data-c="${c}">${c}</button>`).join('')}</div>`)+`
   ${(()=>{const k=upKind(),l=UP_LIM[k];return (typeof isAdmin==='function'&&isAdmin())?'':`<div class="small">Today: ${upToday(k)}/${l} used${k==='clip'?' \u00b7 Clips up to 60 sec':''}</div>`})()}${sponBlock()}<button class="btn" id="share">${mem.busy?(clip?'Uploading...':'Posting...'):'Share'}</button>`+modes).replace('class="sheet"','class="sheet cfull"');
}
function cmRows(){
  const my=uset(S.uid),hw=my.hw||[],hide=[].concat(my.restr||[],my.muted||[]);
  const pp=S.posts.find(x=>x.id===mem.cpost),mineP=!!pp&&pp.authorId===S.uid,pin=pp&&pp.pin;
  const list=(mem.cmts||[]).filter(c=>!(c.authorId&&c.authorId!==S.uid&&(hide.includes(c.authorId)||S.blocked[c.authorId]))&&!(hw.length&&hw.some(w=>(c.text||'').toLowerCase().includes(w))));
  const ids=new Set(list.map(c=>c.id)),kids={};list.forEach(c=>{if(c.rt&&ids.has(c.rt))(kids[c.rt]=kids[c.rt]||[]).push(c)});
  const act=(a,c,t)=>`<button type="button" data-cact="${a}:${esc(c.id)}">${t}</button>`;
  const closed=!!(pp&&pp.nocm)||(pp&&!mineP&&uset(pp.authorId).cmw==='none');
  const row=(c,child)=>{
    const lk=Array.isArray(c.likes)?c.likes:[],on=lk.includes(S.uid);
    return `<div class="cmrow ${child?'kid':''}">${c.id===pin&&!child?'<div class="cmpin">\ud83d\udccc Pinned</div>':''}<div class="cmline">${avatar(user(c.authorId),child?26:34)}<div><b>${esc(c.handle)}</b> <small>${ago(c.createdAt)}</small><p>${esc(c.text)}</p>${closed?'':`<button type="button" class="cmreply" data-creply="${esc(c.id)}">Reply</button>`}<button type="button" class="cmdot" data-cmo="${esc(c.id)}" aria-label="More">\u22ef</button></div><button type="button" class="cmlike ${on?'on':''}" data-clike="${esc(c.id)}" aria-label="Like"><i>${on?'\u2665':'\u2661'}</i><span>${lk.length||''}</span></button></div>${mem.cmo===c.id?`<div class="cmacts">${mineP&&!child?act('pin',c,c.id===pin?'Unpin':'Pin'):''}${mineP||c.authorId===S.uid?act('del',c,mem.cmsure===c.id?'Really delete?':'Delete'):''}${c.authorId!==S.uid?act('rep',c,'Report'):''}</div>`:''}</div>`};
  return list.filter(c=>!(c.rt&&ids.has(c.rt))).sort((a,b)=>(b.id===pin)-(a.id===pin)).map(c=>{
    const k=kids[c.id]||[],open=mem.copen&&mem.copen[c.id];
    return row(c)+(k.length?`<button type="button" class="cmmore" data-cmore="${esc(c.id)}">\u2014 ${open?'Hide replies':k.length+' view replies'}</button>${open?k.map(x=>row(x,true)).join(''):''}`:'');
  }).join('');
}
function cmSheet(){
  const my=uset(S.uid),hw=my.hw||[],hide=[].concat(my.restr||[],my.muted||[]);
  const pp=S.posts.find(x=>x.id===mem.cpost),mineP=!!pp&&pp.authorId===S.uid,pin=pp&&pp.pin;
  const rows=cmRows();
  const closed=!!(pp&&pp.nocm),off=pp&&!mineP&&uset(pp.authorId).cmw==='none';
  return sheet(head('Comments','cmx')+(mineP?`<button type="button" class="cmtog" data-cact="tog:">${closed?'Turn comments on':'Turn off comments on this post'}</button>`:'')+`<div class="cmlist">${rows||'<div class="empty">No thoughts yet.</div>'}</div>`+(closed?'<div class="small">Comments are off for this post.</div>':off?'<div class="small">This account has turned off comments.</div>':'<div class="cmemo">'+['\u2764\ufe0f','\ud83d\ude4c','\ud83d\udd25','\ud83d\udc4f','\ud83d\ude22','\ud83d\ude0d','\ud83d\ude2e','\ud83d\ude02'].map(x=>`<button type="button" data-emo="${x}">${x}</button>`).join('')+'</div>'+(mem.creply?`<div class="cmto">@${esc(mem.creply.handle)} · replying to<button type="button" data-crx="1" aria-label="Cancel">\u2715</button></div>`:'')+'<form class="cform" id="cmf"><input id="cmi" maxlength="120" placeholder="Write a comment" aria-label="Comment"><button class="btn sm" type="submit">Post</button></form>'));
}
function pmSheet(){
  const t=mem.pm;if(!t)return '';
  if(t.step==='reason'){
    return sheet(head('Why are you reporting this?','pmx')+`<div class="reasons">${REASONS.map(r=>`<button class="chip" data-rr="${esc(r)}">${esc(r)}</button>`).join('')}</div><div class="small">Our team reviews reports and removes content that breaks the rules.</div>`);
  }
  const mine=t.kind==='post'&&t.owner===S.uid;
  return sheet(head('Options','pmx')+(mine?`<button class="mrow warn" id="delpost">Delete this post</button>`:`<button class="mrow" id="rep">Report ${t.kind==='post'?'post':'user'}</button><button class="mrow" id="blk">Block @${esc(user(t.owner).handle)}</button>`+(isBoss()&&t.kind==='post'?`<button class="mrow warn" id="bossdel">Remove this post (owner)</button>`:'')+(isBoss()&&t.owner!==S.uid?`<button class="mrow warn" data-ban="block">Block account (owner)</button><button class="mrow warn" data-ban="wipe">Block and delete all their posts</button>`:'')));
}
function aboutSheet(){
  return sheet(head('About Relsh Klik','aboutx')+`<div class="about"><div class="ver"><span>Version</span><b>${VER}</b></div><div class="ver"><span>Released</span><b>${dfmt(REL)}</b></div><div class="ver"><span>Next update (every 2 months)</span><b>${dfmt(NEXT)}</b></div>
   <p class="small" style="text-align:left">${daysLeft()} days to go. Planned: clips (video), moments, and notifications.</p></div>`);
}
function menuSheet(){
  return sheet(head('Menu','menux')+`<button class="mrow" id="setbtn">${ic('grid')}Settings (50 systems)</button><button class="mrow" id="theme">${ic('moon')}Dark or light mode</button><button class="mrow" id="about">${ic('grid')}App info and updates</button>
   <a class="mrow linkrow" href="privacy.html">${ic('menu')}Privacy Policy and Rules</a><button class="mrow" id="logout">${ic('back')}Log out</button><button class="mrow warn" id="delacc">${ic('plus')}Delete my account</button>`);
}
function editSheet(){
  const m=S.me||{};
  return sheet(head('Edit profile','editx')+`<div class="eph">${avatar(Object.assign({id:S.uid},m),64)}<div class="ephb"><label class="btn sm" for="pfile">Choose photo</label><label class="btn sm ghost" for="pcam">Take selfie</label></div><input type="file" id="pfile" hidden accept="image/*"><input type="file" id="pcam" hidden accept="image/*" capture="user"></div><input class="plain" id="en" maxlength="24" placeholder="Name" value="${esc(m.name)}"><textarea class="plain" id="eb" maxlength="80" placeholder="Short bio">${esc(m.bio||'')}</textarea><button class="btn" id="esave">Save</button>`);
}
function delSheet(){
  return sheet(head('Delete account?','delx')+`<p class="small" style="text-align:left">This permanently deletes your profile and your posts. This cannot be undone.</p><button class="btn" style="background:#c0392b" id="delgo">${mem.busy?'Deleting...':'Yes, delete everything'}</button><button class="small" id="delx2">No, keep my account</button>`);
}

/* ---------- shell ---------- */
function typing(){const a=document.activeElement;return !!(a&&$('app').contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value&&a.type!=='file')}
function rr(){if(typing()){pending=true;return}if(mem.play)return;if(S.tab==='reels'&&!mem.sheet&&!mem.cpost&&document.querySelector('.reel video')){addReels();return}render()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(pending&&!typing()){pending=false;render()}},250));
function setG(){try{const ap=document.getElementById('app');if(ap)document.documentElement.style.setProperty('--g',Math.max(0,(innerWidth-ap.clientWidth)/2)+'px')}catch(_){}}
addEventListener('resize',setG);
function render(force){setG();
  const app=$('app');pending=false;liteTab();document.body.classList.toggle('instage',!!S.uid&&!!S.me&&S.tab==='stage'&&!mem.thread);document.body.classList.toggle('inclips',!!S.uid&&!!S.me&&S.tab==='reels'&&!mem.thread);document.body.classList.toggle('sheetopen',!!(mem.sheet||mem.cpost||mem.pm||mem.about||mem.menu||mem.set||mem.inv||mem.play||mem.nf||mem.kit||mem.xshare||mem.edit||mem.del));ensureFab();
  if(!S.uid||!S.me){app.innerHTML=authView();authBind();return}
  if(S.banned){document.body.classList.remove('instage','inclips','sheetopen');app.innerHTML=bannedView();$('banout').onclick=()=>signOut(auth);return}
  const v=$('view'),sy=v?v.scrollTop:0,key=S.tab+'|'+mem.thread;const rv0=document.querySelector('.reels'),rsy=rv0?rv0.scrollTop:0;
  const t=S.tab,main=t==='home'?homeView():t==='reels'?reelsView():t==='stage'?stageView():t==='chat'?chatView():t==='explore'?exploreView():profileView();
  const nav=[['home','Feed','home'],['reels','Clips','reel'],['chat','Messages','chat'],['explore','Search','search'],['me','Hub','hub']];
  const onTab=n=>n[0]===t||(n[0]==='me'&&t==='stage');
  app.innerHTML=`<div class="top"><div class="tbrand">${LOGO(30)}<span class="logo">Relsh Klik</span><small style="font-size:10px;font-weight:700;color:#12a594;margin-left:6px;align-self:flex-end">v82</small></div><button class="iconbtn" id="notif" aria-label="Notifications">${ic('bell')}${nUnseen()?'<i class="ndot"></i>':''}</button><button class="createbtn" id="plus" aria-label="Create">${ic('plus')}Create</button></div>
   <div class="view" id="view">${main}</div><nav class="nav" aria-label="Main">${nav.map(n=>`<button data-nav="${n[0]}" class="${onTab(n)?'on':''}" aria-label="${n[1]}">${n[0]==='reels'?`<img class="navlogo" src="${HANDIMG}" alt="">`:ic(n[2])}<span>${n[1]}</span></button>`).join('')}</nav>`+
   (mem.sheet?createSheet():'')+(mem.cpost?cmSheet():'')+(mem.pm?pmSheet():'')+(mem.about?aboutSheet():'')+(mem.menu?menuSheet():'')+(mem.set?setSheet():'')+(mem.inv?invSheet():'')+(mem.play?playSheet():'')+(mem.nf?nfSheet():'')+(mem.kit?kitSheet():'')+(mem.deal?dealSheet():'')+(mem.earn?earnSheet():'')+(mem.geo?geoSheet():'')+(mem.nc?ncSheet():'')+(mem.xshare?xshareSheet():'')+(mem.edit?editSheet():'')+(mem.del?delSheet():'');
  if(mem.sheet)bindCreate();
  const nv=$('view');if(nv&&mem.lastKey===key)nv.scrollTop=sy;mem.lastKey=key;
  const m=$('msgs');if(m)m.scrollTop=m.scrollHeight;
  const nr=document.querySelector('.reels');if(nr)bindReels(nr,rsy);
}

function bindReels(nr,sy){
  if(mem.io)mem.io.disconnect();
  const foc=mem.focus;mem.focus=null;
  if(foc){const t=nr.querySelector(`[data-rid="${foc}"]`);if(t)nr.scrollTop=t.offsetTop}else nr.scrollTop=sy||0;
  mem.io=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target.querySelector('video');if(!v)return;
    if(en.isIntersecting&&en.intersectionRatio>=.6){v.muted=!!mem.muted;const p=v.play();if(p&&p.catch)p.catch(()=>{v.muted=true;v.play().catch(()=>{})})}else{v.pause()}}),{root:nr,threshold:[0,.6,1]});
  nr.querySelectorAll('.reel').forEach(r=>mem.io.observe(r));
}

/* ---------- create post ---------- */
function shrink(file,cb,multi){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
  const hq=uset(S.uid).uq==='high',m=multi?(hq?900:640):(hq?1080:720),s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',multi?(hq?.78:.62):(hq?.85:.7)))};im.src=r.result};r.readAsDataURL(file)}
const UP_LIM={photo:10,clip:3,long:2},UP_MAXMB=100,UP_STAGE_CONN=10;
function upKind(){return mem.cm==='long'?'long':mem.cm==='clip'?'clip':'photo'}
function upToday(k){const t=Date.now()-864e5;return S.posts.filter(p=>p.authorId===S.uid&&ms(p.createdAt)>t&&((k==='photo'&&(p.kind==='photo'||!p.kind))||(k==='clip'&&p.kind==='video')||(k==='long'&&p.kind==='long'))).length}
function upCheck(k){
  if(typeof isAdmin==='function'&&isAdmin())return '';
  if(upToday(k)>=UP_LIM[k])return 'You have reached today’s limit ('+UP_LIM[k]+'). Upload again tomorrow.';
  return '';
}
function setVid(f,cb){
  const LIM=mem.cm==='long'?600:60;
  if(f.size<1000){toast('This video looks empty. Choose another one');return}
  if(mem.vurl)try{URL.revokeObjectURL(mem.vurl)}catch(_){}
  toast('Checking video...');
  const u=URL.createObjectURL(f),v=document.createElement('video');v.preload='metadata';
  let done=false;
  const ok=d=>{if(done)return;done=true;clearTimeout(tm);mem.vfile=f;mem.vurl=u;mem.vdur=isFinite(d)?Math.round(d):0;cb()};
  const tm=setTimeout(()=>{if(done)return;ok(0);toast('No preview, but the video will still upload')},5000);
  v.onloadedmetadata=()=>{if(done)return;const d=v.duration;if(isFinite(d)&&d>LIM){done=true;clearTimeout(tm);URL.revokeObjectURL(u);toast(mem.cm==='long'?'The video is longer than 10 minutes':'A clip cannot be longer than 60 seconds');return}ok(d)};
  v.onerror=()=>{if(done)return;ok(0);toast('No preview, but the video will still upload')};v.src=u;
}
function uploadVideo(file,onp){return new Promise((res,rej)=>{
  const x=new XMLHttpRequest();x.open('POST','https://api.cloudinary.com/v1_1/'+CLOUD+'/video/upload');
  x.upload.onprogress=e=>{if(e.lengthComputable)onp(Math.round(e.loaded/e.total*100))};
  x.onload=()=>{let j={};try{j=JSON.parse(x.responseText)}catch(_){}if(x.status>=200&&x.status<300&&j.secure_url)res(j);else rej(new Error((j.error&&j.error.message)||'Upload failed'))};
  x.onerror=()=>rej(new Error('No internet. Try again'));
  const f=new FormData();f.append('file',file);f.append('upload_preset',PRESET);x.send(f)})}
function bindCreate(){
  const lg=mem.cm==='long',clip=mem.cm==='clip'||lg;
  $('sx').onclick=()=>{if(mem.busy)return;mem.sheet=false;mem.media=mem.medias=null;mem.capDraft='';mem.ld=null;mem.thumb=null;mem.spon=false;mem.sbrand='';if(mem.vurl)try{URL.revokeObjectURL(mem.vurl)}catch(_){};mem.vurl=mem.vfile=null;mem.big=null;CMP.stop=true;mem.pi=0;audDrop();render(true)};
  $('pc').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;[...$('pc').children].forEach(x=>x.classList.remove('on'));b.classList.add('on')};
  if($('file'))$('file').onchange=async function(){const fs=[...this.files];this.value='';if(!fs.length)return;mem.capDraft=$('cap').value;saveLd();const cur=mem.medias||(mem.media?[mem.media]:[]);const room=6-cur.length;if(fs.length>room)toast('You can add up to 6 photos');const take=fs.slice(0,Math.max(0,room));const multi=cur.length+take.length>1;const out=[];for(const f of take){out.push(await new Promise(r=>shrink(f,r,multi)))}mem.medias=cur.concat(out);mem.media=mem.medias[0]||null;render(true)};
  if($('pcam')&&$('file'))$('pcam').onchange=$('file').onchange;
  document.querySelectorAll('[data-mrm]').forEach(b=>b.onclick=()=>{mem.capDraft=$('cap')?$('cap').value:'';mem.medias.splice(+b.dataset.mrm,1);mem.media=mem.medias[0]||null;render(true)});
  if($('vfile'))$('vfile').onchange=function(){const f=this.files[0];if(!f)return;
    const MB=mem.cm==='long'?100:40;if(f.size>cmpLim()){this.value='';mem.capDraft=$('cap').value;saveLd();mem.big=f;if(mem.vurl)try{URL.revokeObjectURL(mem.vurl)}catch(_){};mem.vurl=mem.vfile=null;render(true);return}mem.big=null;
    mem.capDraft=$('cap').value;saveLd();this.value='';setVid(f,()=>render(true))};
  if($('tfile'))$('tfile').onchange=function(){const f=this.files[0];if(!f)return;mem.capDraft=$('cap').value;saveLd();shrink(f,u=>{mem.thumb=u;render(true)})};
  if(lg&&mem.ld){}
  if($('vclear'))$('vclear').onclick=()=>{mem.capDraft=$('cap').value;saveLd();if(mem.vurl)try{URL.revokeObjectURL(mem.vurl)}catch(_){};mem.vurl=mem.vfile=null;render(true)};
  if($('recbtn'))$('recbtn').onclick=()=>{mem.capDraft=$('cap').value;saveLd();openRecorder()};
  if(mem.capDraft)$('cap').value=mem.capDraft;
  $('share').onclick=async()=>{
    if(mem.busy)return;
    {const m=upCheck(upKind());if(m){toast(m);return}}
    if(mem.spon&&!(mem.sbrand||'').trim()){toast('Write the brand name');return}
    const cap=$('cap').value.trim(),cat=($('pc').querySelector('.on')||{}).dataset.c||'Music';
    if(clip){
      if(!mem.vfile){toast('Record or choose a video first');return}
      if(lg&&!cap){toast('Write the video title first');return}
      if(!CLOUD){toast('Video setup is not finished yet');return}
      mem.busy=true;const sb=$('share');sb.textContent='Uploading 0%';sb.disabled=true;
      try{const r=await uploadVideo(mem.vfile,p=>{const b=$('share');if(b)b.textContent='Uploading '+p+'%'});
        if(!okVid(r.secure_url))throw new Error('Upload failed');
        await addDoc(collection(db,myCol()),{authorId:S.uid,cat,cap:cap||(lg?'My new video':'My new clip \u2728'),vid:r.secure_url,dur:Math.round(r.duration||mem.vdur||0),kind:lg?'long':'video',...spx(),...(lg?{desc:($('ldesc').value||'').trim().slice(0,1000),lang:$('llang').value,tags:($('ltags').value||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean).slice(0,5),vis:$('lvis').value,...(mem.thumb?{thumb:mem.thumb}:{})}:{}),createdAt:serverTimestamp()});
        mem.sheet=false;mem.capDraft='';mem.ld=null;mem.thumb=null;mem.spon=false;mem.sbrand='';try{URL.revokeObjectURL(mem.vurl)}catch(_){};mem.vurl=mem.vfile=null;S.tab=lg?'stage':'reels';mem.cf='all';toast(lg?'Video posted! \ud83c\udf89':'Clip posted! \ud83c\udf89');rewardFirstPost();afterPost()}
      catch(e){toast(errMsg(e))}
      mem.busy=false;render(true);return}
    const ims=(mem.medias&&mem.medias.length)?mem.medias:(mem.media?[mem.media]:[]);
    if(!ims.length){toast('Choose a photo first');return}
    if(ims.reduce((t,x)=>t+x.length,0)>930000){toast('The photos are too heavy. Choose fewer photos');return}
    mem.capDraft=$('cap').value;mem.busy=true;render(true);
    try{let snd={};if(mem.aud){if(!CLOUD)throw new Error('Music setup is not finished yet');toast('Uploading music...');const r=await uploadVideo(mem.aud.file,()=>{});if(!okVid(r.secure_url))throw new Error('Upload failed');snd={aud:r.secure_url}}
      await addDoc(collection(db,myCol()),{...snd,authorId:S.uid,cat,cap:cap||'My new post \u2728',img:ims[0],...(ims.length>1?{imgs:ims}:{}),kind:'photo',...spx(),createdAt:serverTimestamp()});
      mem.sheet=false;mem.media=mem.medias=null;mem.capDraft='';mem.pi=0;audDrop();S.tab='home';S.cat='All';toast('Posted! \ud83c\udf89');rewardFirstPost();afterPost()}catch(e){toast(errMsg(e))}
    mem.busy=false;render(true)};
}
/* ---------- actions ---------- */
async function toggleFollow(id){
  if(!S.following[id]&&(uset(id).priv||S.requested[id]))return reqToggle(id);
  const f=!S.following[id];
  if(f)S.following[id]=true;else delete S.following[id];render(true);
  try{const b=writeBatch(db);const a=doc(db,'users',S.uid,'following',id),c=doc(db,'users',id,'followers',S.uid);
    if(f){b.set(a,{at:serverTimestamp()});b.set(c,{at:serverTimestamp()})}else{b.delete(a);b.delete(c)}
    await b.commit();if(f)notify(id,'fol');toast(f?'Connected with '+user(id).name+' ✅':'Disconnected')}catch(e){toast(errMsg(e))}
}
async function toggleLike(id){
  const m=meta[id]||(meta[id]={likes:0,liked:false,comments:0});m.liked=!m.liked;m.likes+=m.liked?1:-1;
  const rb=S.tab==='reels'&&document.querySelector(`.reel [data-like="${id}"]`);const pb=mem.play&&document.querySelector('.splayer [data-like="'+id+'"]');if(pb){pb.classList.toggle('liked',m.liked);const sp=pb.querySelector('span');if(sp)sp.textContent=fl(m.likes)+' Spark'}else if(rb){rb.classList.toggle('liked',m.liked);const sp=rb.querySelector('span');if(sp)sp.textContent=fl(m.likes)}else render(true);
  try{const r=doc(db,'posts',id,'likes',S.uid);if(m.liked){await setDoc(r,{at:serverTimestamp()});sparkBonus(id,m.likes);notify((S.posts.find(x=>x.id===id)||{}).authorId,'like',id)}else await deleteDoc(r)}catch(e){toast(errMsg(e))}
}
function openComments(id){
  mem.cpost=id;mem.cmts=[];mem.cmo=mem.cmsure=mem.creply=null;mem.copen={};if(unsubCm)unsubCm();
  unsubCm=onSnapshot(query(collection(db,'posts',id,'comments'),orderBy('createdAt'),limit(100)),s=>{mem.cmts=s.docs.map(d=>({id:d.id,...d.data({serverTimestamps:'estimate'})}));if(meta[id])meta[id].comments=s.size;cmPaint()},()=>{});
  render(true);
}
function closeComments(){if(unsubCm)unsubCm();unsubCm=null;mem.cpost=null;render(true)}
async function openThread(uid){
  if(uid!==S.uid&&uset(uid).msgw==='none'){toast('This user has turned off messages');return}
  mem.thread=uid;mem.msgs=[];S.tab='chat';mem.search=false;render(true);
  const cid=chatId(S.uid,uid);
  const listen=()=>{if(mem.thread!==uid)return;if(unsubThread)unsubThread();
    unsubThread=onSnapshot(query(collection(db,'chats',cid,'messages'),orderBy('createdAt'),limit(200)),s=>{mem.msgs=s.docs.map(d=>d.data({serverTimestamps:'estimate'}));thrPaint()},e=>toast(errMsg(e)))};
  const known=(S.chats||[]).some(c=>(c.members||[]).includes(uid));
  if(known)listen();
  try{await setDoc(doc(db,'chats',cid),{members:[S.uid,uid]},{merge:true})}catch(e){toast(errMsg(e));return}
  if(known)return;
  listen();
}
function closeThread(){if(unsubThread)unsubThread();unsubThread=null;mem.thread=null;mem.msgs=[];render(true)}
async function sendMsg(text){
  if(uset(mem.thread).msgw==='none'){toast('This user has turned off messages');return}
  const cid=chatId(S.uid,mem.thread);
  try{await Promise.all([setDoc(doc(db,'chats',cid),{members:[S.uid,mem.thread],last:text.slice(0,60),updatedAt:serverTimestamp()},{merge:true}),
    addDoc(collection(db,'chats',cid,'messages'),{senderId:S.uid,text,createdAt:serverTimestamp()})])}catch(e){toast(errMsg(e))}
}
async function sendReport(reason){
  const t=mem.pm;
  try{await addReport({reporterId:S.uid,type:t.kind,targetId:t.id,targetUserId:t.owner,reason,createdAt:serverTimestamp()});toast('Thanks. We will review this.')}catch(e){toast(errMsg(e))}
  mem.pm=null;render(true);
}
async function blockUser(uid){
  try{const b=writeBatch(db);b.set(doc(db,'users',S.uid,'blocked',uid),{at:serverTimestamp()});b.delete(doc(db,'users',S.uid,'following',uid));b.delete(doc(db,'users',uid,'followers',S.uid));await b.commit();
    if(mem.thread===uid)closeThread();toast('Blocked. You will not see their posts.')}catch(e){toast(errMsg(e))}
  mem.pm=null;render(true);
}
/* owner = the one email the database rules also trust */
const isBoss=()=>ADMIN_MAILS.includes((((auth.currentUser||{}).email)||'').toLowerCase());
function dropPost(id){Object.keys(extraList).forEach(k=>{extraList[k]=extraList[k].filter(p=>p.id!==id)});storyList=storyList.filter(p=>p.id!==id);prvMerge()}
async function deletePost(id){
  try{await deleteDoc(doc(db,cOf(id),id));dropPost(id);toast('Post deleted')}catch(e){toast(errMsg(e))}
  mem.pm=null;render(true);
}
async function deleteAccount(){
  mem.busy=true;render(true);
  try{
    const posts=await getDocs(query(collection(db,'posts'),where('authorId','==',S.uid)));
    for(const d of posts.docs)await deleteDoc(d.ref);
    try{const pp=await getDocs(query(collection(db,'pposts'),where('authorId','==',S.uid)));for(const d of pp.docs)await deleteDoc(d.ref)}catch(_){}
    for(const col of ['following','blocked']){const s=await getDocs(collection(db,'users',S.uid,col));for(const d of s.docs)await deleteDoc(d.ref)}
    try{await setDoc(doc(db,'users',S.uid,'private','geo'),{loc:null})}catch(_){}
    await deleteDoc(doc(db,'users',S.uid));
    try{await deleteUser(auth.currentUser)}
    catch(e){if(e.code==='auth/requires-recent-login'){try{localStorage.setItem('rk.del','1')}catch(_){}toast('Please log in once more to finish deleting your account');await signOut(auth)}else throw e}
  }catch(e){toast(errMsg(e))}
  mem.busy=false;mem.del=false;mem.menu=false;render(true);
}


/* ---------- RK_GEST: hands-free control with the front camera (hand tracking) ---------- */
const GV='0.10.14';
const gs={on:false,stream:null,vid:null,cv:null,pip:null,hl:null,raf:0,last:0,g:null,dot:null,has:false,px:0,py:0,tx:0,ty:0,ys:null,pend:0,mom:0,vel:0,drag:false,sizes:[],dh:[],of:null,seenT:0,lastHi:null,pose:null,cand:null,cn:0,ft:0,lct:-1};
/*RK_G3*/
function handInfo(L){
  const d=(a,b)=>Math.hypot(L[a].x-L[b].x,L[a].y-L[b].y);
  const ext=(t,p)=>d(t,0)>d(p,0)*1.08;
  const f=[ext(8,6),ext(12,10),ext(16,14),ext(20,18)],n=f.filter(Boolean).length,size=d(0,9)||.1;
  const thumbOut=d(4,5)>size*0.65;
  const pinch=d(4,8)<size*0.38&&n>=1;
  return {n,open:n===4&&thumbOut,four:n===4&&!thumbOut,three:n===3&&f[0]&&f[1]&&f[2],two:n===2&&f[0]&&f[1],
    pointer:n===1&&f[0],fist:n===0&&!pinch,pinch,y:(L[0].y+L[5].y+L[9].y+L[13].y+L[17].y)/5,ty:L[8].y,tx:L[8].x,size};
}
function newG(){return {seen:0,hist:[],cool:0,pinT:0,fistT:0,hk:null,ht:0,hp:0,blk:null,blkT:0}}
/* discrete actions; ctx.clips = we are on the Clips tab */
function gestStep(g,info,t,clips){
  if(clips===undefined)clips=true;
  if(!info){g.seen=0;g.hist=[];g.pinT=0;g.fistT=0;g.hk=null;g.hp=0;return null}
  if(!g.seen)g.seen=t;
  if(t-g.seen<350||t<g.cool)return null;
  /* show 2 / 3 / 4 fingers for 1 second = Clips / Search / Hub */
  const k=info.two?'go:reels':info.three?'go:explore':info.four?'go:me':null;
  if(k){if(g.hk!==k){g.hk=k;g.ht=t}g.hp=(t-g.ht)/1000;
    if(t-g.ht>1000){g.hk=null;g.hp=0;g.cool=t+1500;g.hist=[];return k}return null}
  g.hk=null;g.hp=0;
  if(clips&&(info.open||info.pointer)){
    const y=info.pointer?info.ty:info.y;
    g.hist.push([t,y]);while(g.hist.length&&t-g.hist[0][0]>500)g.hist.shift();
    const o=g.hist[0];
    if(o&&t-o[0]>=120){const dy=y-o[1];
      if(dy<-0.11&&!(g.blk==='next'&&t<g.blkT)){g.hist=[];g.cool=t+700;g.blk='prev';g.blkT=t+2000;return 'next'}
      if(dy>0.11&&!(g.blk==='prev'&&t<g.blkT)){g.hist=[];g.cool=t+700;g.blk='next';g.blkT=t+2000;return 'prev'}}
  }else g.hist=[];
  if(clips){if(info.pinch){if(!g.pinT)g.pinT=t;if(t-g.pinT>300){g.pinT=0;g.cool=t+2500;return 'like'}}else g.pinT=0}
  if(info.fist){if(!g.fistT)g.fistT=t;
    if(clips){if(t-g.fistT>800){g.fistT=0;g.cool=t+1200;return 'pause'}}
    else if(t-g.fistT>1200){g.fistT=0;g.cool=t+1500;return 'go:home'}
  }else g.fistT=0;
  return null;
}
window.__rkGest={handInfo,gestStep,newG};
const GNAME={home:'Feed',reels:'Clips',stage:'Stage',explore:'Search',me:'Hub'};
function gAct(a){
  if(a==='party'){rmOpenList();return}
  if(a&&a.indexOf('go:')===0){const t=a.slice(3);const b=document.querySelector('.nav [data-nav="'+t+'"]');if(b&&S.tab!==t){b.click();toast('\u2192 '+(GNAME[t]||t))}return}
  const nr=document.querySelector('.reels');if(!nr)return;
  const rs=[...nr.querySelectorAll('.reel')],h=nr.clientHeight||1,now0=performance.now();let i=Math.max(0,Math.min(rs.length-1,Math.round(nr.scrollTop/h)));if(gs.tgtT>now0&&gs.tgt!=null&&(a==='next'||a==='prev'))i=gs.tgt;const go=j=>{gs.tgt=j;gs.tgtT=now0+650;nr.scrollTo({top:j*h,behavior:'smooth'})};
  if(a==='next'){go(Math.min(rs.length-1,i+1));toast('\u2b06\ufe0f Next clip')}
  else if(a==='prev'){go(Math.max(0,i-1));toast('\u2b07\ufe0f Previous clip')}
  else if(a==='like'){const id=rs[i]&&rs[i].dataset.rid;if(id){toggleLike(id);toast('\u2764\ufe0f Spark')}}
  else if(a==='pause'){const v=rs[i]&&rs[i].querySelector('video');if(v){if(v.paused)v.play().catch(()=>{});else v.pause()}}
}
/* ----- pointer dot, click, smooth scroll (Feed / Search / Hub) ----- */
const clamp01=v=>Math.max(0,Math.min(1,v));
function gScroller(){
  let el=document.elementFromPoint(innerWidth/2,innerHeight/2);
  while(el&&el!==document.body){const o=getComputedStyle(el).overflowY;if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+2&&!el.classList.contains('reels'))return el;el=el.parentElement}
  return document.getElementById('view');
}
function gClick(x,y){
  const el=document.elementFromPoint(x,y);if(!el)return;
  if(el.matches&&el.matches('input,textarea'))el.focus();
  el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window,clientX:x,clientY:y}));
  if(gs.dot){gs.dot.classList.add('hit');setTimeout(()=>gs.dot&&gs.dot.classList.remove('hit'),250)}
}
function gDotReset(){gs.ax=null;gs.lock=false;gs.sizes=[];gs.dh=[]}
function gDotHide(){if(gs.dot){gs.dot.style.opacity='0';gs.dot.style.setProperty('--p','0%')}gs.has=false}
function gPointer(hi,now){
  const dot=gs.dot;if(!dot)return;
  if(!hi||!hi.pointer){gDotHide();gDotReset();return}
  const X=clamp01(((1-hi.tx)-0.12)/0.76),Y=clamp01((hi.ty-0.08)/0.7);
  gs.tx=X*innerWidth;gs.ty=Y*innerHeight;
  if(!gs.has){gs.px=gs.tx;gs.py=gs.ty;gs.has=true}
  dot.style.opacity='1';
  /* dwell: keep the dot still for 1 second = click */
  if(gs.ax==null||Math.hypot(gs.px-gs.ax,gs.py-gs.ay)>34){gs.ax=gs.px;gs.ay=gs.py;gs.at=now;gs.lock=false}
  const p=gs.lock?0:Math.min(1,(now-gs.at)/1000);dot.style.setProperty('--p',(p*100)+'%');
  if(!gs.lock&&p>=1){gs.lock=true;gClick(gs.px,gs.py);dot.style.setProperty('--p','0%')}
  /* air tap: finger pushed towards the camera quickly */
  gs.sizes.push([now,hi.size]);gs.dh.push([now,gs.px,gs.py]);
  while(gs.sizes.length&&now-gs.sizes[0][0]>350)gs.sizes.shift();while(gs.dh.length&&now-gs.dh[0][0]>500)gs.dh.shift();
  if(now>(gs.tapCool||0)&&gs.sizes.length>3){
    const mn=Math.min(...gs.sizes.map(s=>s[1]));
    if(hi.size>mn*1.24){const o=gs.dh[0];if(Math.hypot(gs.px-o[1],gs.py-o[2])<60){gs.tapCool=now+900;gClick(o[1],o[2]);gs.sizes=[]}}
  }
}
function gScroll(hi,now){
  if(hi&&hi.open){
    const ys=gs.ys==null?hi.y:gs.ys+(hi.y-gs.ys)*0.5;
    if(gs.ys!=null){
      let dy=ys-gs.ys;if(Math.abs(dy)<0.003)dy=0;
      const px=-dy*innerHeight*2.4;gs.pend=(gs.pend||0)+px;gs.vel=(gs.vel||0)*0.6+px*0.4;gs.drag=true;
    }
    gs.ys=ys;gs.mom=0;
  }else{
    if(gs.drag){gs.drag=false;gs.ys=null;const v=gs.vel||0;gs.vel=0;
      if(Math.abs(v)>26)gFling(v)}
    else gs.ys=null;
  }
}
function gFling(v){
  const sc=gScroller();if(!sc)return;
  if(S.tab==='home'){
    const posts=[...sc.querySelectorAll('.post')],base=sc.getBoundingClientRect().top;
    const n=1;let tgt=null;
    if(v>0){const c=posts.filter(p=>p.getBoundingClientRect().top-base>80);tgt=c[n-1]||c[c.length-1]}
    else{const c=posts.filter(p=>p.getBoundingClientRect().top-base<-80).reverse();tgt=c[n-1]||c[c.length-1]||null;if(!tgt)sc.scrollTo({top:0,behavior:'smooth'})}
    if(tgt){sc.scrollTo({top:sc.scrollTop+tgt.getBoundingClientRect().top-base,behavior:'smooth'});gs.pend=0;return}
  }
  gs.mom=v*1.4;
}
function gFrame(now){
  const dt=Math.min(64,Math.max(1,now-(gs.ft||now)));gs.ft=now;const k=dt/16.7;
  const sc=gs.pend||gs.mom?gScroller():null;
  if(sc){
    if(gs.pend){const a=gs.pend*(1-Math.exp(-dt/55));gs.pend-=a;if(Math.abs(gs.pend)<0.5)gs.pend=0;sc.scrollTop+=a}
    if(gs.mom){sc.scrollTop+=gs.mom*k;gs.mom*=Math.pow(0.93,k);if(Math.abs(gs.mom)<0.4)gs.mom=0}
  }
  if(gs.dot&&gs.has){
    const dd=Math.hypot(gs.tx-gs.px,gs.ty-gs.py),f=Math.min(1,(1-Math.exp(-dt/38))*(1+dd/160));
    gs.px+=(gs.tx-gs.px)*f;gs.py+=(gs.ty-gs.py)*f;
    gs.dot.style.transform='translate3d('+(gs.px-18)+'px,'+(gs.py-18)+'px,0)'}
}
/* smoothing: One-Euro filter on every landmark = steady dot, no shaking */
function oeF(s,v,t){
  if(s.x==null){s.x=v;s.t=t;s.dx=0;return v}
  const dt=Math.max(.001,(t-s.t)/1000);s.t=t;
  const al=c=>1/(1+1/(2*Math.PI*c)/dt);
  s.dx+=al(1.2)*((v-s.x)/dt-s.dx);
  s.x+=al(1.6+6*Math.abs(s.dx))*(v-s.x);return s.x;
}
function gSmooth(L,t){
  if(!gs.of)gs.of=L.map(()=>({x:{x:null},y:{x:null}}));
  return L.map((p,i)=>({x:oeF(gs.of[i].x,p.x,t),y:oeF(gs.of[i].y,p.y,t),z:p.z||0}));
}
/* a hand pose must hold for 2 frames before it counts: no flicker between poses */
const gLab=i=>i.pinch?'p':i.two?'2':i.three?'3':i.four?'4':i.open?'o':i.pointer?'1':i.fist?'f':'?';
function gStable(i){
  const l=gLab(i);
  if(l===gs.pose||gs.pose==null){gs.pose=l;gs.cand=null;gs.cn=0;return i}
  if(l===gs.cand)gs.cn++;else{gs.cand=l;gs.cn=1}
  if(gs.cn>=2){gs.pose=l;gs.cand=null;gs.cn=0;return i}
  const o=gs.lastHi;if(!o)return i;
  return Object.assign({},o,{y:i.y,ty:i.ty,tx:i.tx,size:i.size});
}
async function loadHands(){
  if(gs.hl)return gs.hl;
  const base='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@'+GV;
  const m=await import(base+'/vision_bundle.mjs');
  const fs=await m.FilesetResolver.forVisionTasks(base+'/wasm');
  const opt=d=>({baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',delegate:d},runningMode:'VIDEO',numHands:1});
  try{gs.hl=await m.HandLandmarker.createFromOptions(fs,opt('GPU'))}catch(_){gs.hl=await m.HandLandmarker.createFromOptions(fs,opt('CPU'))}
  return gs.hl;
}
function gLoop(){
  if(!gs.on)return;
  gs.raf=requestAnimationFrame(gLoop);
  const now=performance.now();gFrame(now);
  const v=gs.vid;if(!v||v.readyState<2||!gs.hl)return;
  if(now-gs.last<20)return;
  if(v.currentTime===gs.lct&&now-gs.last<150)return;
  gs.last=now;gs.lct=v.currentTime;
  let r;try{r=gs.hl.detectForVideo(v,now)}catch(_){return}
  let L=r&&r.landmarks&&r.landmarks[0];
  if(L){L=gSmooth(L,now);gs.seenT=now}else if(now-gs.seenT>350){gs.of=null;gs.pose=null}
  const c=gs.cv.getContext('2d');c.clearRect(0,0,gs.cv.width,gs.cv.height);
  if(L){c.fillStyle='#ff6b63';L.forEach(p=>{c.beginPath();c.arc(p.x*gs.cv.width,p.y*gs.cv.height,2.5,0,7);c.fill()})}
  let hi=L?gStable(handInfo(L)):null;
  if(hi)gs.lastHi=hi;else if(gs.lastHi&&now-gs.seenT<160)hi=gs.lastHi;
  const clips=S.tab==='reels'&&!mem.thread&&document.body.classList.contains('inclips');
  if(!clips){gPointer(hi,now);gScroll(hi,now)}else{gDotHide();gDotReset();gs.ys=null;gs.drag=false}
  const a=gestStep(gs.g,hi,now,clips);if(a)gAct(a);
  const lb=gs.pip&&gs.pip.querySelector('.glab');
  if(lb)lb.textContent=!hi?'Show your hand':hi.pinch?'\ud83d\udc4c Like':hi.two?'\u270c\ufe0f Clips':hi.three?'\ud83e\udd1f Search':hi.four?'\ud83d\udd96 Hub':hi.open?'\u270b Scroll':hi.pointer?'\u261d\ufe0f Dot':hi.fist?'\u270a Mutthi':'...';
}
function ensureFab(){
  let b=document.getElementById('ghf');const show=!!(S.uid&&S.me);
  if(!b){b=document.createElement('button');b.id='ghf';b.type='button';b.innerHTML='\u270b';b.setAttribute('aria-label','Hands-free');
    b.addEventListener('click',()=>{if(mem.gest)stopGesture();else startGesture()});document.body.appendChild(b)}
  b.hidden=!show;b.classList.toggle('on',!!mem.gest);
  const oldv=document.getElementById('gvf');if(oldv)oldv.remove();
  if(mem.voice){mem.voice=false;try{gs.vr&&gs.vr.stop()}catch(_){}gs.vr=null}
}
function stopGesture(){
  gs.on=false;mem.gest=false;cancelAnimationFrame(gs.raf);
  if(gs.stream)gs.stream.getTracks().forEach(t=>t.stop());gs.stream=null;
  if(gs.pip)gs.pip.remove();gs.pip=gs.vid=gs.cv=null;
  if(gs.dot)gs.dot.remove();gs.dot=null;gs.has=false;gs.pend=0;gs.mom=0;gs.ys=null;
  ensureFab();
  const b=document.querySelector('[data-gest]');if(b){b.classList.remove('on');b.innerHTML='<i>\u270b</i><span class="gl"> Hands-free OFF</span>'}
}
async function startGesture(){
  if(gs.on)return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Camera is not supported here');return}
  gs.on=true;mem.gest=true;ensureFab();
  const b=document.querySelector('[data-gest]');if(b){b.classList.add('on');b.innerHTML='<i>\u270b</i><span class="gl"> Hands-free ON</span>'}
  try{
    gs.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:320},height:{ideal:240},frameRate:{ideal:30}},audio:false});
    const pip=document.createElement('div');pip.id='gpip';
    pip.innerHTML='<video playsinline muted autoplay></video><canvas width="96" height="128"></canvas><div class="glab">Show your hand</div>';document.body.appendChild(pip);
    gs.pip=pip;gs.vid=pip.querySelector('video');gs.cv=pip.querySelector('canvas');gs.vid.srcObject=gs.stream;
    const dot=document.createElement('div');dot.id='gdot';document.body.appendChild(dot);gs.dot=dot;
    toast('Loading hand tracking... (first time takes a few seconds)');
    await loadHands();
    if(!gs.on)return;
    gs.g=newG();gDotReset();toast('Hands-free ON: \u261d\ufe0f finger = dot (hold 1 sec = click), \u270b hand up/down = scroll');
    gs.raf=requestAnimationFrame(gLoop);
  }catch(e){stopGesture();toast((e&&e.name==='NotAllowedError')?'Please allow camera to use hands-free':'Hands-free could not start. Check internet and try again')}
}

/* ---------- voice control (Chrome speech recognition) ---------- */
const VCMD=[
 [/\b(voice off|mic off|band karo|mic band|voice band)\b/,'off'],
 [/\b(pause|play|resume|ruko|rukho|chalao|stop video)\b/,'pause'],
 [/\b(like|spark|pasand|love)\b/,'like'],
 [/\b(party|party room|rooms?)\b/,'party'],
 [/\b(stage|lambi video|long video|cinema|film|films)\b/,'go:stage'],
 [/\b(clips?|reels?|video|videos)\b/,'go:reels'],
 [/\b(search|explore|khojo|khoj)\b/,'go:explore'],
 [/\b(hub|profile)\b/,'go:me'],
 [/\b(feed|home)\b/,'go:home'],
 [/\b(next|agla|aage|previous|pichla|peeche|back|pehle|neeche|niche|down|upar|up)\b/,'move']
];
function vMove(d){
  if(document.body.classList.contains('inclips')){gAct(d>0?'next':'prev');return}
  const sc=gScroller();if(!sc)return;
  if(S.tab==='home')gFling(d>0?100:-100);else sc.scrollBy({top:d*innerHeight*0.8,behavior:'smooth'});
}
function vHear(txt){
  txt=String(txt||'').toLowerCase().trim();if(!txt)return;
  for(const [re,a] of VCMD){const m=txt.match(re);if(!m)continue;
    const now=performance.now();if(a===gs.vlast&&now-(gs.vt||0)<900)return;gs.vlast=a;gs.vt=now;
    if(a==='off'){voiceOff();toast('Voice OFF');return}
    if(a==='move'){const w=m[1];const fw={next:1,agla:1,aage:1,previous:-1,pichla:-1,peeche:-1,back:-1,pehle:-1};
      let d=fw[w];if(d==null){const dn=/^(neeche|niche|down)$/.test(w);d=document.body.classList.contains('inclips')?(dn?-1:1):(dn?1:-1)}
      vMove(d);toast('\ud83c\udfa4 '+w);return}
    gAct(a);toast('\ud83c\udfa4 '+m[1]);return}
}
function voiceOn(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast('Voice is not supported in this browser');return}
  const r=new SR();r.lang='en-IN';r.continuous=true;r.interimResults=false;r.maxAlternatives=1;
  r.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal)vHear(e.results[i][0].transcript)}};
  r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed'){voiceOff();toast('Please allow the microphone to use voice')}else if(e.error==='network')toast('Voice needs internet')};
  r.onend=()=>{if(mem.voice&&gs.vr===r)setTimeout(()=>{try{if(mem.voice&&gs.vr===r)r.start()}catch(_){}},300)};
  gs.vr=r;mem.voice=true;try{r.start()}catch(_){}
  ensureFab();toast('Voice ON: say next, like, search, hub, clips, feed, pause');
}
function voiceOff(){mem.voice=false;const r=gs.vr;gs.vr=null;try{r&&r.stop()}catch(_){}ensureFab()}

/* ---------- events ---------- */
const app=$('app');
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-nav]'))){S.tab=b.dataset.nav;if(mem.thread)closeThread();else render(true);return}
  if((b=t.closest('[data-xs]'))){mem.xcat=b.dataset.xs;render(true);return}
  if(t.closest('[data-gest]')){if(mem.gest)stopGesture();else startGesture();return}
  if((b=t.closest('[data-cf]'))){mem.cf=b.dataset.cf;render(true);return}
  if((b=t.closest('[data-mode]'))){const c=$('cap');if(c)mem.capDraft=c.value;saveLd();mem.cm=b.dataset.mode;render(true);if(mem.cm==='clip'&&!mem.vurl&&!mem.big&&!mem.busy)openRecorder();return}
  if(t.closest('[data-newclip]')){mem.cm='clip';mem.sheet=true;render(true);if(!mem.vurl&&!mem.big)openRecorder();return}
  if((b=t.closest('[data-pt]'))){mem.pt=b.dataset.pt;render(true);return}
  if((b=t.closest('[data-pv]'))){mem.focus=b.dataset.pv;mem.cf='all';S.tab='reels';render(true);return}
  if(t.closest('#pav')){mem.edit=true;render(true);return}
  if((b=t.closest('.reel video'))){if(b.paused){b.play().catch(()=>{})}else b.pause();return}
  if(t.closest('[data-clipsoon]')){return}
  if(t.closest('#newchat')){mem.nc=true;mem.ncq='';render(true);return}
  if(t.closest('#ncx')){mem.nc=false;render(true);return}
  if(t.closest('#theme')){const r=document.documentElement,d=r.getAttribute('data-theme'),dark=d?d==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.setAttribute('data-theme',dark?'light':'dark');return}
  if((b=t.closest('[data-cat]'))){S.cat=b.dataset.cat;render(true);return}
  if((b=t.closest('[data-like]'))){toggleLike(b.dataset.like);return}
  if((b=t.closest('[data-fol]'))){toggleFollow(b.dataset.fol);return}
  if((b=t.closest('[data-cm]'))){openComments(b.dataset.cm);return}
  if(t.closest('#cmx')){closeComments();return}
  if((b=t.closest('[data-pm]'))){const p=S.posts.find(x=>x.id===b.dataset.pm);if(p){mem.pm={kind:'post',id:p.id,owner:p.authorId};render(true)}return}
  if((b=t.closest('[data-pu]'))){mem.pm={kind:'user',id:b.dataset.pu,owner:b.dataset.pu};render(true);return}
  if(t.closest('#pmx')){mem.pm=null;render(true);return}
  if(t.closest('#rep')){mem.pm.step='reason';render(true);return}
  if((b=t.closest('[data-rr]'))){sendReport(b.dataset.rr);return}
  if(t.closest('#blk')){blockUser(mem.pm.owner);return}
  if(t.closest('#delpost')){deletePost(mem.pm.id);return}
  if((b=t.closest('[data-ban]'))){
    if(!b.dataset.sure){b.dataset.sure='1';b.textContent='Tap again to confirm';return}
    const who=mem.pm.owner,wipe=b.dataset.ban==='wipe';mem.pm=false;render(true);banUser(who,'',wipe).catch(er=>toast(errMsg(er)));return;
  }
  if((b=t.closest('#bossdel'))){if(!b.dataset.sure){b.dataset.sure='1';b.textContent='Tap again to remove for everyone';return}deletePost(mem.pm.id);return}
  if((b=t.closest('[data-th]'))){if(mem.nc){mem.nc=false}openThread(b.dataset.th);return}
  if(t.closest('[data-back]')){closeThread();return}
  if((b=t.closest('[data-sc]'))){S.cat=b.dataset.sc;S.tab='home';render(true);return}
  if(t.closest('#about')){mem.menu=false;mem.about=true;render(true);return}
  if(t.closest('#aboutx')){mem.about=false;render(true);return}
  if(t.closest('#plus')||t.closest('#fp')){mem.sheet=true;render(true);return}
  if(t.closest('#menu')){mem.menu=true;render(true);return}
  if(t.closest('#menux')){mem.menu=false;render(true);return}
  if(t.closest('#editp')){mem.edit=true;render(true);return}
  if(t.closest('#editx')){mem.edit=false;render(true);return}
  if(t.closest('#esave')){const n=$('en').value.trim(),bio=$('eb').value.trim();if(!n){toast('Name cannot be empty');return}
    setDoc(doc(db,'users',S.uid),{name:n,bio},{merge:true}).then(()=>{mem.edit=false;toast('Saved');render(true)}).catch(er=>toast(errMsg(er)));return}
  if(t.closest('#delacc')){mem.menu=false;mem.del=true;render(true);return}
  if(t.closest('#delx')||t.closest('#delx2')){mem.del=false;render(true);return}
  if(t.closest('#delgo')){deleteAccount();return}
  if(t.closest('#logout')){mem.menu=false;if(mem.thread)closeThread();signOut(auth);return}
});
app.addEventListener('change',e=>{
  if(e.target.id==='kitmkc'){zsave({mkc:e.target.value.trim().slice(0,80)});toast('Saved \u2705');setTimeout(()=>render(true),300);return}
  const i=e.target;if(i.id!=='pfile'&&i.id!=='pcam')return;const f=i.files&&i.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
    const m=192,s=Math.max(m/im.width,m/im.height),w=im.width*s,h=im.height*s,c=document.createElement('canvas');c.width=c.height=m;
    c.getContext('2d').drawImage(im,(m-w)/2,(m-h)/2,w,h);const pic=c.toDataURL('image/jpeg',.78);
    setDoc(doc(db,'users',S.uid),{pic},{merge:true}).then(()=>{if(S.me)S.me.pic=pic;toast('Profile photo saved');render(true)}).catch(er=>toast(errMsg(er)))};im.src=r.result};r.readAsDataURL(f);i.value='';
});
app.addEventListener('click',e=>{
  if(e.target.closest('#sfbtn')){mem.sfo=!mem.sfo;const r=$('sflt');if(r)r.style.display=mem.sfo?'flex':'none';return}
  const b=e.target.closest('[data-sf]');if(b){mem.sflt=b.dataset.sf;document.querySelectorAll('[data-sf]').forEach(x=>x.classList.toggle('on',x===b));$('sres').innerHTML=exploreBody(($('sq')||{}).value||'')}
});
app.addEventListener('input',e=>{if(e.target.id==='sq'&&$('sres')){uFind(e.target.value);$('sres').innerHTML=exploreBody(e.target.value)}});
app.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;
  if(f.id==='cmf'){const i=$('cmi'),v=i.value.trim();if(!v)return;const p=S.posts.find(x=>x.id===mem.cpost)||{};if(p.nocm){toast('Comments are off for this post');return}i.value='';
    const to=mem.creply,d={authorId:S.uid,handle:(S.me||{}).handle||'user',text:v,createdAt:serverTimestamp()};
    if(to){d.rt=to.root;(mem.copen=mem.copen||{})[to.root]=true;mem.creply=null}
    addDoc(collection(db,'posts',mem.cpost,'comments'),d).catch(er=>toast(errMsg(er)));notify(p.authorId,'cm',mem.cpost);if(to&&to.uid!==S.uid&&to.uid!==p.authorId)notify(to.uid,'cm',mem.cpost);render(true);return}
  if(f.id==='mf'){const i=$('mi'),v=i.value.trim();if(!v)return;i.value='';sendMsg(v);i.focus()}
});

/* ---------- RK_SET: Settings (all 50 listed; the ones with a real page are live) ---------- */
const SG=()=>uset(S.uid);
const zsw=on=>`<i class="zsw ${on?'on':''}"></i>`;
const ztog=(key,label,desc)=>`<button class="zrow" data-zt="${key}"><span><b>${label}</b>${desc?`<small>${desc}</small>`:''}</span>${zsw(SG()[key])}</button>`;
const zch=(key,opts,def)=>opts.map(o=>`<button class="zrow" data-zc="${key}:${o[0]}"><span><b>${o[1]}</b></span><i class="zrad ${(SG()[key]||def)===o[0]?'on':''}"></i></button>`).join('');
const zinfo=t=>`<p class="small" style="text-align:left;margin:4px 0">${t}</p>`;
function zusers(key,intro){
  const cur=SG()[key]||[],us=(loadAll(),Object.keys(S.users)).filter(id=>id!==S.uid).map(user);
  return zinfo(intro)+(us.length?us.map(u=>`<button class="zrow" data-zu="${key}:${u.id}"><span class="zu">${avatar(u,34)}<b>${esc(u.name)}<small>@${esc(u.handle)}</small></b></span>${zsw(cur.includes(u.id))}</button>`).join(''):'<div class="empty">No other users yet.</div>');
}
function zpage(k,it){
  switch(k){
    case 'priv':return ztog('priv','Private account','New people will need your approval first. Only your Connections can see your posts.')+reqRows();
    case 'cf':return zusers('cf','Choose your close friends. This list will be used for Stories.');
    case 'blocked':{const ids=Object.keys(S.blocked);return zinfo('Blocked people cannot see your posts or chat with you.')+(ids.length?ids.map(id=>{const u=user(id);return `<div class="zrow"><span class="zu">${avatar(u,34)}<b>${esc(u.name)}<small>@${esc(u.handle)}</small></b></span><button class="btn sm ghost" data-zb="${id}">Unblock</button></div>`}).join(''):'<div class="empty">You have not blocked anyone.</div>')}
    case 'loc':return ztog('noloc','Do not save my city/state','Unless you turn this on, the app saves an approximate city and state from your internet connection, visible only to the app owner. Turning this on deletes the saved location.');
    case 'msg':return zinfo('Who can message you?')+zch('msgw',[['all','Everyone'],['none','No one']],'all')+ztog('hideon','Hide online status','Others will not see the green dot on your name.');
    case 'srep':return zinfo('Who can reply to your stories?')+zch('srepw',[['all','Everyone'],['none','No one']],'all');
    case 'tag':return zinfo('Who can tag or mention you in a photo? (Saved)')+zch('tagw',[['all','Everyone'],['none','No one']],'all');
    case 'cmw':return zinfo('Who can comment on your posts?')+zch('cmw',[['all','Everyone'],['none','No one']],'all');
    case 'restr':return zusers('restr','You will not see comments from restricted people.');
    case 'limit':return ztog('limit','Limit interactions','When on, new and unknown people can interact less with your posts. (Saved)');
    case 'words':{const w=SG().hw||[];return zinfo('Posts and comments with the words you add here will be hidden from you.')+`<div style="display:flex;gap:8px"><input class="plain" id="zwi" maxlength="24" placeholder="Type a word" style="flex:1;margin:0"><button class="btn sm" id="zwa">Add</button></div><div class="reasons">${w.map(x=>`<button class="chip" data-zx="${esc(x)}">${esc(x)} ✕</button>`).join('')||'<div class="empty">No words yet.</div>'}</div>`}
    case 'muted':return zusers('muted','Posts from muted people will not appear in your feed. They will not know.');
    case 'cnt':return ztog('hidecnt','Hide Spark counts','You will not see Spark counts on posts on your screen.');
    case 'perm':return zinfo('Camera, mic and location permissions are changed in Chrome: Chrome menu (⋮) → Settings → Site settings → Camera or Microphone → Relsh Klik.')+zinfo('Hands-free needs the camera and Voice needs the mic. The app does not take your location.');
    case 'status':{const me=S.me||{},n=S.posts.filter(p=>p.authorId===S.uid).length;return zinfo('Account: Active ✅')+zinfo('Name: '+esc(me.name||'')+' · @'+esc(me.handle||''))+zinfo('Your posts: '+n+' · Connections: '+S.followersN)+zinfo('No rule violations found.')}
    case 'pc':return zinfo('The Privacy Policy explains how your data is used.')+`<a class="mrow linkrow" href="privacy.html">${ic('menu')}Open Privacy Policy</a>`;
    case 'help':return zinfo('<b>How do I post?</b> Tap Create at the top and choose a photo or clip.')+zinfo('<b>Hands-free?</b> Tap the ✋ button at the bottom. 1 finger = dot, hand up/down = scroll.')+zinfo('<b>Something not working?</b> Send it from “Report a Problem” in Settings.');
    case 'prob':return zinfo('What is the problem? Describe it briefly.')+`<textarea class="plain" id="zpt" maxlength="400" placeholder="Write the problem here"></textarea><button class="btn" id="zps">Send</button>`;
  }
  const paid=SET_PAID.includes(it[0]);
  return `<div class="empty" style="padding:26px 8px"><div style="font-size:34px">${paid?'🔒':'🚧'}</div><b>${paid?'Coming later':'Coming soon'}</b><div class="small" style="margin-top:6px">${paid?'This feature needs money or a paid service, so it will start later.':'This feature will start in the next update.'}</div></div>`;
}
const ZON={priv:'priv',cnt:'hidecnt',dsave:'dsave'};
const zmark=(i,live)=>!live?`<span class="zbadge">${SET_PAID.includes(i[0])?'Paid':'Soon'}</span>`:SG()[ZON[i[2]]]?'<span class="zbadge live">ON</span>':'<span class="small" aria-hidden="true">›</span>';
function setSheet(){
  const k=mem.set;
  if(k==='root'){
    const live=i=>!!i[2];
    return sheet(head('Settings','zclose')+(isBoss()?`<button class="zrow" data-admrep="1"><span><b>\ud83d\udea9 Reports (owner)</b></span><span class="small" aria-hidden="true">\u203a</span></button>`:'')+`<a class="zrow" id="zmail" href="mailto:rantu7948@gmail.com?subject=Relsh%20Klik%20-%20Contact" style="text-decoration:none;color:inherit"><span><b>\u2709\ufe0f Contact us</b><small style="display:block;user-select:all">rantu7948@gmail.com</small></span><span class="small" aria-hidden="true">\u203a</span></a>`+SET_GROUPS.map(g=>`<div class="zsec">${g[0]}</div>`+g[1].map(i=>`<button class="zrow" data-zo="${i[2]||'s'+i[0]}"><span style="display:flex;gap:6px;align-items:center"><b>${i[1]}</b></span>${zmark(i,live(i))}</button>`).join('')).join(''));
  }
  const all=[];SET_GROUPS.forEach(g=>g[1].forEach(i=>all.push(i)));
  const it=all.find(i=>(i[2]||'s'+i[0])===k)||[0,'Settings'];
  return sheet(`<div style="display:flex;align-items:center;gap:8px"><button class="iconbtn" id="zback" aria-label="Back">${ic('back')}</button><h2 style="flex:1">${it[1]}</h2><button class="iconbtn" id="zclose" aria-label="Close">✕</button></div>`+zpage(k,it));
}
function zsave(patch){
  const sc=document.querySelector('.sheet>div'),y=sc?sc.scrollTop:0;
  S.me=Object.assign({},S.me||{});S.me.set=Object.assign({},S.me.set||{},patch);applyAccess();toast('Saved \u2713');
  setDoc(doc(db,'users',S.uid),{set:S.me.set},{merge:true}).catch(e=>toast(errMsg(e)));
  render(true);const s2=document.querySelector('.sheet>div');if(s2)s2.scrollTop=y;
}
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if(t.closest('#setbtn')){mem.menu=false;mem.set='root';render(true);return}
  if(!mem.set)return;
  if(t.closest('#zclose')){mem.set=false;render(true);return}
  if(t.closest('[data-admrep]')){mem.set=false;repOpen();return}
  if(t.closest('#zback')){mem.set='root';render(true);return}
  if((b=t.closest('[data-zo]'))){const k=b.dataset.zo;if(k==='del'){mem.set=false;mem.del=true}else mem.set=k;render(true);return}
  if((b=t.closest('[data-zt]'))){const k=b.dataset.zt;zsave({[k]:!SG()[k]});return}
  if((b=t.closest('[data-zc]'))){const p=b.dataset.zc.split(':');zsave({[p[0]]:p[1]});return}
  if((b=t.closest('[data-zu]'))){const p=b.dataset.zu.split(':'),a=(SG()[p[0]]||[]).slice(),i=a.indexOf(p[1]);if(i>=0)a.splice(i,1);else a.push(p[1]);zsave({[p[0]]:a});return}
  if((b=t.closest('[data-zb]'))){deleteDoc(doc(db,'users',S.uid,'blocked',b.dataset.zb)).then(()=>toast('Unblocked')).catch(er=>toast(errMsg(er)));return}
  if(t.closest('#zwa')){const w=($('zwi').value||'').trim().toLowerCase();if(!w)return;const a=(SG().hw||[]).slice();if(!a.includes(w))a.push(w);zsave({hw:a});return}
  if((b=t.closest('[data-zx]'))){zsave({hw:(SG().hw||[]).filter(x=>x!==b.dataset.zx)});return}
  if(t.closest('#zps')){const v=($('zpt').value||'').trim();if(!v)return;
    addReport({reporterId:S.uid,type:'problem',reason:v.slice(0,400),createdAt:serverTimestamp()}).then(()=>{toast('Thank you! Sent');mem.set='root';render(true)}).catch(er=>toast(errMsg(er)));return}
});
{const st=document.createElement('style');st.textContent=`
.zrow{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:11px 4px;text-align:left;background:none;border:0;color:inherit;font:inherit}
.zrow b{display:block;font-size:14px}.zrow small{display:block;font-weight:500;color:var(--muted);font-size:11.5px;margin-top:2px}
.zsw{flex:none;width:42px;height:24px;border-radius:99px;background:var(--line);position:relative;display:block}.zsw:after{content:'';position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.15s}.zsw.on{background:var(--teal)}.zsw.on:after{left:21px}
.zrad{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid var(--line);display:block}.zrad.on{border-color:var(--teal);background:radial-gradient(var(--teal) 45%,transparent 50%)}
.zsec{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:12px 0 0}
.zn{flex:none;width:24px;color:var(--muted);font-weight:800;font-size:12px;font-style:normal}
.zbadge{flex:none;font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--soft);color:var(--muted)}.zbadge.live{background:var(--teal);color:#fff}
.zu{display:flex;align-items:center;gap:10px}
body.sheetopen #ghf,body.sheetopen #gvf{display:none!important}
`;st.textContent+=`
/* v28: smaller feed top, clips top bar auto-hide */
body:not(.inclips) .top{padding:2px 0!important;min-height:0}
body:not(.inclips) .tbrand .logo-mark{width:38px!important;height:38px!important}
body:not(.inclips) .tbrand .logo{font-size:19px!important}
body:not(.inclips) .top .iconbtn{width:34px!important;height:34px!important}
body:not(.inclips) .top .createbtn{padding:6px 12px!important;font-size:13px!important;min-height:0!important}
body:not(.inclips) .chips{padding:2px 0 6px!important}
body:not(.inclips) .chips .chip{padding:5px 12px!important;font-size:12.5px!important}
body.inclips .ctoggle,body.inclips .cplus,body.inclips .gbtn{opacity:0;pointer-events:none;transition:opacity .25s}
body.inclips.tbar .ctoggle,body.inclips.tbar .cplus,body.inclips.tbar .gbtn{opacity:1;pointer-events:auto}
body .rmute{display:none!important}
body.inclips .rmute{top:calc(env(safe-area-inset-top,0px) + 14px)}
body.inclips.tbar .rmute{top:calc(env(safe-area-inset-top,0px) + 66px)}
body.inclips .ctap{position:fixed;left:0;right:0;top:0;height:70px;z-index:7}
`;document.head.appendChild(st)}

/* ---------- RK_COINS: Spark Coins, invite link, rewards, leaderboard ---------- */
const COIN_RW=[
 {k:'early',c:100,t:'\u2b50 Early Member badge',d:'\u2b50 badge on your profile'},
 {k:'boost',c:300,t:'\ud83d\ude80 24-hour Boost',d:'Your posts stay at the top of the Feed for 24 hours'},
 {k:'theme',c:500,t:'\ud83c\udfa8 Special colour',d:'Change the app colour'},
 {k:'gold',c:1000,t:'\ud83c\udfc6 Top Inviter gold badge',d:'Gold badge, and your name on top in Search'}];
const THEMES=['#7c3aed','#e11d6a','#d97706'];
const invLink=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'?ref='+S.uid;
function bdg(id){const r=(id===S.uid?S.me:S.users[id])||{},w=r.rw||{};return (w.gold?' \ud83c\udfc6':'')+(w.early?' \u2b50':'')}
function bst(id){const r=(id===S.uid?S.me:S.users[id])||{};return r.boostUntil>Date.now()?1:0}
function applyTheme(){const w=(S.me&&S.me.rw)||{},c=w.theme&&THEMES[w.tc||0];const el=document.documentElement;if(c)el.style.setProperty('--teal',c);else el.style.removeProperty('--teal')}
async function rewardFirstPost(){
  const me=S.me||{};if(!me.refBy||me.refPaid)return;me.refPaid=true;
  try{const b=writeBatch(db);
    b.set(doc(db,'users',S.uid),{refPaid:true,coins:increment(20)},{merge:true});
    b.set(doc(db,'users',me.refBy),{coins:increment(50),refN:increment(1)},{merge:true});
    await b.commit();toast('\ud83c\udf89 +20 coins thanks to your friend!')}catch(e){me.refPaid=false}
}
function dailyBonus(){
  const d=new Date().toLocaleDateString('en-CA');
  if(mem.dayDone||!S.me||S.me.lastDaily===d)return;mem.dayDone=true;
  setDoc(doc(db,'users',S.uid),{lastDaily:d,coins:increment(2)},{merge:true}).then(()=>toast('+2 coins (daily bonus)')).catch(()=>{});
}
function sparkBonus(postId,count){
  const p=S.posts.find(x=>x.id===postId);if(!p||p.authorId===S.uid||count<=0||count%10)return;
  setDoc(doc(db,'users',p.authorId),{coins:increment(5)},{merge:true}).catch(()=>{});
}
async function redeem(k){
  const r=COIN_RW.find(x=>x.k===k),me=S.me||{},coins=me.coins||0,w=me.rw||{};
  if(!r)return;if(coins<r.c){toast('You need '+(r.c-coins)+' more coins');return}
  if(k!=='boost'&&w[k]){return}
  const patch={coins:increment(-r.c)};
  if(k==='boost'){patch.boostUntil=Date.now()+864e5;me.boostUntil=patch.boostUntil}
  else{patch.rw={[k]:true};me.rw=Object.assign({},w,{[k]:true})}
  me.coins=coins-r.c;S.me=me;
  try{await setDoc(doc(db,'users',S.uid),patch,{merge:true});toast('Got it! '+r.t)}catch(e){toast(errMsg(e))}
  applyTheme();render(true);
}
function invSheet(){
  const me=S.me||{},coins=me.coins||0,w=me.rw||{},link=invLink();
  const wa='https://wa.me/?text='+encodeURIComponent('Join me on Relsh Klik! If you join with this link, we both get coins \ud83c\udf81\n'+link);
  const rw=COIN_RW.map(r=>{const own=r.k!=='boost'&&w[r.k];
    const act=own?'<span class="zbadge live">Received \u2705</span>':`<button class="btn sm ${coins>=r.c?'':'ghost'}" data-rw="${r.k}">${r.c} coins</button>`;
    const th=r.k==='theme'&&w.theme?`<div class="throw">${THEMES.map((c,i)=>`<button class="thdot ${(w.tc||0)===i?'on':''}" data-tc="${i}" style="background:${c}" aria-label="Rang ${i+1}"></button>`).join('')}</div>`:'';
    return `<div class="zrow"><span><b>${r.t}</b><small>${r.d}</small>${th}</span>${act}</div>`}).join('');
  loadAll();const top=Object.keys(S.users).map(id=>({id,n:S.users[id].refN||0})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,10);
  const lb=top.length?top.map((x,i)=>{const u=user(x.id);return `<div class="zrow"><span class="zu"><i class="zn">${i+1}</i>${avatar(u,30)}<b>${esc(u.name)}${bdg(x.id)}</b></span><span class="zbadge live">${x.n} friends</span></div>`}).join(''):'<div class="empty">No one has invited anyone yet. Be the first!</div>';
  return sheet(head('Invite and Earn','invx')+`<div class="coinbox"><b>${coins}</b><small>Spark Coins</small><span>${me.refN||0} friends joined from your link</span></div>
   <input class="plain" readonly id="invlink" value="${esc(link)}"><div style="display:flex;gap:8px"><a class="btn sm" style="flex:1;text-align:center" target="_blank" rel="noopener" href="${wa}">Send on WhatsApp</a><button class="btn sm ghost" style="flex:1" id="invcopy">Link copy</button></div>
   <div class="zsec">How to get coins</div><div class="small" style="text-align:left">\ud83d\udc65 A friend joins from your link and makes a first post: you get +50, your friend +20<br>\ud83d\udcc5 Open the app daily: +2<br>\u2728 10 Sparks on your post: +5</div>
   <div class="zsec">Rewards</div>${rw}<div class="zsec">Top Inviters</div>${lb}<div class="small" style="text-align:left">Coins are only for rewards inside the app for now, not real money.</div>`);
}
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if(t.closest('#invbtn')){mem.menu=false;mem.inv=true;render(true);return}
  if(!mem.inv)return;
  if(t.closest('#invx')){mem.inv=false;render(true);return}
  if((b=t.closest('[data-rw]'))){redeem(b.dataset.rw);return}
  if((b=t.closest('[data-tc]'))){const i=+b.dataset.tc,w=Object.assign({},(S.me||{}).rw,{tc:i});S.me.rw=w;setDoc(doc(db,'users',S.uid),{rw:{tc:i}},{merge:true}).catch(()=>{});applyTheme();render(true);return}
  if(t.closest('#invcopy')){const l=invLink(),ok=()=>toast('Link copied');
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(l).then(ok,()=>{const i=$('invlink');i.select();toast('Link selected. Tap Copy')});
    else{const i=$('invlink');i.select();try{document.execCommand('copy');ok()}catch(_){}}return}
});
{const st=document.createElement('style');st.textContent=`
.coinbox{display:grid;justify-items:center;gap:2px;padding:14px;border-radius:20px;background:linear-gradient(135deg,var(--teal),var(--coral));color:#fff}
.coinbox b{font-size:34px;line-height:1}.coinbox small{font-weight:700;opacity:.9}.coinbox span{font-size:12px;opacity:.95;margin-top:4px}
.invcard{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:10px 0;padding:12px 14px;border-radius:18px;border:0;color:#fff;font-weight:800;background:linear-gradient(135deg,var(--teal),var(--coral));text-align:left}
.invcard small{display:block;font-weight:600;opacity:.92;font-size:11.5px;margin-top:2px}.invcard i{font-style:normal;font-size:22px}
.throw{display:flex;gap:10px;margin-top:8px}.thdot{width:28px;height:28px;border-radius:50%;border:3px solid transparent}.thdot.on{border-color:var(--fg)}
`;document.head.appendChild(st)}

/* ---------- RK_STAGE: long videos (up to 10 minutes) ---------- */
const thumbL=s=>s.replace('/upload/','/upload/so_2,w_640,h_360,c_fill,f_jpg/').replace(/\.[A-Za-z0-9]+$/,'.jpg');
const durTxt=d=>{d=Math.round(d||0);return Math.floor(d/60)+':'+String(d%60).padStart(2,'0')};
function stageView(){
  const list=stageList(),sc=mem.sc||'All';
  const thumb=p=>p.thumb&&okImg(p.thumb)?p.thumb:thumbL(p.vid);
  const cards=list.map(p=>{const u=user(p.authorId),q=((p.cap||'')+' '+(p.desc||'')+' '+(p.tags||[]).join(' ')+' '+u.handle).toLowerCase();return `<article class="scard" data-q="${esc(q)}"><button class="sthumb" data-play="${p.id}" aria-label="Watch"><img alt="" src="${esc(thumb(p))}"><span class="sdur">${durTxt(p.dur)}</span><span class="spill"><img src="${LOGOIMG}" alt="">Watch</span></button>
   <div class="smeta">${avatar(u,34)}<div style="flex:1;min-width:0"><b class="stt">${esc(p.cap)}</b><small>${esc(u.handle)}${bdg(p.authorId)} · ${esc(p.cat)}${p.lang?' · '+esc(p.lang):''}<span class="svw" data-pid="${p.id}"></span> · ${ago(p.createdAt)}${sponTag(p)}</small></div><button class="dots" data-pm="${p.id}" aria-label="More">\u22ef</button></div>${stageAct(p,u)}</article>`}).join('');
  return `<div class="stbar">${LOGO(34)}<div class="hubseg mini"><button data-nav="me">Profile</button><button data-nav="stage" class="on">Stage</button></div><button class="iconbtn" id="stsrch" aria-label="Search videos">${ic('search')}</button><button class="iconbtn stup" data-newlong aria-label="Upload video">${ic('plus')}</button></div>
   <input class="sq" id="sq" type="search" placeholder="Search videos" aria-label="Search videos" style="display:none">
   <div class="cathscroll"><button class="chip ${sc==='All'?'on':''}" data-stc="All">All</button>${LONGCATS.map(c=>`<button class="chip ${sc===c?'on':''}" data-stc="${c}">${c}</button>`).join('')}</div>
   `+
   (cards||`<div class="emptyp"><div class="eic eiclogo">${LOGO(84)}</div><h3>${sc==='All'?'Stage is empty right now':'No videos in this category yet'}</h3><p>Upload your long video. A story, tutorial, vlog, anything.</p><button class="btn" data-newlong>Upload video</button></div>`);
}
function stageAct(p,u){
  const m=meta[p.id]||{likes:0,liked:false,comments:0};
  return `<div class="pact sact"><button data-like="${p.id}" class="${m.liked?'liked':''}" aria-label="Spark">${ic('spark')}<span>${fl(m.likes)}</span></button><button data-cm="${p.id}" aria-label="Thoughts">${ic('cmt')}<span>${m.comments}</span></button>${waA(p,u)}${favBtn(p)}</div>`;
}
function playSheet(){
  const p=S.posts.find(x=>x.id===mem.play);if(!p)return '';
  const u=user(p.authorId),f=S.following[u.id];
  const more=stageList().filter(x=>x.id!==p.id).slice(0,8);
  const th=x=>x.thumb&&okImg(x.thumb)?x.thumb:thumbL(x.vid);
  return `<div class="splayer"><div class="spbar"><button class="iconbtn" id="spx" aria-label="Close">\u2715</button></div>
   <video src="${esc(vsrc(p.vid))}" ${p.thumb&&okImg(p.thumb)?`poster="${p.thumb}"`:''} controls playsinline ${mem.adp?'':'autoplay'}></video>${mem.adp?adOverlay():''}
   <div class="spinfo"><h3>${esc(p.cap)}</h3><small>${esc(p.cat)}${p.lang?' \u00b7 '+esc(p.lang):''}<span class="svw" data-pid="${p.id}"></span> \u00b7 ${ago(p.createdAt)}${sponTag(p)}</small>
   <div class="sprow">${avatar(u,38)}<div style="flex:1;min-width:0"><b>${esc(u.name)}${bdg(p.authorId)}</b><small>@${esc(u.handle)}</small></div>${u.id!==S.uid?`<button class="cbtn ${f?'on':''}" data-fol="${u.id}">${fbl(u.id)}</button>`:''}</div>
   ${stageAct(p,u)}
   ${(p.tags||[]).length?`<div class="sptags">${p.tags.map(t=>`<span>#${esc(t)}</span>`).join('')}</div>`:''}${p.desc?`<details><summary>Description</summary><div class="spdesc">${esc(p.desc)}</div></details>`:''}
   ${more.length?`<div class="spnext"><b>Up next</b>${more.map(x=>{const xu=user(x.authorId);return `<button class="spn" data-play="${x.id}"><span class="spnt"><img alt="" src="${esc(th(x))}"><i>${durTxt(x.dur)}</i></span><span class="spnm"><b>${esc(x.cap)}</b><small>@${esc(xu.handle)}<span class="svw" data-pid="${x.id}"></span> \u00b7 ${ago(x.createdAt)}</small></span></button>`}).join('')}</div>`:''}</div></div>`;
}
/* --- Stage views (counted per person per day in rooms/pv_<id>/v, no rules change) --- */
const VW={n:{},at:{},rec:''};
const vwTxt=n=>' \u00b7 '+(n>=1000?(n>=1e6?(n/1e6).toFixed(1)+'M':(n/1000).toFixed(n>=1e4?0:1)+'K'):n)+(n===1?' view':' views');
async function vwFill(){
  if(!S.uid)return;
  const els=[...document.querySelectorAll('.svw:not([data-ok])')].slice(0,30);if(!els.length)return;
  const ids=[...new Set(els.map(e=>e.dataset.pid))];
  await Promise.all(ids.map(async id=>{
    if(VW.n[id]!=null&&Date.now()-(VW.at[id]||0)<3e5)return;
    try{const c=await getCountFromServer(collection(db,'rooms','pv_'+id,'v'));VW.n[id]=c.data().count;VW.at[id]=Date.now()}catch(_){}
  }));
  els.forEach(e=>{const n=VW.n[e.dataset.pid];if(n!=null){e.textContent=vwTxt(n);e.dataset.ok='1'}});
}
setInterval(vwFill,1500);
setInterval(()=>{
  if(!mem.play){VW.rec='';return}
  if(!S.uid||VW.rec===mem.play)return;
  const p=S.posts.find(x=>x.id===mem.play);if(!p)return;VW.rec=mem.play;
  if(p.authorId===S.uid)return;
  const day=Math.floor(Date.now()/864e5);
  setDoc(doc(db,'rooms','pv_'+p.id,'v',S.uid+'_'+day),{uid:S.uid,at:Date.now()}).then(()=>{VW.n[p.id]=(VW.n[p.id]||0)+1;VW.at[p.id]=Date.now();document.querySelectorAll('.svw[data-pid="'+p.id+'"]').forEach(e=>{e.textContent=vwTxt(VW.n[p.id]);e.dataset.ok='1'})}).catch(()=>{});
},1500);
{const st=document.createElement('style');st.textContent=`
.sheet{z-index:40}
.scard{margin:0 -16px 8px!important;border-bottom:8px solid var(--soft,#e8f1f0)}.scard .sthumb{border-radius:0!important}.scard .smeta{padding:10px 16px 0}.scard .stt{font-size:16px;line-height:1.3;white-space:normal}
.sact{padding:4px 16px 10px;gap:22px}
.sprow{display:flex;align-items:center;gap:10px;margin:6px 0}.sprow b{font-size:14px}
.spnext{display:grid;gap:12px;margin-top:10px;padding-top:12px;border-top:1px solid rgba(255,255,255,.18)}
.spn{display:flex;gap:10px;text-align:left;background:none;border:0;padding:0;color:#fff;align-items:flex-start}
.spnt{position:relative;flex:none;width:150px;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#0b1220}.spnt img{width:100%;height:100%;object-fit:cover;display:block}
.spnt i{position:absolute;right:5px;bottom:5px;background:rgba(0,0,0,.75);font-style:normal;font-size:11px;font-weight:700;padding:1px 5px;border-radius:5px}
.spnm{min-width:0;display:grid;gap:3px}.spnm b{font-size:13.5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.spnm small{font-size:11.5px;opacity:.75}
.splayer .sact button svg,.splayer .sact a svg{stroke:#fff}.splayer .sact .liked svg{stroke:#ff6b5e;fill:#ff6b5e}
`;document.head.appendChild(st)}
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-newlong]'))){mem.cm='long';mem.sheet=true;render(true);return}
  if((b=t.closest('[data-play]'))){mem.play=b.dataset.play;render(true);return}
  if(t.closest('#spx')){mem.play=null;render(true);return}
});
{const st=document.createElement('style');st.textContent=`
.stagehd{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 10px}.stagehd h3{margin:0;font-size:20px}.stagehd small{color:var(--muted);font-weight:600;font-size:12px}
.scard{margin:0 0 16px}.sthumb{position:relative;display:block;width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#0b1220;padding:0;border:0}
.sthumb>img{width:100%;height:100%;object-fit:cover;display:block}
.sdur{position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.72);color:#fff;font-size:11px;font-weight:800;padding:2px 7px;border-radius:8px}
.spill{position:absolute;left:8px;bottom:8px;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.92);color:#0b1220;font-size:12px;font-weight:800;padding:4px 10px 4px 5px;border-radius:99px}.spill img{width:18px;height:18px;border-radius:6px}
.smeta{display:flex;align-items:center;gap:10px;padding:8px 2px 0}.smeta small{display:block;color:var(--muted);font-size:11.5px;font-weight:600}.stt{display:block;font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.splayer{position:fixed;inset:0;z-index:30;background:#000;color:#fff;display:flex;flex-direction:column}
.splayer video{width:100%;max-height:60%;background:#000;flex:none}
.spbar{padding:max(10px,env(safe-area-inset-top)) 12px 6px;display:flex}.spbar .iconbtn{background:rgba(255,255,255,.18);color:#fff;border:0}
.spinfo{padding:12px 16px;display:grid;gap:6px;overflow-y:auto}.spinfo h3{margin:0;font-size:17px}.spinfo small{opacity:.75}.spinfo .pact button,.spinfo .pact a{color:#fff}.spinfo .pact svg{stroke:#fff}
body.sheetopen #ghf,body.sheetopen #gvf{display:none!important}
`;document.head.appendChild(st)}

/* ---------- RK_STAGE2: full upload form, categories, search for long videos ---------- */
const LONGCATS=['Cars and vehicles','Comedy','Education','Entertainment','Film and animation','Gaming','How-to and style','Music','News and politics','Non-profits and activism','People and blogs','Pets and animals','Science and technology','Sport','Travel and events'];
const LANGS=['Hindi','English','Bhojpuri','Bengali','Marathi','Tamil','Telugu','Gujarati','Punjabi','Urdu','Other'];
const VISL=[['public','Public: everyone can see'],['conn','Only my Connections'],['priv','Private: only me']];
function canSee(p){return p.vis==='priv'?p.authorId===S.uid:p.vis==='conn'?(p.authorId===S.uid||!!S.following[p.authorId]):true}
function saveLd(){
  if(!$('ldesc'))return;const on=document.querySelector('#pc .chip.on');
  mem.ld={desc:$('ldesc').value,lang:$('llang').value,tags:$('ltags').value,vis:$('lvis').value,cat:on?on.dataset.c:'Entertainment'};
}
function longForm(){
  const d=mem.ld||{};
  return `<div class="small">Title (required)</div><input class="plain" id="cap" maxlength="100" placeholder="Video title">
   <div class="tip">Good title: 5 to 10 words. Put the real topic first. Do not write a false or misleading title.</div>
   <div class="small">Description</div><textarea class="plain" id="ldesc" maxlength="1000" placeholder="What is the video about?">${esc(d.desc||'')}</textarea>
   <div class="tip">Use the first 2 lines to say what is in the video. You can then add timestamps (0:00 start, 2:30 ...) and links.</div>
   <div class="small">Category</div><div class="pick" id="pc">${LONGCATS.map(c=>`<button class="chip ${(d.cat||SG().dcat||'Entertainment')===c?'on':''}" data-c="${c}">${c}</button>`).join('')}</div>
   <div class="small">Video language (audio)</div><select class="plain" id="llang">${LANGS.map(l=>`<option ${(d.lang||SG().dlang||'Hindi')===l?'selected':''}>${l}</option>`).join('')}</select>
   <div class="small">Tags (separated by commas, up to 5)</div><input class="plain" id="ltags" maxlength="80" placeholder="example: recipe, home, easy" value="${esc(d.tags||'')}">
   <div class="small">Who can see it</div><select class="plain" id="lvis">${VISL.map(v=>`<option value="${v[0]}" ${(d.vis||SG().dvis||'public')===v[0]?'selected':''}>${v[1]}</option>`).join('')}</select>
   <div class="small">Thumbnail (video cover)</div>${mem.thumb?`<div class="thumbrow"><img src="${mem.thumb}" alt="Thumbnail"><button class="small" id="tclear" type="button">Remove</button></div>`:`<label class="btn ghost sm" for="tfile" style="text-align:center;display:block">Choose your own thumbnail</label><div class="tip">If you do not choose one, a frame from the video becomes the cover.</div>`}<input type="file" id="tfile" hidden accept="image/*">`;
}
function stageList(){
  const c=mem.sc||'All';
  return S.posts.filter(p=>p.kind==='long'&&okVid(p.vid)&&visible(p)&&canSee(p)&&(c==='All'||p.cat===c));
}
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-stc]'))){mem.sc=b.dataset.stc;render(true);return}
  if(t.closest('#tclear')){saveLd();mem.thumb=null;render(true);return}
});
app.addEventListener('click',e=>{if(e.target.closest('#stsrch')){const i=$('sq');if(i){const show=i.style.display==='none';i.style.display=show?'':'none';if(show)i.focus();else{i.value='';i.dispatchEvent(new Event('input',{bubbles:true}))}}}});
app.addEventListener('input',e=>{
  if(e.target.id!=='sq')return;const q=e.target.value.toLowerCase().trim();
  document.querySelectorAll('.scard').forEach(c=>{c.hidden=!!q&&!(c.dataset.q||'').includes(q)});
});
{const st=document.createElement('style');st.textContent=`
.tip{font-size:11px;color:var(--muted);margin:-4px 0 2px;line-height:1.35}
select.plain{width:100%;border:1.5px solid var(--line);border-radius:14px;padding:10px 12px;background:var(--card);color:var(--fg);font:inherit;font-size:13px}
.thumbrow{display:flex;align-items:center;gap:12px}.thumbrow img{width:112px;aspect-ratio:16/9;object-fit:cover;border-radius:10px}
.cathscroll{display:flex;gap:8px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.cathscroll::-webkit-scrollbar{display:none}.cathscroll .chip{flex:none;white-space:nowrap}
.sq{width:100%;border:1.5px solid var(--line);border-radius:14px;padding:9px 12px;background:var(--card);color:var(--fg);font:inherit;font-size:13px;margin:0 0 10px}
.scard[hidden]{display:none!important}
.spinfo details{font-size:13px;opacity:.95}.spinfo summary{font-weight:700;cursor:pointer}.spdesc{white-space:pre-wrap;margin-top:6px;font-size:13px;opacity:.9}
.sptags{display:flex;gap:6px;flex-wrap:wrap}.sptags span{font-size:11px;font-weight:700;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.16)}
`;document.head.appendChild(st)}

/* ---------- RK_ROOM: Live Party Voice Chat (rooms, group voice, text chat, gifts) ---------- */
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]};
const GIFTS=[['\ud83c\udf39','Rose',5],['\ud83c\udf89','Party',20],['\ud83d\udc51','Crown',50],['\ud83d\ude80','Rocket',100]];
const SEATS=6;
const rm={list:[],lang:'All',cur:null,room:null,members:{},msgs:[],peers:{},pre:{},local:null,role:'listener',mic:false,subs:[],timers:[],auds:{},talk:{},ana:{},sid:'',joinT:0,handled:{}};
const rmq=id=>document.getElementById(id);window.__rkRoom=rm;
function rmClean(){rm.cur=null;rm.room=null;rm.members={};rm.msgs=[];rm.peers={};rm.pre={};rm.local=null;rm.role='listener';rm.mic=false;rm.subs=[];rm.timers=[];rm.auds={};rm.talk={};rm.ana={};rm.handled={}}
/* ----- room list ----- */
let rmListUnsub=null,rmListTimer=0;
function rmOpenList(){
  if(rmq('rlist')||rm.cur)return;
  const o=document.createElement('div');o.id='rlist';o.className='rmov';document.body.appendChild(o);document.body.classList.add('roomopen');
  rmSubList();rmListTimer=setInterval(rmSubList,60000);rmListDraw();
}
function rmSubList(){
  if(rmListUnsub)rmListUnsub();
  rmListUnsub=onSnapshot(query(collection(db,'rooms'),where('lastActive','>',Date.now()-180000),limit(40)),s=>{rm.list=s.docs.map(d=>({id:d.id,...d.data()}));rmListDraw()},e=>toast(errMsg(e)));
}
function rmCloseList(){
  if(rmListUnsub)rmListUnsub();rmListUnsub=null;clearInterval(rmListTimer);
  const o=rmq('rlist');if(o)o.remove();const c=rmq('rcreate');if(c)c.remove();
  if(!rm.cur)document.body.classList.remove('roomopen');
}
function rmListDraw(){
  const o=rmq('rlist');if(!o)return;
  const list=rm.list.filter(r=>rm.lang==='All'||r.lang===rm.lang).sort((a,b)=>(b.lastActive||0)-(a.lastActive||0));
  o.innerHTML=`<div class="rmtop"><button class="iconbtn" id="rlx" aria-label="Back">\u2039</button><div><b>Party Rooms</b><small>Talk on live voice</small></div><button class="btn sm" id="rlnew">+ Create room</button></div>
   <div class="cathscroll" style="padding:0 14px"><button class="chip ${rm.lang==='All'?'on':''}" data-rl="All">All languages</button>${LANGS.map(l=>`<button class="chip ${rm.lang===l?'on':''}" data-rl="${l}">${l}</button>`).join('')}</div>
   <div class="rmlist">${list.length?list.map(r=>{const h=user(r.hostId);return `<button class="rmcard" data-rj="${r.id}">${avatar(h,44)}<div style="flex:1;min-width:0"><b>${esc(r.name)}</b><small>${esc(r.topic||'Chat')} \u00b7 ${esc(r.lang||'Hindi')} \u00b7 @${esc(h.handle)}</small></div><span class="rmlive">\u25cf Live</span></button>`}).join(''):`<div class="emptyp"><div class="eic eiclogo">${LOGO(84)}</div><h3>No room is live right now</h3><p>Create the first room. Invite friends and talk.</p></div>`}</div>`;
}
function rmCreateForm(){
  if(rmq('rcreate'))return;
  const o=document.createElement('div');o.id='rcreate';o.className='rmov';
  o.innerHTML=`<div class="rmtop"><button class="iconbtn" id="rcx" aria-label="Back">\u2039</button><div><b>New Party Room</b></div></div><div class="rmform">
   <div class="small">Room name</div><input class="plain" id="rcn" maxlength="40" placeholder="example: Late night chat">
   <div class="small">Topic</div><select class="plain" id="rct2">${['Chat'].concat(CATS.slice(1)).map(c=>`<option>${c}</option>`).join('')}</select>
   <div class="small">Language</div><select class="plain" id="rcl">${LANGS.map(l=>`<option>${l}</option>`).join('')}</select>
   <div class="tip">Up to ${SEATS} people can speak in the room, others can listen and type. You will need to allow the mic.</div>
   <button class="btn" id="rcgo">Start room</button></div>`;
  document.body.appendChild(o);
}
async function rmCreate(){
  const name=(rmq('rcn').value||'').trim();if(!name){toast('Write the room name');return}
  const btn=rmq('rcgo');btn.disabled=true;btn.textContent='Creating...';
  try{
    const room={name,topic:rmq('rct2').value,lang:rmq('rcl').value,hostId:S.uid,createdAt:Date.now(),lastActive:Date.now()};
    const r=await addDoc(collection(db,'rooms'),room);
    const c=rmq('rcreate');if(c)c.remove();rmCloseList();rmJoin(r.id,room,true);
  }catch(e){toast(errMsg(e));btn.disabled=false;btn.textContent='Start room'}
}
/* ----- join / leave ----- */
function rmShell(room){
  const o=document.createElement('div');o.id='room';o.className='rmov dark';
  o.innerHTML=`<div class="rmtop"><button class="iconbtn" id="rmleave" aria-label="Leave">\u2039</button><div style="flex:1;min-width:0"><b>${esc(room.name)}</b><small>${esc(room.topic||'Chat')} \u00b7 \ud83c\udf99\ufe0f ${esc(room.lang||'Hindi')}</small></div><span class="rmlive">\u25cf Live</span></div>
   <div class="rmseats" id="rmseats"></div><div class="rmlis" id="rmlis"></div><div class="rmchat" id="rmchat"></div>
   <div class="rmbar"><button id="rmmic" class="rmmic" aria-label="Mic"></button><input id="rmi" maxlength="120" placeholder="Type something..." autocomplete="off"><button id="rmsend" class="rmsend" aria-label="Send">\u27a4</button><button id="rmgift" class="rmsend" aria-label="Gift">\ud83c\udf81</button></div><div id="rmpop"></div>`;
  document.body.appendChild(o);
}
async function rmJoin(id,room,host){
  if(rm.cur)return;rmClean();rm.cur=id;rm.room=room;rm.sid=Math.random().toString(36).slice(2,8);rm.joinT=Date.now();
  document.body.classList.add('roomopen');rmShell(room);
  try{const AC=window.AudioContext||window.webkitAudioContext;rm.ac=AC?new AC():null;if(rm.ac&&rm.ac.state==='suspended')rm.ac.resume()}catch(_){rm.ac=null}
  if(host)await rmGoSpeaker(true);
  await rmPutMe();
  const rid=id;
  rm.subs.push(onSnapshot(collection(db,'rooms',rid,'members'),s=>{
    const m={};s.docs.forEach(d=>m[d.id]=d.data());rm.members=m;
    if(m[S.uid]&&m[S.uid].kick){toast('The host removed you from the room');rmLeave();return}
    rmSync();rmDrawMembers()},e=>toast(errMsg(e))));
  rm.subs.push(onSnapshot(query(collection(db,'rooms',rid,'messages'),orderBy('ts','desc'),limit(50)),s=>{
    const arr=s.docs.map(d=>({id:d.id,...d.data()})).reverse();
    arr.forEach(x=>{if(!rm.handled['m'+x.id]){rm.handled['m'+x.id]=1;if(x.kind==='gift'&&x.ts>=rm.joinT-2000)rmPop(x)}});
    rm.msgs=arr;rmDrawChat()},e=>{}));
  rm.subs.push(onSnapshot(query(collection(db,'rooms',rid,'signals'),where('to','==',S.uid)),s=>{
    s.docs.forEach(d=>{if(rm.handled['s'+d.id])return;rm.handled['s'+d.id]=1;const x=d.data();deleteDoc(d.ref).catch(()=>{});if(Date.now()-(x.ts||0)<60000)rmSignal(x).catch(()=>{})})},e=>{}));
  rm.timers.push(setInterval(()=>{if(!rm.cur)return;setDoc(doc(db,'rooms',rid,'members',S.uid),{ts:Date.now()},{merge:true}).catch(()=>{});rm.hb=(rm.hb||0)+1;if(rm.hb%2===0)setDoc(doc(db,'rooms',rid),{lastActive:Date.now()},{merge:true}).catch(()=>{});rmSync()},30000));
  rm.timers.push(setInterval(rmTalkTick,200));
  rmDrawMembers();rmDrawChat();
  toast(host?'Your room is live \ud83c\udf99\ufe0f':'You joined the room');
}
function rmPutMe(){
  return setDoc(doc(db,'rooms',rm.cur,'members',S.uid),{role:rm.role,mic:rm.mic,ts:Date.now(),sid:rm.sid,kick:false},{merge:true}).catch(e=>toast(errMsg(e)));
}
async function rmLeave(){
  const id=rm.cur;if(!id)return;
  rm.timers.forEach(clearInterval);rm.subs.forEach(u=>{try{u()}catch(_){}});
  Object.keys(rm.peers).forEach(rmClosePeer);
  if(rm.local)rm.local.getTracks().forEach(t=>t.stop());
  Object.values(rm.auds).forEach(a=>a.remove());try{rm.ac&&rm.ac.close()}catch(_){}
  const others=Object.entries(rm.members).filter(([u,m])=>u!==S.uid&&Date.now()-m.ts<75000).length;
  const rmo=rmq('room');if(rmo)rmo.remove();document.body.classList.remove('roomopen');
  rmClean();
  try{await deleteDoc(doc(db,'rooms',id,'members',S.uid));if(!others)await deleteDoc(doc(db,'rooms',id))}catch(_){}
}
window.addEventListener('pagehide',()=>{if(rm.cur){try{deleteDoc(doc(db,'rooms',rm.cur,'members',S.uid))}catch(_){}}});
async function rmGoSpeaker(silent){
  if(rm.role==='speaker')return true;
  const sp=Object.values(rm.members).filter(m=>m.role==='speaker'&&Date.now()-m.ts<75000).length;
  if(sp>=SEATS&&!silent){toast('All seats are full');return false}
  try{rm.local=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}
  catch(e){toast('Allow the mic to speak');return false}
  rm.role='speaker';rm.mic=!SG().rmute;rm.local.getAudioTracks().forEach(t=>t.enabled=rm.mic);rmWatch('me',rm.local);
  if(rm.cur){Object.keys(rm.peers).forEach(rmClosePeer);await rmPutMe();rmSync();rmDrawMembers()}
  return true;
}
async function rmGoListener(){
  if(rm.role!=='speaker')return;
  if(rm.local)rm.local.getTracks().forEach(t=>t.stop());rm.local=null;rm.role='listener';rm.mic=false;
  Object.keys(rm.peers).forEach(rmClosePeer);await rmPutMe();rmSync();rmDrawMembers();
}
function rmToggleMic(){
  if(rm.role!=='speaker'){rmGoSpeaker();return}
  rm.mic=!rm.mic;rm.local.getAudioTracks().forEach(t=>t.enabled=rm.mic);rmPutMe();rmDrawMembers();
}
/* ----- WebRTC mesh (signalling through Firestore) ----- */
function rmSend(to,type,data,ep){return addDoc(collection(db,'rooms',rm.cur,'signals'),{from:S.uid,to,type,data:JSON.stringify(data),ep,ts:Date.now()}).catch(()=>{})}
function rmMakePc(id,ep,sig){
  const pc=new RTCPeerConnection(ICE),p={pc,ep,sig,buf:[],st:'connecting'};rm.peers[id]=p;
  pc.onicecandidate=e=>{if(e.candidate)rmSend(id,'ice',e.candidate.toJSON(),ep)};
  pc.ontrack=e=>{
    let a=rm.auds[id];if(!a){a=document.createElement('audio');a.autoplay=true;a.playsInline=true;a.style.display='none';document.body.appendChild(a);rm.auds[id]=a}
    a.srcObject=e.streams[0]||new MediaStream([e.track]);a.play().catch(()=>{});rmWatch(id,a.srcObject);
  };
  pc.onconnectionstatechange=()=>{p.st=pc.connectionState;if(pc.connectionState==='failed'||pc.connectionState==='closed'){if(rm.peers[id]===p){rmClosePeer(id);setTimeout(rmSync,2500)}}};
  return p;
}
function rmClosePeer(id){
  const p=rm.peers[id];if(p){try{p.pc.close()}catch(_){}delete rm.peers[id]}
  const a=rm.auds[id];if(a){a.srcObject=null;a.remove();delete rm.auds[id]}
  delete rm.ana[id];delete rm.talk[id];
}
function rmSync(){
  if(!rm.cur)return;const now=Date.now();
  Object.keys(rm.members).forEach(id=>{
    const m=rm.members[id];if(id===S.uid||now-m.ts>=75000)return;
    const need=m.role==='speaker'||rm.role==='speaker',sig=m.role+':'+m.sid,p=rm.peers[id];
    if(!need){if(p)rmClosePeer(id);return}
    if(p&&p.sig!==sig)rmClosePeer(id);
    if(!rm.peers[id]&&S.uid<id)rmCall(id,sig);
  });
  Object.keys(rm.peers).forEach(id=>{const m=rm.members[id];if(!m||now-m.ts>=75000)rmClosePeer(id)});
}
async function rmCall(id,sig){
  const ep=Date.now(),p=rmMakePc(id,ep,sig);
  if(rm.local)rm.local.getTracks().forEach(t=>p.pc.addTrack(t,rm.local));else p.pc.addTransceiver('audio',{direction:'recvonly'});
  const off=await p.pc.createOffer();await p.pc.setLocalDescription(off);
  rmSend(id,'offer',p.pc.localDescription.toJSON(),ep);
}
async function rmSignal(x){
  const from=x.from,data=JSON.parse(x.data);
  if(x.type==='offer'){
    rmClosePeer(from);const m=rm.members[from]||{},p=rmMakePc(from,x.ep,m.role+':'+m.sid);
    await p.pc.setRemoteDescription(data);
    if(rm.local)rm.local.getTracks().forEach(t=>p.pc.addTrack(t,rm.local));
    const ans=await p.pc.createAnswer();await p.pc.setLocalDescription(ans);
    rmSend(from,'answer',p.pc.localDescription.toJSON(),x.ep);
    (rm.pre[from]||[]).filter(c=>c.ep===x.ep).forEach(c=>p.pc.addIceCandidate(c.d).catch(()=>{}));delete rm.pre[from];
    p.buf.forEach(c=>p.pc.addIceCandidate(c).catch(()=>{}));p.buf=[];
  }else if(x.type==='answer'){
    const p=rm.peers[from];if(!p||p.ep!==x.ep||p.pc.remoteDescription)return;
    await p.pc.setRemoteDescription(data);p.buf.forEach(c=>p.pc.addIceCandidate(c).catch(()=>{}));p.buf=[];
  }else if(x.type==='ice'){
    const p=rm.peers[from];
    if(p&&p.ep===x.ep){if(p.pc.remoteDescription)p.pc.addIceCandidate(data).catch(()=>{});else p.buf.push(data)}
    else if(!p){(rm.pre[from]=rm.pre[from]||[]).push({ep:x.ep,d:data})}
  }
}
/* ----- who is talking (glow ring) ----- */
function rmWatch(id,stream){
  if(!rm.ac||!stream||rm.ana[id])return;
  try{const src=rm.ac.createMediaStreamSource(stream),an=rm.ac.createAnalyser();an.fftSize=256;src.connect(an);rm.ana[id]=an}catch(_){}
}
function rmTalkTick(){
  Object.keys(rm.ana).forEach(id=>{
    const an=rm.ana[id],buf=new Uint8Array(an.fftSize);an.getByteTimeDomainData(buf);let s=0;for(const v of buf){const d=(v-128)/128;s+=d*d}
    const on=Math.sqrt(s/buf.length)>0.03&&(id!=='me'||rm.mic),uid=id==='me'?S.uid:id;
    if(rm.talk[id]!==on){rm.talk[id]=on;const el=document.querySelector('[data-ru="'+uid+'"]');if(el)el.classList.toggle('talk',on)}
  });
}
/* ----- drawing ----- */
function rmDrawMembers(){
  const so=rmq('rmseats');if(!so)return;const now=Date.now();
  const fresh=Object.entries(rm.members).filter(([id,m])=>now-m.ts<75000).map(([id,m])=>({id,...m,u:user(id)}));
  const sp=fresh.filter(m=>m.role==='speaker').sort((a,b)=>(a.sid||'').localeCompare(b.sid||'')),ls=fresh.filter(m=>m.role!=='speaker');
  let h='';
  for(let i=0;i<SEATS;i++){const m=sp[i];
    h+=m?`<button class="seat ${rm.talk[m.id===S.uid?'me':m.id]?'talk':''}" data-ru="${m.id}" data-rmem="${m.id}">${avatar(m.u,56)}<span class="smic ${m.mic?'':'off'}">${m.mic?'\ud83c\udfa4':'\ud83d\udd07'}</span><b>${esc(m.u.name)}${m.id===(rm.room||{}).hostId?' \ud83d\udc51':''}</b></button>`:`<button class="seat empty" data-rseat="1"><span class="plus">+</span><b>Empty</b></button>`}
  so.innerHTML=h;
  const lo=rmq('rmlis');if(lo)lo.innerHTML=ls.length?`<small>Listening (${ls.length})</small><div class="lrow">${ls.map(m=>`<button class="lav" data-rmem="${m.id}" title="${esc(m.u.name)}">${avatar(m.u,34)}</button>`).join('')}</div>`:'<small>No listeners yet</small>';
  const mb=rmq('rmmic');if(mb){mb.className='rmmic '+(rm.role==='speaker'?(rm.mic?'on':'off'):'');mb.textContent=rm.role==='speaker'?(rm.mic?'\ud83c\udfa4':'\ud83d\udd07'):'\u270b Speak'}
}
function rmDrawChat(){
  const c=rmq('rmchat');if(!c)return;const my=uset(S.uid),hw=my.hw||[];
  const rows=rm.msgs.filter(m=>!S.blocked[m.uid]&&!(m.kind!=='gift'&&hw.length&&hw.some(w=>(m.text||'').toLowerCase().includes(w))));
  const near=c.scrollHeight-c.scrollTop-c.clientHeight<80;
  c.innerHTML=rows.map(m=>m.kind==='gift'?`<div class="cm gift">${m.gift} <b>@${esc(m.handle)}</b> sent ${esc(m.gname)} to <b>@${esc(m.toHandle)}</b></div>`:`<div class="cm"><b>${esc(m.handle)}</b> ${esc(m.text)}</div>`).join('')||'<div class="cm sys">Start the chat. Talk kindly \ud83d\ude42</div>';
  if(near)c.scrollTop=c.scrollHeight;
}
function rmPop(m){
  const p=rmq('rmpop');if(!p)return;const e=document.createElement('div');e.className='gpop';e.innerHTML=`<span>${m.gift}</span><small>@${esc(m.handle)} \u2192 @${esc(m.toHandle)}</small>`;p.appendChild(e);setTimeout(()=>e.remove(),2600);
}
async function rmSendText(){
  const i=rmq('rmi'),t=(i.value||'').trim();if(!t||!rm.cur)return;i.value='';
  addDoc(collection(db,'rooms',rm.cur,'messages'),{uid:S.uid,handle:(S.me||{}).handle||'user',text:t.slice(0,120),kind:'text',ts:Date.now()}).catch(e=>toast(errMsg(e)));
}
function rmMemberSheet(uid){
  const old=rmq('rmact');if(old)old.remove();const u=user(uid),host=(rm.room||{}).hostId===S.uid;
  const o=document.createElement('div');o.id='rmact';o.className='rmmodal';
  o.innerHTML=`<div class="rmbox"><div style="display:flex;align-items:center;gap:10px">${avatar(u,44)}<div><b>${esc(u.name)}</b><small style="display:block;opacity:.7">@${esc(u.handle)}</small></div></div>
   ${uid!==S.uid?`<button class="btn" data-gto="${uid}">\ud83c\udf81 Send gift</button>`:(rm.role==='speaker'?'<button class="btn ghost" id="rmdown">Leave seat (listen only)</button>':'')}
   ${host&&uid!==S.uid?`<button class="btn ghost" data-kick="${uid}">Remove from room</button>`:''}<button class="small" id="rmclose">Close</button></div>`;
  rmq('room').appendChild(o);
}
function rmGiftSheet(to){
  const old=rmq('rmact');if(old)old.remove();const u=user(to),coins=(S.me||{}).coins||0;
  const o=document.createElement('div');o.id='rmact';o.className='rmmodal';
  o.innerHTML=`<div class="rmbox"><b>Send a gift to @${esc(u.handle)}</b><small style="opacity:.75">You have ${coins} Spark Coins. The receiver gets 80%.</small>
   <div class="gfts">${GIFTS.map((g,i)=>`<button class="gft" data-gi="${i}" data-gto="${to}" ${coins<g[2]?'disabled':''}><span>${g[0]}</span><b>${g[1]}</b><small>${g[2]} coins</small></button>`).join('')}</div><button class="small" id="rmclose">Close</button></div>`;
  rmq('room').appendChild(o);
}
async function rmGift(i,to){
  const g=GIFTS[i],me=S.me||{};if(!g||to===S.uid)return;
  if(uset(to).rgift===false){toast('This user is not accepting gifts');return}
  if((me.coins||0)<g[2]){toast('Not enough coins');return}
  try{const b=writeBatch(db);
    b.set(doc(db,'users',S.uid),{coins:increment(-g[2])},{merge:true});
    b.set(doc(db,'users',to),{coins:increment(Math.floor(g[2]*0.8))},{merge:true});await b.commit();
    me.coins=(me.coins||0)-g[2];S.me=me;
    addDoc(collection(db,'rooms',rm.cur,'messages'),{uid:S.uid,handle:me.handle||'user',kind:'gift',gift:g[0],gname:g[1],to,toHandle:user(to).handle,c:g[2],ts:Date.now()}).catch(()=>{});
    toast(g[0]+' sent!');notify(to,'gift');
  }catch(e){toast(errMsg(e))}
  const a=rmq('rmact');if(a)a.remove();
}
document.addEventListener('click',e=>{
  const t=e.target;let b;
  if(t.closest('#rmbtn')){mem.menu=false;rmOpenList();return}
  if(rmq('rlist')||rmq('rcreate')){
    if(t.closest('#rlx')){rmCloseList();return}
    if(t.closest('#rlnew')){rmCreateForm();return}
    if(t.closest('#rcx')){const c=rmq('rcreate');if(c)c.remove();return}
    if(t.closest('#rcgo')){rmCreate();return}
    if((b=t.closest('[data-rl]'))){rm.lang=b.dataset.rl;rmListDraw();return}
    if((b=t.closest('[data-rj]'))){const r=rm.list.find(x=>x.id===b.dataset.rj);if(r){rmCloseList();rmJoin(r.id,r,false)}return}
  }
  if(!rm.cur)return;
  if(t.closest('#rmleave')){rmLeave();return}
  if(t.closest('#rmmic')){rmToggleMic();return}
  if(t.closest('#rmsend')){rmSendText();return}
  if(t.closest('#rmgift')){const h=(rm.room||{}).hostId;const first=h&&h!==S.uid?h:Object.keys(rm.members).find(u=>u!==S.uid);if(first)rmGiftSheet(first);else toast('No one else is in the room yet');return}
  if(t.closest('#rmclose')){const a=rmq('rmact');if(a)a.remove();return}
  if(t.closest('#rmdown')){const a=rmq('rmact');if(a)a.remove();rmGoListener();return}
  if((b=t.closest('[data-rseat]'))){if(rm.role!=='speaker')rmGoSpeaker();return}
  if((b=t.closest('[data-rmem]'))){rmMemberSheet(b.dataset.rmem);return}
  if((b=t.closest('[data-gi]'))){rmGift(+b.dataset.gi,b.dataset.gto);return}
  if((b=t.closest('[data-gto]'))){rmGiftSheet(b.dataset.gto);return}
  if((b=t.closest('[data-kick]'))){setDoc(doc(db,'rooms',rm.cur,'members',b.dataset.kick),{kick:true},{merge:true}).catch(()=>{});const a=rmq('rmact');if(a)a.remove();toast('Removed');return}
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='rmi'){e.preventDefault();rmSendText()}});
{const st=document.createElement('style');st.textContent=`
.rmov{position:fixed;inset:0;z-index:40;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;overflow-y:auto}
.rmov.dark{background:linear-gradient(180deg,#1b1240,#0b1220);color:#fff;overflow:hidden}
.rmtop{display:flex;align-items:center;gap:12px;padding:max(12px,env(safe-area-inset-top)) 14px 10px}.rmtop b{display:block;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rmtop small{display:block;opacity:.7;font-size:11.5px}.rmtop>div{flex:1;min-width:0}
.rmov.dark .iconbtn{background:rgba(255,255,255,.14);color:#fff;border:0;font-size:22px}
.rmlive{font-size:11px;font-weight:800;color:#ff5a5f;white-space:nowrap}
.rmlist{display:grid;gap:10px;padding:6px 14px 24px}
.rmcard{display:flex;align-items:center;gap:12px;padding:12px;border-radius:18px;background:var(--card);border:1.5px solid var(--line);text-align:left;width:100%;color:inherit}.rmcard small{display:block;color:var(--muted);font-size:11.5px;margin-top:2px}.rmcard b{display:block;font-size:14.5px}
.rmform{display:grid;gap:8px;padding:6px 16px 24px}
.rmseats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:6px 16px}
.seat{display:grid;justify-items:center;gap:4px;position:relative;color:inherit;padding:6px 0;background:none;border:0}.seat b{font-size:11.5px;max-width:92px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.seat .av{box-shadow:0 0 0 3px transparent;transition:box-shadow .12s}.seat.talk .av{box-shadow:0 0 0 3px #3ddc97,0 0 18px #3ddc97}
.seat.empty .plus{width:56px;height:56px;border-radius:50%;border:2px dashed rgba(255,255,255,.35);display:grid;place-items:center;font-size:24px;opacity:.8}.seat.empty b{opacity:.55;font-weight:600}
.smic{position:absolute;top:44px;right:calc(50% - 38px);font-size:13px;background:#0b1220;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;border:2px solid #1b1240}.smic.off{background:#5b2230}
.rmlis{padding:4px 16px}.rmlis small{opacity:.7;font-size:11px}.lrow{display:flex;gap:8px;overflow-x:auto;padding:6px 0}.lav{flex:none;background:none;border:0;padding:0}
.rmchat{flex:1;min-height:0;overflow-y:auto;padding:8px 16px;display:flex;flex-direction:column;gap:6px}
.cm{font-size:13px;background:rgba(255,255,255,.08);padding:6px 10px;border-radius:12px;align-self:flex-start;max-width:92%;word-break:break-word}.cm b{color:#ffd36b}.cm.gift{background:rgba(255,107,99,.2)}.cm.sys{opacity:.7;background:none}
.rmbar{display:flex;gap:8px;align-items:center;padding:8px 12px max(10px,env(safe-area-inset-bottom));background:rgba(0,0,0,.25)}
.rmbar input{flex:1;min-width:0;border:0;border-radius:99px;padding:11px 14px;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-size:14px}.rmbar input::placeholder{color:rgba(255,255,255,.55)}
.rmmic{flex:none;min-width:48px;height:44px;border-radius:99px;border:0;font-weight:800;font-size:15px;padding:0 14px;background:#12a594;color:#fff}.rmmic.on{background:#12a594}.rmmic.off{background:#8c2f3f}
.rmsend{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:18px}
.rmmodal{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;z-index:5}.rmbox{background:#fff;color:#0b1220;width:100%;border-radius:24px 24px 0 0;padding:16px 16px max(16px,env(safe-area-inset-bottom));display:grid;gap:10px}.rmbox small{display:block}
.gfts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.gft{display:grid;justify-items:center;gap:2px;padding:10px 4px;border-radius:14px;border:1.5px solid var(--line);background:#f6f8fa;color:#0b1220}.gft:disabled{opacity:.4}.gft span{font-size:26px}.gft b{font-size:12px}.gft small{font-size:10.5px;color:#5b6573}
#rmpop{position:absolute;left:0;right:0;top:35%;pointer-events:none;display:grid;justify-items:center}
.gpop{display:grid;justify-items:center;animation:gpop 2.6s ease-out forwards}.gpop span{font-size:84px}.gpop small{background:rgba(0,0,0,.55);padding:3px 10px;border-radius:99px;font-size:12px}
@keyframes gpop{0%{transform:scale(.3);opacity:0}15%{transform:scale(1.15);opacity:1}30%{transform:scale(1)}80%{opacity:1}100%{transform:translateY(-80px);opacity:0}}
body.roomopen #ghf,body.roomopen #gvf{display:none!important}
.rmcard{margin:0}.rmbtn2{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:10px 0;padding:12px 14px;border-radius:18px;border:0;color:#fff;font-weight:800;background:linear-gradient(135deg,#7c3aed,#e11d6a);text-align:left}.rmbtn2 small{display:block;font-weight:600;opacity:.92;font-size:11.5px;margin-top:2px}.rmbtn2 i{font-style:normal;font-size:22px}
`;document.head.appendChild(st)}

/* ---------- RK_SET2: the rest of the Settings systems, all working ---------- */
const SET_GROUPS=[
 ['Privacy and safety',[[1,'Account Privacy','priv'],[4,'Blocked Accounts','blocked'],[7,'Location Privacy','loc'],[8,'Message Controls','msg'],[11,'Comments','cmw'],[13,'Restricted Accounts','restr'],[15,'Hidden Words','words'],[17,'Muted Accounts','muted'],[19,'Like and Share Counts','cnt']]],
 ['Your content',[[3,'Crossposting','xpost'],[6,'Live Settings','live'],[12,'Sharing and Reuse','share'],[16,'Favorites','fav'],[18,'Content Preferences','cprefs'],[20,'Feed Preferences','feedp'],[22,'Archiving and Downloading','archive']]],
 ['App and device',[[21,'Device Permissions','perm'],[23,'Accessibility','access'],[24,'Language and Translation','lang'],[25,'Data Usage','dsave'],[26,'Media Quality','mq'],[27,'Website Permissions','webperm'],[41,'Notification Settings','notif']]],
 ['Account',[[28,'User Dashboard','dash'],[32,'Account Status','status'],[33,'Privacy Center','pc'],[34,'Help Center','help'],[35,'Report a Problem','prob'],[36,'Account Recovery','recov'],[37,'Login and Security','secu'],[38,'Two-Factor Authentication','tfa'],[39,'Login Activity','logins'],[40,'Active Sessions','sess'],[47,'Copyright Protection','copy'],[48,'Report and Moderation','mod'],[49,'Data Export','export'],[50,'Delete Account','del']]],
 ['Creator and money',[[29,'Account Type and Tools','acct'],[30,'Insights and Analytics','insights'],[42,'Advertisement Settings','ads'],[43,'Monetization','monet'],[46,'Creator Settings','creator']]]
];
const SET_PAID=[31,44,45];
const SDEV=(()=>{try{let d=localStorage.getItem('rk.dev');if(!d){d=Math.random().toString(36).slice(2,10);localStorage.setItem('rk.dev',d)}return d}catch(_){return 'dev'}})();
const devName=()=>{const m=(navigator.userAgent.match(/\(Linux; Android [\d.]+; ([^)]+?)(?: Build|\))/)||[])[1];return m?m.trim():(/Android/.test(navigator.userAgent)?'Android phone':'Browser')};
const dtxt=t=>t?new Date(t).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'-';
const maskEm=e=>{if(!e)return '-';const p=e.split('@');return (p[0].slice(0,2)+'***@'+(p[1]||''))};
const ztogd=(key,label,desc)=>`<button class="zrow" data-ztd="${key}"><span><b>${label}</b>${desc?`<small>${desc}</small>`:''}</span>${zsw(SG()[key]!==false)}</button>`;
const zlink=(href,t)=>`<a class="mrow linkrow" target="_blank" rel="noopener" href="${href}">${t}</a>`;
const myPosts=()=>S.posts.filter(p=>p.authorId===S.uid);
const favIds=()=>SG().fav||[];
/* ---- helpers used by the rest of the app ---- */
const waA=(p,u)=>(p.authorId!==S.uid&&uset(p.authorId).noshare)?'':`<button type="button" class="wa" data-shr="${p.id}" aria-label="Share">${ic('share')}</button>`;
const favBtn=p=>`<button data-fav="${p.id}" class="${favIds().includes(p.id)?'liked':''}" aria-label="Save">${ic('save')}</button>`;
const trLink=t=>(uset(S.uid).trbtn&&t)?` <a class="trl" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&tl=${uset(S.uid).trl||'hi'}&text=${encodeURIComponent(t)}&op=translate">Translate</a>`:'';
function vsrc(u){const s=SG(),q=s.dsave?'low':(s.pq||'auto');if(!u||u.indexOf('/upload/')<0)return u;
  return q==='low'?u.replace('/upload/','/upload/q_auto:low,w_480,c_limit/'):q==='auto'?u.replace('/upload/','/upload/q_auto/'):u}
const feedFilt=p=>!SG().fonly||p.authorId===S.uid||!!S.following[p.authorId];
const fscore=p=>(SG().fo==='fol'&&S.following[p.authorId]?2:0)+((SG().pc||[]).includes(p.cat)?1:0);
const feedSort=(a,b)=>bst(b.authorId)-bst(a.authorId)||fscore(b)-fscore(a);
function applyAccess(){
  const s=SG(),h=document.documentElement,b=document.body;
  h.classList.toggle('tz1',s.tsz==='big');h.classList.toggle('tz2',s.tsz==='xl');
  b.classList.toggle('nomo',!!s.nomo);b.classList.toggle('hcon',!!s.hcon);
}
function afterPost(){if(SG().xp){mem.xshare=true;render(true)}}
function xshareSheet(){
  const wa='https://wa.me/?text='+encodeURIComponent('I posted something new on Relsh Klik! See it: '+location.origin+location.pathname);
  return sheet(head('Posted! \ud83c\udf89','xsx')+`<p class="small" style="text-align:left">Share it on WhatsApp too so your friends see it.</p><a class="btn" target="_blank" rel="noopener" href="${wa}" style="text-align:center;display:block">Send on WhatsApp</a><button class="small" id="xsx2">Not now</button>`);
}
/* ---- notifications (in-app) ---- */
function notify(to,type,postId){
  if(!to||to===S.uid)return;if(uset(to)['nt_'+type]===false)return;
  addDoc(collection(db,'users',to,'notifs'),{type,from:S.uid,handle:(S.me||{}).handle||'user',postId:postId||null,ts:Date.now()}).catch(()=>{});
}
const nSeen=()=>{try{return +localStorage.getItem('rk.nseen')||0}catch(_){return 0}};
const nUnseen=()=>(S.notifs||[]).filter(n=>n.ts>nSeen()&&uset(S.uid)['nt_'+n.type]!==false).length;
function notifStart(){
  if(mem.nsub)return;mem.nsub=true;const uid=S.uid;
  unsubs.push(onSnapshot(query(collection(db,'users',uid,'notifs'),orderBy('ts','desc'),limit(30)),s=>{if(S.uid!==uid)return;S.notifs=s.docs.map(d=>({id:d.id,...d.data()}));rr()},()=>{}));
}
function sessInit(){
  if(mem.sessDone||!S.me)return;mem.sessDone=true;const now=Date.now();
  const sess=Object.assign({},S.me.sess||{});sess[SDEV]={t:now,n:devName(),kill:false};
  Object.keys(sess).forEach(k=>{if(now-(sess[k].t||0)>30*864e5&&k!==SDEV)delete sess[k]});
  const lg=(S.me.logins||[]).slice(-9).concat([{t:now,n:devName()}]);
  setDoc(doc(db,'users',S.uid),{logins:lg,sess},{merge:true}).catch(()=>{});
}
function sessCheck(){
  const s=S.me&&S.me.sess&&S.me.sess[SDEV];
  if(s&&s.kill&&!mem.killing){mem.killing=true;setDoc(doc(db,'users',S.uid),{sess:{[SDEV]:{kill:false}}},{merge:true}).finally(()=>{mem.killing=false;mem.sessDone=false;toast('You were logged out from this device');signOut(auth)})}
}
function nfSheet(){
  const T={like:'sparked your post \u2728',cm:'commented \ud83d\udcac',fol:'connected with you \ud83e\udd1d',freq:'sent you a Connect request \ud83d\udd12',gift:'sent you a gift \ud83c\udf81'};
  const rows=(S.notifs||[]).filter(n=>uset(S.uid)['nt_'+n.type]!==false).map(n=>`<div class="cmrow"><b>@${esc(n.handle)}</b> ${T[n.type]||''}<small>${ago(n.ts)}</small></div>`).join('');
  return sheet(head('Notifications','nfx')+`<div class="cmlist">${reqRows()}${rows||'<div class="empty">No notifications yet.</div>'}</div>`);
}
/* ---- settings pages ---- */
const ZP={
 xpost:()=>zinfo('What to do after posting?')+ztog('xp','Show WhatsApp share after posting','A share button appears after every new photo, clip or video.'),
 live:()=>zinfo('Party Room settings.')+ztogd('rgift','Receive gifts','If you turn this off, no one can send you gifts in a room.')+ztog('rmute','Join rooms with mic muted','Your mic stays off when you take a seat until you turn it on.'),
 share:()=>zinfo('How others can use your posts.')+ztog('noshare','Turn off sharing','Others will not see a share button on your posts.'),
 fav:()=>{const ids=favIds(),ps=ids.map(id=>S.posts.find(p=>p.id===id)).filter(Boolean);
   return zinfo('Tap \ud83d\udd16 below a photo and it will be saved here.')+(ps.length?`<div class="pgrid">${ps.map(p=>`<div class="ptile">${okImg(p.img)?`<img alt="Saved photo" src="${p.img}">`:'<div class="pt0">\ud83d\udcf7</div>'}<button class="favx" data-fav="${p.id}" aria-label="Remove">\u2715</button></div>`).join('')}</div>`:'<div class="empty">Nothing saved yet.</div>')},
 cprefs:()=>{const pc=SG().pc||[],hc=SG().hc||[];const cs=CATS.slice(1);
   return zinfo('<b>Favourite categories</b> Shown first in your Feed.')+`<div class="reasons">${cs.map(c=>`<button class="chip ${pc.includes(c)?'on':''}" data-zl="pc:${c}">${c}</button>`).join('')}</div>`+zinfo('<b>Hide</b> These categories will not appear in your Feed.')+`<div class="reasons">${cs.map(c=>`<button class="chip ${hc.includes(c)?'on':''}" data-zl="hc:${c}">${c}</button>`).join('')}</div>`},
 feedp:()=>zinfo('How should the Feed look?')+zch('fo',[['new','Newest first'],['fol','Connections’ posts first']],'new')+ztog('fonly','Only Connections’ posts','The Feed will show only people you are connected with.'),
 archive:()=>{const ps=myPosts();return zinfo('Archiving hides a post from everyone without deleting it. With Download you can keep your own file.')+(ps.length?ps.map(p=>`<div class="zrow"><span class="zu">${p.kind==='long'||p.kind==='video'?'<i class="zn">\ud83c\udfac</i>':(okImg(p.img)?`<img src="${p.img}" alt="" style="width:40px;height:40px;border-radius:10px;object-fit:cover">`:'<i class="zn">\ud83d\udcf7</i>')}<b style="font-size:12.5px">${esc((p.cap||'').slice(0,28))}<small>${p.archived?'Archived':'Visible'} \u00b7 ${esc(p.cat)}</small></b></span><span style="display:flex;gap:6px"><button class="btn sm ghost" data-arc="${p.id}">${p.archived?'Restore':'Archive'}</button>${p.kind==='long'||p.kind==='video'?`<a class="btn sm ghost" target="_blank" rel="noopener" href="${esc(p.vid)}">Video</a>`:(okImg(p.img)?`<a class="btn sm ghost" download="relsh-klik-${p.id}.jpg" href="${p.img}">Photo</a>`:'')}</span></div>`).join(''):'<div class="empty">No posts yet.</div>')},
 access:()=>zinfo('Text size')+zch('tsz',[['normal','Normal'],['big','Large'],['xl','Largest']],'normal')+ztog('nomo','Reduce animation','Turns off moving animations.')+ztog('hcon','High contrast','Makes small text darker and clearer.'),
 lang:()=>uiPicker()+zinfo('Show a Translate button below posts. It opens in Google Translate.')+ztog('trbtn','Show Translate button','')+zinfo('Translate into which language?')+zch('trl',[['hi','Hindi'],['en','English'],['bn','Bengali'],['mr','Marathi'],['ta','Tamil'],['te','Telugu'],['gu','Gujarati'],['pa','Punjabi'],['ur','Urdu']],'hi'),
 dsave:()=>zinfo('To use less internet data.')+ztog('dsave','Data saver','Videos play in lower quality and use less data.'),
 mq:()=>zinfo('Video playback quality')+zch('pq',[['auto','Auto'],['low','Low (save data)'],['high','Best']],'auto')+zinfo('Photo upload quality')+zch('uq',[['normal','Normal (jaldi upload)'],['high','High (bigger size)']],'normal'),
 webperm:()=>zinfo('Permissions this app has:')+['camera:Camera','microphone:Mic','geolocation:Location','notifications:Notification'].map(x=>{const p=x.split(':');return `<div class="zrow"><b>${p[1]}</b><span class="zbadge" id="wp-${p[0]}">...</span></div>`}).join('')+zinfo('To change: Chrome menu (\u22ee) \u2192 Settings \u2192 Site settings.'),
 notif:()=>zinfo('Which notifications do you want? (Shown in the bell \ud83d\udd14)')+ztogd('nt_like','Spark (like)','')+ztogd('nt_cm','Thoughts (comments)','')+ztogd('nt_fol','New Connections','')+ztogd('nt_gift','Gifts','')+zinfo('These notifications appear in the bell inside the app. Phone notifications are not available yet.'),
 dash:()=>{const ps=myPosts().filter(p=>!p.archived),L=ps.reduce((a,p)=>a+((meta[p.id]||{}).likes||0),0),C=ps.reduce((a,p)=>a+((meta[p.id]||{}).comments||0),0),me=S.me||{};
   const row=(a,b)=>`<div class="zrow"><b>${a}</b><span class="zbadge live">${b}</span></div>`;
   return row('Posts (photo)',ps.filter(p=>p.kind!=='video'&&p.kind!=='long').length)+row('Clips',ps.filter(p=>p.kind==='video').length)+row('Stage videos',ps.filter(p=>p.kind==='long').length)+row('Total Sparks received',L)+row('Total comments received',C)+row('Your Connections (followers)',S.followersN)+row('You are connected to',Object.keys(S.following).length)+row('Spark Coins',me.coins||0)+row('Friends who joined by invite',me.refN||0)+row('Blocked',Object.keys(S.blocked).length)},
 recov:()=>zinfo('Your account was created with Google. So Google manages the password and recovery.')+zinfo('Login email: '+esc(maskEm((auth.currentUser||{}).email)))+zinfo('<b>If you lose your account:</b> Get it back with Google Account Recovery, then log in with the same email. Your posts and coins will be there.')+zlink('https://accounts.google.com/signin/recovery','Open Google Account Recovery')+zlink('https://myaccount.google.com/security','Google Security checkup'),
 secu:()=>{const u=auth.currentUser||{};return zinfo('Login method: Google')+zinfo('Email: '+esc(maskEm(u.email)))+zinfo('Last login: '+esc(u.metadata&&u.metadata.lastSignInTime?new Date(u.metadata.lastSignInTime).toLocaleString('en-IN'):'-'))+zinfo('This device: '+esc(devName()))+zinfo('Protection for keeping you logged in: '+((()=>{try{return localStorage.getItem('rk.persist')==='1'?'Pakki ✅':'Normal'}catch(_){return '-'}})()))+((()=>{try{const l=+localStorage.getItem('rk.lost');return l?zinfo('Last time login was not remembered: '+dtxt(l)+'. This happens when the phone or browser data is cleared.'):''}catch(_){return ''}})())+`<button class="btn ghost" id="zlogout">Log out from this device</button>`+zinfo('To log out from all devices, open “Active Sessions”.')},
 tfa:()=>zinfo('Google handles your login, so turn on 2-step verification in your Google account. It also protects your Relsh Klik account.')+zlink('https://myaccount.google.com/signinoptions/twosv','Turn on Google 2-Step'),
 logins:()=>{const l=(S.me&&S.me.logins||[]).slice().reverse();return zinfo('Recent logins:')+(l.length?l.map(x=>`<div class="zrow"><b>${esc(x.n||'Device')}<small>${dtxt(x.t)}</small></b></div>`).join(''):'<div class="empty">No records yet.</div>')+zinfo('Do not recognise a login? Change your Google password and log out from Active Sessions.')},
 sess:()=>{const s=Object.entries((S.me&&S.me.sess)||{}).sort((a,b)=>(b[1].t||0)-(a[1].t||0));return zinfo('Places where you are logged in.')+s.map(([id,x])=>`<div class="zrow"><b>${esc(x.n||'Device')}${id===SDEV?' (this device)':''}<small>Last used: ${dtxt(x.t)}${x.kill?' \u00b7 logging out':''}</small></b>${id===SDEV?'':`<button class="btn sm ghost" data-sk="${id}">Log out</button>`}</div>`).join('')+(s.length>1?'<button class="btn ghost" id="sk-all">Log out from all other devices</button>':'')},
 copy:()=>zinfo('If someone posted your photo or video without permission, tell us here. Our team will check.')+`<textarea class="plain" id="zpt" maxlength="400" placeholder="Whose post is it (@handle) and what is the problem?"></textarea><button class="btn" id="zps2">Send copyright report</button>`+zinfo('Upload only what belongs to you.'),
 mod:()=>zinfo('We remove these: hate, threats, obscene pictures, fraud, fake accounts, copyright violations.')+zinfo('Use \u22ef on any post and choose “Report”. The team reviews and removes it. You can also block or mute someone.')+zinfo('<b>Your reports:</b>')+'<div id="myrep" class="small">Checking...</div>',
 export:()=>zinfo('Download all your data in one file (profile, post list, settings, coins).')+'<button class="btn" id="zexp">Download data</button>',
 acct:()=>zinfo('What type is your account?')+zch('acty',[['personal','Personal'],['creator','\ud83c\udfac Creator'],['business','\ud83c\udfe2 Business']],'personal')+zinfo('Choosing Creator or Business shows a small badge next to your name.')+zinfo('Contact for brands (shown in your Media Kit):')+`<input class="plain" id="zmkc" maxlength="60" placeholder="WhatsApp number or email" value="${esc(SG().mkc||'')}"><button class="btn ghost" id="mkbtn">View Media Kit</button>`,
 insights:()=>{const ps=myPosts().filter(p=>!p.archived).map(p=>({p,l:(meta[p.id]||{}).likes||0,c:(meta[p.id]||{}).comments||0})).sort((a,b)=>(b.l+b.c)-(a.l+a.c));
   const row=x=>`<div class="zrow"><b>${esc((x.p.cap||'').slice(0,30))}<small>${esc(x.p.cat)} \u00b7 ${x.p.kind==='long'?'Stage':x.p.kind==='video'?'Clip':'Photo'}</small></b><span class="zbadge live">${x.l} Spark \u00b7 ${x.c} Thoughts</span></div>`;
   return ps.length?zinfo('Best post:')+row(ps[0])+zinfo('All posts:')+ps.slice(0,15).map(row).join(''):'<div class="empty">Upload a post, then you will see here which one did well.</div>'},
 ads:()=>zinfo('A short brand ad can appear in the middle of long Stage videos. There is no option to choose ads yet. We do not sell your data to advertisers.'),
 monet:()=>{const f=S.followersN,n=myPosts().length;const bar=(a,t,l)=>`<div class="zrow" style="display:block"><b>${l}: ${Math.min(a,t)} / ${t}</b><div class="putop"><i style="width:${Math.min(100,Math.round(a/t*100))}%"></i></div></div>`;
   return zinfo('To be eligible for earnings you need:')+bar(f,500,'Connections')+bar(n,10,'Posts')+zinfo(f>=500&&n>=10?'\ud83c\udf89 You are eligible! The earning system will be added soon.':'Once both are complete, the earning option will open here.')},
 creator:()=>zinfo('This will be preselected when you upload a long video.')+`<div class="small">Category</div><select class="plain" id="zdc">${LONGCATS.map(c=>`<option ${(SG().dcat||'Entertainment')===c?'selected':''}>${c}</option>`).join('')}</select><div class="small">Language</div><select class="plain" id="zdl">${LANGS.map(c=>`<option ${(SG().dlang||'Hindi')===c?'selected':''}>${c}</option>`).join('')}</select>`+zinfo('Who can see it')+zch('dvis',[['public','Public'],['conn','Only Connections'],['priv','Private']],'public')
};
/* old zpage keeps the first pages; new pages come from ZP */
const zpage0=zpage;
zpage=function(k,it){return ZP[k]?ZP[k](it):zpage0(k,it)};
function zafter(k){
  if(k==='webperm'&&navigator.permissions){['camera','microphone','geolocation','notifications'].forEach(n=>{
    navigator.permissions.query({name:n}).then(r=>{const e=document.getElementById('wp-'+n);if(e){e.textContent=r.state==='granted'?'Allowed':r.state==='denied'?'Blocked':'Puchhega';e.className='zbadge '+(r.state==='granted'?'live':'')}}).catch(()=>{const e=document.getElementById('wp-'+n);if(e)e.textContent='Not known'})})}
  if(k==='mod'){getDocs(query(collection(db,'reports'),where('reporterId','==',S.uid),limit(20))).then(s=>{const e=document.getElementById('myrep');if(!e)return;const a=s.docs.map(d=>d.data());e.innerHTML=a.length?a.map(x=>`<div class="zrow"><b>${esc(x.type||'report')}<small>${esc((x.reason||'').slice(0,60))}</small></b><span class="zbadge">In review</span></div>`).join(''):'You have not reported anything yet.'}).catch(()=>{const e=document.getElementById('myrep');if(e)e.textContent='Cannot show right now.'})}
}
const setSheet0=setSheet;
setSheet=function(){const h=setSheet0();if(mem.set==='webperm'||mem.set==='mod')setTimeout(()=>zafter(mem.set),0);return h};
function exportData(){
  const me=Object.assign({},S.me||{});delete me.pic;
  const data={app:'Relsh Klik',exportedAt:new Date().toISOString(),profile:me,posts:myPosts().map(p=>({id:p.id,kind:p.kind||'photo',cat:p.cat,caption:p.cap,video:p.vid||null,seconds:p.dur||null,description:p.desc||null,archived:!!p.archived})),settings:SG(),coins:(S.me||{}).coins||0,blocked:Object.keys(S.blocked)};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='relsh-klik-data.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Download started');
}
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if(t.closest('#xsx')||t.closest('#xsx2')){mem.xshare=false;render(true);return}
  if(t.closest('#nfx')){mem.nf=false;render(true);return}
  if(t.closest('#notif')){mem.nf=true;try{localStorage.setItem('rk.nseen',String(Date.now()))}catch(_){}render(true);return}
  if((b=t.closest('[data-fav]'))){e.stopPropagation();const id=b.dataset.fav,a=favIds().slice(),i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);
    S.me=Object.assign({},S.me||{});S.me.set=Object.assign({},S.me.set||{},{fav:a});setDoc(doc(db,'users',S.uid),{set:{fav:a}},{merge:true}).catch(er=>toast(errMsg(er)));
    if(mem.set==='fav')zsave({});else{b.classList.toggle('liked',i<0);toast(i<0?'Saved \ud83d\udd16':'Removed')}return}
  if(!mem.set)return;
  if((b=t.closest('[data-ztd]'))){const k=b.dataset.ztd;zsave({[k]:SG()[k]===false});return}
  if((b=t.closest('[data-zl]'))){const p=b.dataset.zl.split(':'),a=(SG()[p[0]]||[]).slice(),i=a.indexOf(p[1]);if(i>=0)a.splice(i,1);else a.push(p[1]);zsave({[p[0]]:a});return}
  if((b=t.closest('[data-arc]'))){const p=S.posts.find(x=>x.id===b.dataset.arc);if(p){setDoc(doc(db,cOf(p.id),p.id),{archived:!p.archived},{merge:true}).then(()=>toast(p.archived?'Restored':'Archived')).catch(er=>toast(errMsg(er)))}return}
  if(t.closest('#zlogout')){mem.set=false;signOut(auth);return}
  if((b=t.closest('[data-sk]'))){setDoc(doc(db,'users',S.uid),{sess:{[b.dataset.sk]:{kill:true}}},{merge:true}).then(()=>toast('Logout sent')).catch(er=>toast(errMsg(er)));return}
  if(t.closest('#sk-all')){const o={};Object.keys((S.me&&S.me.sess)||{}).forEach(k=>{if(k!==SDEV)o[k]={kill:true}});setDoc(doc(db,'users',S.uid),{sess:o},{merge:true}).then(()=>toast('Other devices logged out')).catch(er=>toast(errMsg(er)));return}
  if(t.closest('#zexp')){exportData();return}
  if(t.closest('#zps2')){const v=($('zpt').value||'').trim();if(!v)return;addReport({reporterId:S.uid,type:'copyright',reason:v.slice(0,400),createdAt:serverTimestamp()}).then(()=>{toast('Report sent');mem.set='root';render(true)}).catch(er=>toast(errMsg(er)));return}
});
app.addEventListener('change',e=>{
  if(!mem.set)return;const id=e.target.id;
  if(id==='zmkc')zsave({mkc:e.target.value.trim()});if(id==='zdc')zsave({dcat:e.target.value});if(id==='zdl')zsave({dlang:e.target.value});
});
{const st=document.createElement('style');st.textContent=`
html.tz1 #view{zoom:1.12}html.tz2 #view{zoom:1.25}
body.nomo *,body.nomo *:before,body.nomo *:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
body.hcon{--muted:var(--fg);--line:#6b7480}body.hcon .small,body.hcon small{opacity:1!important}
.trl{font-size:11px;font-weight:800;color:var(--teal);margin-left:6px}
.pbar{height:8px;border-radius:99px;background:var(--line);margin-top:6px;overflow:hidden}.pbar i{display:block;height:100%;background:linear-gradient(90deg,var(--teal),var(--coral))}
.ndot{position:absolute;top:6px;right:7px;width:9px;height:9px;border-radius:50%;background:var(--coral);border:2px solid var(--bg)}#notif{position:relative}
.ptile{position:relative}.favx{position:absolute;top:4px;right:4px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:12px}
.pt0{display:grid;place-items:center;width:100%;height:100%;font-size:26px}
`;document.head.appendChild(st)}

/* ---------- RK_KIT: Sponsored label + Media Kit ---------- */
const sponTag=p=>p.spons?`<span class="spon">Sponsored${p.brand?' \u00b7 '+esc(p.brand):''}</span>`:'';
const spx=()=>(mem.spon&&(mem.sbrand||'').trim())?{spons:true,brand:mem.sbrand.trim().slice(0,30)}:{};
const sponBlock=()=>`<label class="zrow sponrow"><span><b>Is this a sponsored post?</b><small>Choose this if a brand gave you money or products. The label is required.</small></span><input type="checkbox" id="spon" ${mem.spon?'checked':''}></label>${mem.spon?`<input class="plain" id="sbrand" maxlength="30" placeholder="Brand name (required)" value="${esc(mem.sbrand||'')}">`:''}`;
const kitURL=uid=>location.origin+location.pathname.replace(/index\.html$/,'')+'?kit='+uid;
try{const k0=new URLSearchParams(location.search).get('kit');if(k0)localStorage.setItem('rk.kit',k0)}catch(_){}
function kitCheck(){
  if(mem.kitDone)return;let k=null;try{k=localStorage.getItem('rk.kit')}catch(_){}
  if(k&&!S.users[k]){uGet(k).then(()=>{if(S.users[k])kitCheck()}).catch(()=>{});return}
  if(k&&S.users[k]){mem.kitDone=true;try{localStorage.removeItem('rk.kit')}catch(_){}openKit(k)}
}
async function openKit(uid){
  mem.kit=uid;mem.kitN=null;mem.menu=false;render(true);
  try{const c=await getCountFromServer(collection(db,'users',uid,'followers'));if(mem.kit===uid){mem.kitN=c.data().count;render(true)}}catch(_){}
}
function kitSheet(){
  const uid=mem.kit;authorPosts(uid);const u=user(uid),mine=uid===S.uid,set=(uid===S.uid?S.me:S.users[uid]||{}).set||{};
  const ps=S.posts.filter(p=>p.authorId===uid&&!p.archived&&(mine||visible(p)));
  const L=x=>((meta[x.id]||{}).likes||0),C=x=>((meta[x.id]||{}).comments||0);
  const likes=ps.reduce((a,p)=>a+L(p),0),cms=ps.reduce((a,p)=>a+C(p),0);
  const fol=mine?S.followersN:(mem.kitN==null?'...':mem.kitN);
  const cats={};ps.forEach(p=>cats[p.cat]=(cats[p.cat]||0)+1);
  const topc=Object.entries(cats).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);
  const langs=[...new Set(ps.filter(p=>p.lang).map(p=>p.lang))];
  const best=ps.slice().sort((a,b)=>(L(b)+C(b))-(L(a)+C(a))).slice(0,3);
  const eng=ps.length?((likes+cms)/ps.length).toFixed(1):'0';
  const sp=ps.filter(p=>p.spons).length;
  const acty=({creator:'\ud83c\udfac Creator',business:'\ud83c\udfe2 Business'})[set.acty]||'Personal';
  const stat=(n,l)=>`<div class="kst"><b>${n}</b><small>${l}</small></div>`;
  const link=kitURL(uid),wa='https://wa.me/?text='+encodeURIComponent('My Media Kit (Relsh Klik): '+link);
  return sheet(head('Media Kit','kitx')+`<div class="kitw"><div class="kithd">${avatar(u,60)}<div><b>${esc(u.name)}${bdg(uid)}</b><small>@${esc(u.handle)} \u00b7 ${acty}</small></div></div>
   ${u.bio?`<p class="small" style="text-align:left">${esc(u.bio)}</p>`:''}
   <div class="kgrid">${stat(fol,'Connections')}${stat(ps.length,'Posts')}${stat(likes,'Spark')}${stat(cms,'Thoughts')}</div>
   ${topc.length?`<div class="zsec">Topic</div><div class="reasons">${topc.map(c=>`<span class="chip on">${esc(c)}</span>`).join('')}</div>`:''}
   ${langs.length?`<div class="zsec">Video language</div><div class="reasons">${langs.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div>`:''}
   ${best.length?`<div class="zsec">Best posts</div>${best.map(p=>`<div class="zrow"><span class="zu">${p.kind==='photo'||!p.kind?(okImg(p.img)?`<img src="${p.img}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover">`:'<i class="zn">\ud83d\udcf7</i>'):'<i class="zn">\ud83c\udfac</i>'}<b style="font-size:12.5px">${esc((p.cap||'').slice(0,34))}<small>${esc(p.cat)}</small></b></span><span class="zbadge live">${L(p)} Spark</span></div>`).join('')}`:''}
   <div class="zsec">Contact for brands</div>${mine?`<input class="plain" id="kitmkc" placeholder="Write your WhatsApp number or email here" value="${esc(set.mkc||'')}"><p class="small" style="text-align:left">${set.mkc?'\u2705 Your Media Kit is ready. Share it now.':'Fill this first so a brand can contact you.'}</p>`:`<p class="small" style="text-align:left">${set.mkc?esc(set.mkc):'Send your message here.'}</p>`}
   ${mine?`<a class="btn" target="_blank" rel="noopener" style="text-align:center;display:block" href="${wa}">Share on WhatsApp</a><button class="btn ghost" id="kitcopy">Link copy</button>`:`<button class="btn" id="kitmsg" data-kuid="${uid}">Send a message for a brand deal</button>`}
   <p class="small" style="text-align:left">These numbers are from Relsh Klik and counted by the app.</p></div>`);
}
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if(t.closest('#mkbtn')){openKit(S.uid);return}
  if(t.closest('#kitx')){mem.kit=null;render(true);return}
  if(t.closest('#kitcopy')){const l=kitURL(S.uid);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(l).then(()=>toast('Link copied'),()=>toast(l));else toast(l);return}
  if((b=t.closest('#kitmsg'))){const id=b.dataset.kuid;mem.kit=null;render(true);openThread(id);return}
});
app.addEventListener('change',e=>{
  if(e.target.id==='spon'){mem.spon=e.target.checked;if(!mem.spon)mem.sbrand='';const c=$('cap');if(c)mem.capDraft=c.value;if(typeof saveLd==='function')saveLd();render(true)}
});
app.addEventListener('input',e=>{if(e.target.id==='sbrand')mem.sbrand=e.target.value});
{const st=document.createElement('style');st.textContent=`
.spon{display:inline-block;font-size:10px;font-weight:800;padding:1px 7px;border-radius:99px;background:var(--coral);color:#fff;margin-left:6px;vertical-align:middle}
.sponrow input[type=checkbox]{width:22px;height:22px;flex:none}
.kitw{font-size:12px}.kitw .zsec{font-size:10px;letter-spacing:.08em;margin:14px 0 6px}.kitw .small{font-size:11.5px;line-height:1.45}.kitw .chip{font-size:11px;padding:4px 10px}.kitw .zrow{font-size:12px;padding:8px 0}.kitw .btn{font-size:13px;padding:11px 14px;margin-top:8px;text-decoration:none}
.kithd{display:flex;align-items:center;gap:12px;padding:14px;border-radius:18px;background:linear-gradient(135deg,#0f9a90,#2fb7a8 55%,#ff7a6e);color:#fff;margin:6px 0 10px;box-shadow:0 6px 16px rgba(15,154,144,.25)}.kithd b{display:block;font-size:15px;color:#fff}.kithd small{color:rgba(255,255,255,.88);font-size:11px}.kithd .av,.kithd img{border:2px solid #fff}
.kgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.kst{background:#fff;border:1px solid rgba(15,154,144,.18);border-radius:13px;padding:9px 3px;text-align:center}.kst b{display:block;font-size:16px;color:#0f766e}.kst small{display:block;font-size:9.5px;color:var(--muted);font-weight:700;line-height:1.2;margin-top:2px}
`;document.head.appendChild(st)}

/* ---------- RK_LANG: app language (Hindi, English, Assamese, Bengali, Tamil, Marathi ...) ---------- */
const UILANGS=[['en','English'],['hi','हिन्दी'],['as','অসমীয়া'],['bn','বাংলা'],['ta','தமிழ்'],['mr','मराठी'],['te','తెలుగు'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['gu','ગુજરાતી'],['pa','ਪੰਜਾਬੀ'],['or','ଓଡ଼ିଆ'],['ur','اردو']];
/* each line: source text | English | hi | as | bn | ta | mr | te | kn | ml | gu | pa | or | ur */
const UITXT=`
Feed|Feed|फ़ीड|ফীড|ফিড|ஃபீட்|फीड|ఫీడ్|ಫೀಡ್|ഫീഡ്|ફીડ|ਫੀਡ|ଫିଡ୍|فیڈ
Clips|Clips|क्लिप्स|ক্লিপছ|ক্লিপস|கிளிப்கள்|क्लिप्स|క్లిప్స్|ಕ್ಲಿಪ್ಸ್|ക്ലിപ്പുകൾ|ક્લિપ્સ|ਕਲਿੱਪਸ|କ୍ଲିପ୍ସ|کلپس
Stage|Stage|स्टेज|ষ্টেজ|স্টেজ|ஸ்டேஜ்|स्टेज|స్టేజ్|ಸ್ಟೇಜ್|സ്റ്റേജ്|સ્ટેજ|ਸਟੇਜ|ଷ୍ଟେଜ୍|اسٹیج
Search|Search|खोजें|সন্ধান|খুঁজুন|தேடல்|शोध|వెతుకు|ಹುಡುಕಿ|തിരയുക|શોધો|ਖੋਜੋ|ସନ୍ଧାନ|تلاش
Hub|Hub|हब|হাব|হাব|ஹப்|हब|హబ్|ಹಬ್|ഹബ്|હબ|ਹੱਬ|ହବ୍|حب
Create|Create|बनाएँ|সৃষ্টি কৰক|তৈরি করুন|உருவாக்கு|तयार करा|సృష్టించు|ರಚಿಸಿ|സൃഷ്ടിക്കുക|બનાવો|ਬਣਾਓ|ସୃଷ୍ଟି କରନ୍ତୁ|بنائیں
All|All|सब|সকলো|সব|அனைத்தும்|सर्व|అన్నీ|ಎಲ್ಲಾ|എല്ലാം|બધું|ਸਭ|ସବୁ|سب
Sab|All|सब|সকলো|সব|அனைத்தும்|सर्व|అన్నీ|ಎಲ್ಲಾ|എല്ലാം|બધું|ਸਭ|ସବୁ|سب
Connect|Connect|जुड़ें|সংযোগ কৰক|যুক্ত হোন|இணை|जोडा|కనెక్ట్ అవ్వండి|ಸಂಪರ್ಕಿಸಿ|ബന്ധിപ്പിക്കുക|જોડાઓ|ਜੁੜੋ|ଯୋଡ଼ନ୍ତୁ|جڑیں
Connected|Connected|जुड़े हुए|সংযুক্ত|যুক্ত|இணைந்தது|जोडलेले|కనెక్ట్ అయ్యారు|ಸಂಪರ್ಕಗೊಂಡಿದೆ|ബന്ധിപ്പിച്ചു|જોડાયેલા|ਜੁੜੇ ਹੋਏ|ଯୋଡ଼ି ହୋଇଛି|جڑے ہوئے
Posts|Posts|पोस्ट|পোষ্ট|পোস্ট|பதிவுகள்|पोस्ट|పోస్టులు|ಪೋಸ್ಟ್‌ಗಳು|പോസ്റ്റുകൾ|પોસ્ટ|ਪੋਸਟਾਂ|ପୋଷ୍ଟ|پوسٹس
Post|Post|पोस्ट|পোষ্ট|পোস্ট|பதிவு|पोस्ट|పోస్ట్|ಪೋಸ್ಟ್|പോസ്റ്റ്|પોસ્ટ|ਪੋਸਟ|ପୋଷ୍ଟ|پوسٹ
Connections|Connections|कनेक्शन|সংযোগ|কানেকশন|இணைப்புகள்|कनेक्शन्स|కనెక్షన్లు|ಸಂಪರ್ಕಗಳು|കണക്ഷനുകൾ|કનેક્શન|ਕਨੈਕਸ਼ਨ|ସଂଯୋଗ|کنکشنز
Edit Profile|Edit Profile|प्रोफ़ाइल बदलें|প্ৰফাইল সলনি কৰক|প্রোফাইল সম্পাদনা|சுயவிவரத்தைத் திருத்து|प्रोफाइल बदला|ప్రొఫైల్ మార్చు|ಪ್ರೊಫೈಲ್ ಬದಲಿಸಿ|പ്രൊഫൈൽ തിരുത്തുക|પ્રોફાઇલ બદલો|ਪ੍ਰੋਫਾਈਲ ਬਦਲੋ|ପ୍ରୋଫାଇଲ୍ ବଦଳାନ୍ତୁ|پروفائل ایڈٹ کریں
Share Profile|Share Profile|प्रोफ़ाइल शेयर करें|প্ৰফাইল শ্বেয়াৰ কৰক|প্রোফাইল শেয়ার করুন|சுயவிவரத்தைப் பகிர்|प्रोफाइल शेअर करा|ప్రొఫైల్ షేర్ చేయండి|ಪ್ರೊಫೈಲ್ ಹಂಚಿ|പ്രൊഫൈൽ പങ്കിടുക|પ્રોફાઇલ શેર કરો|ਪ੍ਰੋਫਾਈਲ ਸਾਂਝਾ ਕਰੋ|ପ୍ରୋଫାଇଲ୍ ସେୟାର୍ କରନ୍ତୁ|پروفائل شیئر کریں
Profile|Profile|प्रोफ़ाइल|প্ৰফাইল|প্রোফাইল|சுயவிவரம்|प्रोफाइल|ప్రొఫైల్|ಪ್ರೊಫೈಲ್|പ്രൊഫൈൽ|પ્રોફાઇલ|ਪ੍ਰੋਫਾਈਲ|ପ୍ରୋଫାଇଲ୍|پروفائل
Messages|Messages|संदेश|বাৰ্তা|বার্তা|செய்திகள்|संदेश|సందేశాలు|ಸಂದೇಶಗಳು|സന്ദേശങ്ങൾ|સંદેશા|ਸੁਨੇਹੇ|ବାର୍ତ୍ତା|پیغامات
People to Connect|People to Connect|जुड़ने लायक लोग|সংযোগ কৰিবলগীয়া মানুহ|যাদের সাথে যুক্ত হবেন|இணையக்கூடியவர்கள்|जोडण्यासारखे लोक|కనెక్ట్ అవ్వదగిన వ్యక్తులు|ಸಂಪರ್ಕಿಸಬಹುದಾದ ಜನರು|ബന്ധപ്പെടാവുന്നവർ|જોડાવા જેવા લોકો|ਜੁੜਨ ਵਾਲੇ ਲੋਕ|ଯୋଡ଼ିବା ପାଇଁ ଲୋକ|جڑنے کے لیے لوگ
Notifications|Notifications|सूचनाएँ|জাননী|বিজ্ঞপ্তি|அறிவிப்புகள்|सूचना|నోటిఫికేషన్లు|ಅಧಿಸೂಚನೆಗಳು|അറിയിപ്പുകൾ|સૂચનાઓ|ਸੂਚਨਾਵਾਂ|ବିଜ୍ଞପ୍ତି|اطلاعات
Photo|Photo|फ़ोटो|ফটো|ছবি|புகைப்படம்|फोटो|ఫోటో|ಫೋಟೋ|ഫോട്ടോ|ફોટો|ਫੋਟੋ|ଫଟୋ|تصویر
Clip|Clip|क्लिप|ক্লিপ|ক্লিপ|கிளிப்|क्लिप|క్లిప్|ಕ್ಲಿಪ್|ക്ലിപ്പ്|ક્લિપ|ਕਲਿੱਪ|କ୍ଲିପ୍|کلپ
Long|Long|लंबी|দীঘল|লম্বা|நீண்ட|मोठी|పొడవైన|ಉದ್ದ|നീണ്ട|લાંબી|ਲੰਮੀ|ଲମ୍ବା|لمبی
Category|Category|श्रेणी|শ্ৰেণী|বিভাগ|வகை|श्रेणी|వర్గం|ವರ್ಗ|വിഭാഗം|શ્રેણી|ਸ਼੍ਰੇਣੀ|ବିଭାଗ|زمرہ
Share|Share|शेयर करें|শ্বেয়াৰ কৰক|শেয়ার করুন|பகிர்|शेअर करा|షేర్ చేయండి|ಹಂಚಿ|പങ്കിടുക|શેર કરો|ਸਾਂਝਾ ਕਰੋ|ସେୟାର୍ କରନ୍ତୁ|شیئر کریں
Description|Description|विवरण|বিৱৰণ|বিবরণ|விளக்கம்|वर्णन|వివరణ|ವಿವರಣೆ|വിവരണം|વર્ણન|ਵੇਰਵਾ|ବିବରଣୀ|تفصیل
Settings|Settings|सेटिंग्स|ছেটিংছ|সেটিংস|அமைப்புகள்|सेटिंग्ज|సెట్టింగ్స్|ಸೆಟ್ಟಿಂಗ್‌ಗಳು|ക്രമീകരണങ്ങൾ|સેટિંગ્સ|ਸੈਟਿੰਗਾਂ|ସେଟିଂସ|سیٹنگز
Language and Translation|Language and Translation|भाषा और अनुवाद|ভাষা আৰু অনুবাদ|ভাষা ও অনুবাদ|மொழி மற்றும் மொழிபெயர்ப்பு|भाषा आणि भाषांतर|భాష మరియు అనువాదం|ಭಾಷೆ ಮತ್ತು ಅನುವಾದ|ഭാഷയും വിവർത്തനവും|ભાષા અને અનુવાદ|ਭਾਸ਼ਾ ਅਤੇ ਅਨੁਵਾਦ|ଭାଷା ଓ ଅନୁବାଦ|زبان اور ترجمہ
App language|App language|ऐप की भाषा|এপৰ ভাষা|অ্যাপের ভাষা|ஆப் மொழி|अ‍ॅपची भाषा|యాప్ భాష|ಆ್ಯಪ್ ಭಾಷೆ|ആപ്പ് ഭാഷ|એપની ભાષા|ਐਪ ਦੀ ਭਾਸ਼ਾ|ଆପ୍ ଭାଷା|ایپ کی زبان
Continue with Google|Continue with Google|Google से जारी रखें|Google ৰে অব্যাহত ৰাখক|Google দিয়ে চালিয়ে যান|Google மூலம் தொடரவும்|Google ने सुरू ठेवा|Google తో కొనసాగించండి|Google ನೊಂದಿಗೆ ಮುಂದುವರಿಸಿ|Google ഉപയോഗിച്ച് തുടരുക|Google સાથે ચાલુ રાખો|Google ਨਾਲ ਜਾਰੀ ਰੱਖੋ|Google ସହିତ ଜାରି ରଖନ୍ତୁ|Google کے ساتھ جاری رکھیں
Media Kit|Media Kit|मीडिया किट|মিডিয়া কিট|মিডিয়া কিট|மீடியா கிட்|मीडिया किट|మీడియా కిట్|ಮೀಡಿಯಾ ಕಿಟ್|മീഡിയ കിറ്റ്|મીડિયા કિટ|ਮੀਡੀਆ ਕਿੱਟ|ମିଡିଆ କିଟ୍|میڈیا کٹ
Party Room|Party Room|पार्टी रूम|পাৰ্টী ৰুম|পার্টি রুম|பார்ட்டி அறை|पार्टी रूम|పార్టీ రూమ్|ಪಾರ್ಟಿ ರೂಮ್|പാർട്ടി റൂം|પાર્ટી રૂમ|ਪਾਰਟੀ ਰੂਮ|ପାର୍ଟି ରୁମ୍|پارٹی روم
Invite and Earn|Invite and Earn|इनवाइट करो, कमाओ|নিমন্ত্ৰণ কৰক, উপাৰ্জন কৰক|আমন্ত্রণ করুন, উপার্জন করুন|அழை, சம்பாதி|आमंत्रित करा, कमवा|ఆహ్వానించి సంపాదించండి|ಆಹ್ವಾನಿಸಿ, ಗಳಿಸಿ|ക്ഷണിക്കൂ, നേടൂ|આમંત્રણ આપો, કમાઓ|ਸੱਦਾ ਦਿਓ, ਕਮਾਓ|ଆମନ୍ତ୍ରଣ କରନ୍ତୁ, ଉପାର୍ଜନ କରନ୍ତୁ|دعوت دیں، کمائیں
Create your first post|Create your first post|अपनी पहली पोस्ट बनाएँ|আপোনাৰ প্ৰথম পোষ্ট সৃষ্টি কৰক|আপনার প্রথম পোস্ট তৈরি করুন|உங்கள் முதல் பதிவை உருவாக்குங்கள்|तुमची पहिली पोस्ट तयार करा|మీ మొదటి పోస్ట్ సృష్టించండి|ನಿಮ್ಮ ಮೊದಲ ಪೋಸ್ಟ್ ರಚಿಸಿ|നിങ്ങളുടെ ആദ്യ പോസ്റ്റ് സൃഷ്ടിക്കുക|તમારી પહેલી પોસ્ટ બનાવો|ਆਪਣੀ ਪਹਿਲੀ ਪੋਸਟ ਬਣਾਓ|ଆପଣଙ୍କ ପ୍ରଥମ ପୋଷ୍ଟ ସୃଷ୍ଟି କରନ୍ତୁ|اپنی پہلی پوسٹ بنائیں
Share your first moment on Relsh Klik.|Share your first moment on Relsh Klik.|Relsh Klik पर अपना पहला पल शेयर करें।|Relsh Klik ত আপোনাৰ প্ৰথম মুহূৰ্ত শ্বেয়াৰ কৰক।|Relsh Klik-এ আপনার প্রথম মুহূর্ত শেয়ার করুন।|Relsh Klik-இல் உங்கள் முதல் தருணத்தைப் பகிருங்கள்.|Relsh Klik वर तुमचा पहिला क्षण शेअर करा.|Relsh Klik లో మీ మొదటి క్షణాన్ని షేర్ చేయండి.|Relsh Klik ನಲ್ಲಿ ನಿಮ್ಮ ಮೊದಲ ಕ್ಷಣ ಹಂಚಿಕೊಳ್ಳಿ.|Relsh Klik ൽ നിങ്ങളുടെ ആദ്യ നിമിഷം പങ്കിടുക.|Relsh Klik પર તમારી પહેલી પળ શેર કરો.|Relsh Klik ਤੇ ਆਪਣਾ ਪਹਿਲਾ ਪਲ ਸਾਂਝਾ ਕਰੋ।|Relsh Klik ରେ ଆପଣଙ୍କ ପ୍ରଥମ ମୁହୂର୍ତ୍ତ ସେୟାର୍ କରନ୍ତୁ।|Relsh Klik پر اپنا پہلا لمحہ شیئر کریں۔
Stage is empty for now|Stage is empty for now|स्टेज अभी खाली है|ষ্টেজ এতিয়া খালী|স্টেজ এখন খালি|ஸ்டேஜ் இப்போது காலியாக உள்ளது|स्टेज सध्या रिकामा आहे|స్టేజ్ ప్రస్తుతం ఖాళీగా ఉంది|ಸ್ಟೇಜ್ ಈಗ ಖಾಲಿಯಾಗಿದೆ|സ്റ്റേജ് ഇപ്പോൾ ശൂന്യമാണ്|સ્ટેજ હમણાં ખાલી છે|ਸਟੇਜ ਹੁਣ ਖਾਲੀ ਹੈ|ଷ୍ଟେଜ୍ ଏବେ ଖାଲି ଅଛି|اسٹیج ابھی خالی ہے
Upload video|Upload video|वीडियो डालें|ভিডিঅ' আপলোড কৰক|ভিডিও আপলোড করুন|வீடியோவை பதிவேற்று|व्हिडिओ टाका|వీడియో అప్‌లోడ్ చేయండి|ವೀಡಿಯೊ ಹಾಕಿ|വീഡിയോ ചേർക്കുക|વિડિયો મૂકો|ਵੀਡੀਓ ਪਾਓ|ଭିଡିଓ ଅପଲୋଡ୍ କରନ୍ତୁ|ویڈیو ڈالیں
Long videos, up to 10 minutes|Long videos, up to 10 minutes|लंबे वीडियो, 10 मिनट तक|দীঘল ভিডিঅ', ১০ মিনিটলৈ|লম্বা ভিডিও, ১০ মিনিট পর্যন্ত|நீண்ட வீடியோக்கள், 10 நிமிடம் வரை|मोठे व्हिडिओ, १० मिनिटांपर्यंत|పొడవైన వీడియోలు, 10 నిమిషాల వరకు|ಉದ್ದದ ವೀಡಿಯೊಗಳು, 10 ನಿಮಿಷದವರೆಗೆ|നീണ്ട വീഡിയോകൾ, 10 മിനിറ്റ് വരെ|લાંબા વિડિયો, 10 મિનિટ સુધી|ਲੰਮੇ ਵੀਡੀਓ, 10 ਮਿੰਟ ਤੱਕ|ଲମ୍ବା ଭିଡିଓ, ୧୦ ମିନିଟ୍ ପର୍ଯ୍ୟନ୍ତ|لمبی ویڈیوز، 10 منٹ تک
Search videos|Search videos|वीडियो खोजें|ভিডিঅ' বিচাৰক|ভিডিও খুঁজুন|வீடியோக்களைத் தேடுங்கள்|व्हिडिओ शोधा|వీడియోలు వెతకండి|ವೀಡಿಯೊಗಳನ್ನು ಹುಡುಕಿ|വീഡിയോകൾ തിരയുക|વિડિયો શોધો|ਵੀਡੀਓ ਖੋਜੋ|ଭିଡିଓ ଖୋଜନ୍ତୁ|ویڈیوز تلاش کریں
No notifications yet.|No notifications yet.|अभी कोई सूचना नहीं है।|এতিয়ালৈকে কোনো জাননী নাই।|এখনও কোনো বিজ্ঞপ্তি নেই।|இன்னும் அறிவிப்புகள் இல்லை.|अजून सूचना नाही.|ఇంకా నోటిఫికేషన్లు లేవు.|ಇನ್ನೂ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ.|ഇതുവരെ അറിയിപ്പുകളില്ല.|હજી કોઈ સૂચના નથી.|ਹਾਲੇ ਕੋਈ ਸੂਚਨਾ ਨਹੀਂ।|ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବିଜ୍ଞପ୍ତି ନାହିଁ।|ابھی کوئی اطلاع نہیں۔
Best posts|Best posts|सबसे अच्छी पोस्ट|আটাইতকৈ ভাল পোষ্ট|সেরা পোস্ট|சிறந்த பதிவுகள்|सर्वोत्तम पोस्ट|ఉత్తమ పోస్టులు|ಅತ್ಯುತ್ತಮ ಪೋಸ್ಟ್‌ಗಳು|മികച്ച പോസ്റ്റുകൾ|શ્રેષ્ઠ પોસ્ટ|ਵਧੀਆ ਪੋਸਟਾਂ|ସର୍ବୋତ୍ତମ ପୋଷ୍ଟ|بہترین پوسٹس
Topic|Topic|विषय|বিষয়|বিষয়|தலைப்பு|विषय|అంశం|ವಿಷಯ|വിഷയം|વિષય|ਵਿਸ਼ਾ|ବିଷୟ|موضوع
Spark|Spark|स्पार्क|স্পাৰ্ক|স্পার্ক|ஸ்பார்க்|स्पार्क|స్పార్క్|ಸ್ಪಾರ್ಕ್|സ്പാർക്ക്|સ્પાર્ક|ਸਪਾਰਕ|ସ୍ପାର୍କ|اسپارک
Thoughts|Thoughts|विचार|মন্তব্য|মতামত|கருத்துகள்|विचार|ఆలోచనలు|ಅಭಿಪ್ರಾಯಗಳು|അഭിപ്രായങ്ങൾ|વિચારો|ਵਿਚਾਰ|ମତାମତ|خیالات
Music|Music|संगीत|সংগীত|সংগীত|இசை|संगीत|సంగీతం|ಸಂಗೀತ|സംഗീതം|સંગીત|ਸੰਗੀਤ|ସଙ୍ଗୀତ|موسیقی
Food|Food|खाना|খাদ্য|খাবার|உணவு|खाद्य|ఆహారం|ಆಹಾರ|ഭക്ഷണം|ખોરાક|ਖਾਣਾ|ଖାଦ୍ୟ|کھانا
Travel|Travel|यात्रा|ভ্ৰমণ|ভ্রমণ|பயணம்|प्रवास|ప్రయాణం|ಪ್ರಯಾಣ|യാത്ര|પ્રવાસ|ਯਾਤਰਾ|ଭ୍ରମଣ|سفر
Comedy|Comedy|कॉमेडी|কমেডী|কমেডি|நகைச்சுவை|विनोद|కామెడీ|ಹಾಸ್ಯ|കോമഡി|કોમેડી|ਕਾਮੇਡੀ|କମେଡି|کامیڈی
Fashion|Fashion|फ़ैशन|ফেশ্বন|ফ্যাশন|ஃபேஷன்|फॅशन|ఫ్యాషన్|ಫ್ಯಾಷನ್|ഫാഷൻ|ફેશન|ਫੈਸ਼ਨ|ଫ୍ୟାସନ୍|فیشن
Gaming|Gaming|गेमिंग|গেমিং|গেমিং|கேமிங்|गेमिंग|గేమింగ్|ಗೇಮಿಂಗ್|ഗെയിമിംഗ്|ગેમિંગ|ਗੇਮਿੰਗ|ଗେମିଂ|گیمنگ
Study|Study|पढ़ाई|অধ্যয়ন|পড়াশোনা|படிப்பு|अभ्यास|చదువు|ಅಧ್ಯಯನ|പഠനം|અભ્યાસ|ਪੜ੍ਹਾਈ|ପଢ଼ାପଢ଼ି|پڑھائی
Pets|Pets|पालतू जानवर|ঘৰুৱা জীৱ-জন্তু|পোষা প্রাণী|செல்லப்பிராணிகள்|पाळीव प्राणी|పెంపుడు జంతువులు|ಸಾಕುಪ್ರಾಣಿಗಳು|വളർത്തുമൃഗങ്ങൾ|પાળતુ પ્રાણી|ਪਾਲਤੂ ਜਾਨਵਰ|ପୋଷା ପ୍ରାଣୀ|پالتو جانور
Fitness|Fitness|फ़िटनेस|ফিটনেছ|ফিটনেস|உடற்பயிற்சி|फिटनेस|ఫిట్‌నెస్|ಫಿಟ್ನೆಸ್|ഫിറ്റ്നസ്|ફિટનેસ|ਫਿਟਨੈਸ|ଫିଟନେସ୍|فٹنس
`.trim().split('\n').map(l=>l.split('|'));
const UIMAP={};UITXT.forEach(r=>UIMAP[r[0]]=r);
let UI='en';try{UI=localStorage.getItem('rk.ui')||'en'}catch(_){}
const uiIdx=()=>{const i=UILANGS.findIndex(x=>x[0]===UI);return i<0?1:i+1}; /* en -> column 1 */
function uiTr(s){
  const m=/^([^\p{L}\p{N}]*)([\s\S]*?)(\s*)$/u.exec(s);if(!m||!m[2])return null;
  const r=UIMAP[m[2]];if(!r)return null;const v=r[uiIdx()];if(!v||v===m[2])return null;return m[1]+v+m[3];
}
let uiBusy=false,uiQ=0;
function uiApply(root){
  uiBusy=true;
  try{
    const w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return(!p||/^(SCRIPT|STYLE|OPTION|TEXTAREA)$/.test(p.tagName))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
    const ns=[];let n;while(n=w.nextNode())ns.push(n);
    ns.forEach(n=>{const o=n.__o!==undefined&&n.nodeValue===n.__t?n.__o:n.nodeValue;const t=uiTr(o);if(t!==null){n.__o=o;n.__t=t;if(n.nodeValue!==t)n.nodeValue=t}else if(n.__o!==undefined&&n.nodeValue===n.__t){n.nodeValue=n.__o}});
    (root||document.body).querySelectorAll('[placeholder],[aria-label]').forEach(e=>{const st=e.__oa||(e.__oa={});['placeholder','aria-label'].forEach(a=>{const v=e.getAttribute(a);if(v==null)return;const x=st[a];const o=x&&v===x.t?x.o:v;const t=uiTr(o);if(t!==null){st[a]={o:o,t:t};if(v!==t)e.setAttribute(a,t)}else if(x&&v===x.t){e.setAttribute(a,x.o)}})});
  }finally{uiBusy=false}
}
function uiSet(c){UI=c;try{localStorage.setItem('rk.ui',c)}catch(_){}document.documentElement.lang=c;uiApply();if(S.uid)try{zsave({ui:c})}catch(_){}}
new MutationObserver(()=>{if(uiBusy||uiQ)return;uiQ=requestAnimationFrame(()=>{uiQ=0;uiApply()})}).observe(document.body,{childList:true,subtree:true,characterData:true});
document.documentElement.lang=UI;
const uiPicker=()=>`<div class="small" style="text-align:left;margin:6px 0 2px">App language</div><select class="plain" id="uilang">${UILANGS.map(l=>`<option value="${l[0]}" ${UI===l[0]?'selected':''}>${l[1]}</option>`).join('')}</select>`;
app.addEventListener('change',e=>{if(e.target.id==='uilang'){uiSet(e.target.value);if(typeof render==='function')render(true)}});
if(UI!=='en')setTimeout(()=>uiApply(),0);

/* ---------- RK_DEAL: Brand Deals (brand pays app first, app keeps 20%, creator gets 80%) ---------- */
const DEAL_FEE=0.2,DEAL_MINPAY=500,ADMIN_MAILS=['rantud124@gmail.com'];
const DL={deals:[],apps:[],cfg:{},loaded:false,busy:false};
const inr=n=>'\u20b9'+Math.round(n||0).toLocaleString('en-IN');
const dsplit=p=>{const f=Math.round(p*DEL_F());return{fee:f,net:p-f}};
function DEL_F(){return DEAL_FEE}
const isAdmin=()=>{try{const e=((auth.currentUser||{}).email||'').toLowerCase();return ADMIN_MAILS.includes(e)||!!(S.me&&S.me.admin)}catch(_){return false}};
const dday=ms=>ms?new Date(ms).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'-';
const DSTAT={pay_wait:'Payment pending',pay_sent:'Payment being checked',live:'Live',closed:'Closed',done:'Completed'};
const DCATS=['Any','Music','Food','Travel','Comedy','Fashion','Gaming','Study','Pets','Fitness'];
async function dealLoad(){
  DL.busy=true;if(mem.deal)render(true);
  try{
    const [a,b,c]=await Promise.all([getDocs(query(collection(db,'deals'),limit(200))),getDocs(query(collection(db,'dealapps'),limit(500))),getDoc(doc(db,'config','pay'))]);
    DL.deals=[];a.forEach(d=>DL.deals.push({...d.data(),id:d.id}));DL.apps=[];b.forEach(d=>DL.apps.push({...d.data(),id:d.id}));
    DL.cfg=c.exists()?c.data():{};DL.ads=DL.deals.filter(d=>d.kind==='ad');DL.deals=DL.deals.filter(d=>d.kind!=='ad');DL.ads.forEach(a=>{if(a.status==='live'&&AD&&AD.views[a.id]==null)adCount(a.id)});DL.deals.sort((x,y)=>(y.createdAt||0)-(x.createdAt||0));DL.loaded=true;
  }catch(e){DL.err=String((e&&e.code)||(e&&e.message)||e).slice(0,60);toast('Could not load: '+DL.err)}
  DL.busy=false;if(mem.deal)render(true);
}
const dApps=id=>DL.apps.filter(a=>a.dealId===id);
const dTaken=d=>dApps(d.id).filter(a=>a.status==='approved'||a.status==='done').length;
const dOpenNow=d=>d.status==='live'&&(!d.closes||d.closes>Date.now())&&dTaken(d)<(d.slots||1);
function dealCard(d,tag){
  const s=dsplit(d.pay||0);
  return `<button class="zrow dcard" data-da="open|${d.id}"><span style="flex:1;min-width:0"><b>${esc(d.title)}</b><small>${esc(d.brand)} \u00b7 ${esc(d.cat||'Any')} \u00b7 ${esc(dContent(d))}</small><small>Last date: ${dday(d.closes)} \u00b7 ${d.slots||1} creator</small></span><span class="dearn"><b>${inr(s.net)}</b><small>${tag||'you will get'}</small></span></button>`;
}
const dContent=d=>[d.reel?d.reel+' reel':'',d.post?d.post+' post':'',d.story?d.story+' story':''].filter(Boolean).join(' \u00b7 ')||'content';
function dealForm(){
  const f=mem.dd||(mem.dd={slots:1,cat:'Any',minConn:0,reel:1,post:0,story:0});
  const inp=(k,l,t,ph)=>`<div class="small">${l}</div><input class="plain" data-df="${k}" type="${t||'text'}" placeholder="${ph||''}" value="${esc(f[k]==null?'':f[k])}">`;
  const num=(k,l)=>`<div style="flex:1"><div class="small">${l}</div><input class="plain" data-df="${k}" type="number" min="0" max="9" value="${esc(f[k]==null?0:f[k])}"></div>`;
  return `<div class="zsec">New project</div>${inp('brand','Brand name','text','example: Meera Sweets')}${inp('title','Project title','text','example: Festive gift set collab')}
   <div class="small">Details (what to do)</div><textarea class="plain" data-df="desc" rows="3" placeholder="What should the creator show and say...">${esc(f.desc||'')}</textarea>
   <div class="small">How much content is needed</div><div style="display:flex;gap:8px">${num('reel','Reel')}${num('post','Post')}${num('story','Story')}</div>
   ${inp('postFrom','Posting starts','date')}${inp('postTo','Last date to post','date')}
   ${inp('pay','\u20b9 per creator (minimum '+DEAL_MINPAY+')','number','example: 2500')}${inp('slots','Number of creators needed (1 to 5)','number','1')}
   <div id="dprev" class="dprev">${dprev(f)}</div>
   ${inp('free','Free product (if giving one)','text','example: 1 gift set. Otherwise leave empty')}
   <div class="small">Creator category</div><select class="plain" data-df="cat">${DCATS.map(c=>`<option ${f.cat===c?'selected':''}>${c}</option>`).join('')}</select>
   ${inp('minConn','Minimum Connections (0 = anyone)','number','0')}${inp('closes','Last date to apply','date')}
   <button class="btn" data-da="create" style="margin-top:12px">Create project</button><button class="btn ghost" data-da="tab|p">Back</button>`;
}
function dprev(f){const p=Number(f.pay)||0,n=Math.min(5,Math.max(1,Number(f.slots)||1)),s=dsplit(p);return p>=DEAL_MINPAY?`<b>You pay first: ${inr(p*n)}</b><small>Creator gets: ${inr(s.net*n)} (80%) \u00b7 Relsh Klik fees: ${inr(s.fee*n)} (20%)</small>`:`<small>Enter the amount to see the breakdown.</small>`}
function dealDetail(d){
  const mine=d.brandId===S.uid,s=dsplit(d.pay||0),ap=DL.apps.find(a=>a.dealId===d.id&&a.uid===S.uid);
  const conn=S.followersN||0,okc=conn>=(d.minConn||0),cm=d.cat==='Any'||((S.me&&S.me.cats)||[]).includes(d.cat);
  let act='';
  if(ap)act=`<div class="dst">Your status: <b>${ap.status==='applied'?'Brand is reviewing':ap.status==='approved'?'Approve \u2705':ap.status==='done'?(ap.paid?'Money received \u2705':'Work done, money coming'):'Not this time'}</b></div>${ap.status==='approved'?`<button class="btn ghost" data-da="chat|${d.brandId}">Chat with the brand</button>`:''}`;
  else if(mine)act=`<button class="btn" data-da="pm|${d.id}">Open my project</button>`;
  else if(!dOpenNow(d))act=`<div class="dst">This project is not open for applications yet.</div>`;
  else if(!okc)act=`<div class="dst">This project needs ${d.minConn} Connections. You have ${conn} .</div>`;
  else act=`<div class="small">Which UPI should get the money?</div><input class="plain" data-df="myupi" placeholder="example: name@oksbi" value="${esc((mem.dd&&mem.dd.myupi)||'')}"><button class="btn" data-da="apply|${d.id}">I am interested</button><div class="small">Tapping this shows your Media Kit to the brand.</div>`;
  return `<button class="btn ghost" data-da="tab|f" style="margin:0 0 8px">\u2039 Back</button><div class="dh"><b>${esc(d.title)}</b><small>${esc(d.brand)}</small></div>
  <div class="dearnbox"><span>You will earn</span><b>${inr(s.net)}</b><small>${inr(d.pay)} minus 20% Relsh Klik fee</small></div>
  ${cm?'<span class="chip on">Matches your category</span>':''}
  <div class="zsec">Detail</div><p class="small" style="text-align:left;white-space:pre-wrap">${esc(d.desc||'')}</p>
  <div class="zsec">What is needed</div><p class="small" style="text-align:left">${esc(dContent(d))}</p>
  <div class="zsec">When to post</div><p class="small" style="text-align:left">${dday(d.postFrom)} to ${dday(d.postTo)}</p>
  ${d.free?`<div class="zsec">Free product</div><p class="small" style="text-align:left">${esc(d.free)}</p>`:''}
  <div class="zsec">Who can apply</div><p class="small" style="text-align:left">Category: ${esc(d.cat||'Any')} \u00b7 Connections: ${d.minConn||0}+ \u00b7 Last date: ${dday(d.closes)}</p>
  ${act}${mine?'':`<button class="btn ghost" data-da="report|${d.id}" style="font-size:12px">Report this project</button>`}`;
}
function dealMine(){
  const my=DL.deals.filter(d=>d.brandId===S.uid);
  return `<button class="btn" data-da="new">+ Create new project</button>`+(my.length?my.map(d=>`<button class="zrow dcard" data-da="pm|${d.id}"><span style="flex:1;min-width:0"><b>${esc(d.title)}</b><small>${esc(d.brand)} \u00b7 ${inr((d.pay||0)*(d.slots||1))}</small></span><span class="dbadge ${d.status}">${DSTAT[d.status]||d.status}</span></button>`).join(''):'<p class="small">You have no projects yet.</p>');
}
function dealPM(d){
  const tot=(d.pay||0)*(d.slots||1),s=dsplit(d.pay||0),upi=DL.cfg.upi;
  let h=`<button class="btn ghost" data-da="tab|p" style="margin:0 0 8px">\u2039 Back</button><div class="dh"><b>${esc(d.title)}</b><small>${esc(d.brand)} \u00b7 <span class="dbadge ${d.status}">${DSTAT[d.status]||d.status}</span></small></div>`;
  if(d.status==='pay_wait'){
    h+=`<div class="dearnbox"><span>Make this payment first</span><b>${inr(tot)}</b><small>${upi?'UPI ID: <u>'+esc(upi)+'</u>'+(DL.cfg.name?' ('+esc(DL.cfg.name)+')':''):'The owner has not added a UPI ID yet. Check again later.'}</small></div>
    ${d.payNote?`<p class="small" style="color:#c2410c;text-align:left">${esc(d.payNote)}</p>`:''}
    <ol class="small" style="text-align:left;padding-left:18px;margin:6px 0"><li>Send ${inr(tot)} to the UPI ID above.</li><li>Write the UTR / reference number of the payment below.</li><li>Tap “I have paid”. The project goes live after it is checked.</li></ol>
    ${upi?`<button class="btn ghost" data-da="copyupi">Copy UPI ID</button>`:''}
    <input class="plain" data-df="utr" placeholder="UTR / reference number" value="${esc((mem.dd&&mem.dd.utr)||'')}"><button class="btn" data-da="paid|${d.id}">I have paid</button>`;
  }else if(d.status==='pay_sent'){
    h+=`<p class="small" style="text-align:left">Your payment (${inr(tot)}, UTR: ${esc(d.payRef||'')}) is being checked. The project goes live after that.</p>`;
  }else{
    h+=`<div class="dearnbox"><span>Per creator</span><b>${inr(s.net)}</b><small>Total ${inr(d.pay)} \u00b7 fees ${inr(s.fee)}</small></div><div class="zsec">Applicants</div>`;
    const as=dApps(d.id);
    h+=as.length?as.map(a=>{const u=user(a.uid);return `<div class="dap"><div style="display:flex;gap:10px;align-items:center">${avatar(u,38)}<div style="flex:1;min-width:0"><b style="font-size:13px">${esc(u.name)}</b><small style="display:block;color:var(--muted)">@${esc(u.handle)} \u00b7 ${a.status==='applied'?'new':a.status==='approved'?'approve':a.status==='done'?(a.paid?'completed, paid':'completed'):'reject'}</small></div></div>
      <div class="drow"><button class="chip" data-da="kit|${a.uid}">Media Kit</button><button class="chip" data-da="chat|${a.uid}">Chat</button>${a.status==='applied'?`<button class="chip on" data-da="appr|${a.id}">Approve</button><button class="chip" data-da="rej|${a.id}">Reject</button>`:''}${a.status==='approved'?`<button class="chip on" data-da="fin|${a.id}">Work completed</button>`:''}</div></div>`}).join(''):'<p class="small">No one has applied yet.</p>';
    if(d.status==='live')h+=`<button class="btn ghost" data-da="close|${d.id}">Close project</button>`;
  }
  return h;
}
function dealMyApps(){
  const my=DL.apps.filter(a=>a.uid===S.uid);
  return my.length?my.map(a=>{const d=DL.deals.find(x=>x.id===a.dealId);if(!d)return'';const s=dsplit(d.pay||0);return `<button class="zrow dcard" data-da="open|${d.id}"><span style="flex:1;min-width:0"><b>${esc(d.title)}</b><small>${esc(d.brand)}</small></span><span class="dearn"><b>${inr(s.net)}</b><small>${a.status==='applied'?'under review':a.status==='approved'?'approve \u2705':a.status==='done'?(a.paid?'received \u2705':'coming'):'no'}</small></span></button>`}).join(''):'<p class="small">You have not applied to any project yet.</p>';
}
function dealAdmin(){
  const waiting=DL.deals.filter(d=>d.status==='pay_sent');
  const topay=DL.apps.filter(a=>a.status==='done'&&!a.paid);
  const paid=DL.apps.filter(a=>a.paid);
  const earn=paid.reduce((t,a)=>{const d=DL.deals.find(x=>x.id===a.dealId);return t+(d?dsplit(d.pay||0).fee:0)},0);
  return `<div class="dearnbox"><span>Your earnings (20% fee)</span><b>${inr(earn)}</b><small>${paid.length} paid to creators</small></div>
  <div class="zsec">My UPI ID (brands send money here)</div><input class="plain" data-df="aupi" placeholder="name@oksbi" value="${esc(DL.cfg.upi||'')}"><input class="plain" data-df="aname" placeholder="Name shown on UPI" value="${esc(DL.cfg.name||'')}"><button class="btn" data-da="saveupi">Save</button>
  <div class="zsec">Check brand payments (${waiting.length})</div>${waiting.length?waiting.map(d=>`<div class="dap"><b style="font-size:13px">${esc(d.brand)} \u00b7 ${inr((d.pay||0)*(d.slots||1))}</b><small style="display:block;color:var(--muted)">${esc(d.title)} \u00b7 UTR: ${esc(d.payRef||'')}</small><div class="drow"><button class="chip on" data-da="pok|${d.id}">Payment received</button><button class="chip" data-da="pno|${d.id}">Not received</button></div></div>`).join(''):'<p class="small">None.</p>'}
  <div class="zsec">Send 80% to creators (${topay.length})</div>${topay.length?topay.map(a=>{const d=DL.deals.find(x=>x.id===a.dealId)||{},u=user(a.uid);return `<div class="dap"><b style="font-size:13px">${esc(u.name)} \u2190 ${inr(dsplit(d.pay||0).net)}</b><small style="display:block;color:var(--muted)">${esc(d.title||'')} \u00b7 UPI: <u>${esc(a.upi||'-')}</u></small><div class="drow"><button class="chip" data-da="cp|${a.upi||''}">UPI copy</button><button class="chip on" data-da="cpaid|${a.id}">Sent</button></div></div>`}).join(''):'<p class="small">None.</p>'}
  <div class="zsec">Live projects</div>${DL.deals.filter(d=>d.status==='live').map(d=>`<div class="dap"><b style="font-size:13px">${esc(d.title)}</b><small style="display:block;color:var(--muted)">${esc(d.brand)}</small><div class="drow"><button class="chip" data-da="close|${d.id}">Close</button></div></div>`).join('')||'<p class="small">None.</p>'}`;
}
function dealSheet(){
  const t=mem.dt||'f';let body='';
  if(!DL.loaded)body=`<p class="small">${DL.busy?'Loading...':'Could not load.'+(DL.err?' ('+esc(DL.err)+')':'')}</p><button class="btn ghost" data-da="reload">Try again</button>`;
  else if(mem.dnew)body=dealForm();
  else if(mem.dpm){const d=DL.deals.find(x=>x.id===mem.dpm);body=d?dealPM(d):''}
  else if(mem.dopen){const d=DL.deals.find(x=>x.id===mem.dopen);body=d?dealDetail(d):''}
  else if(t==='f'){const l=DL.deals.filter(d=>dOpenNow(d)&&d.brandId!==S.uid);body=`<button class="zrow dcard" data-ad="open"><span style="flex:1"><b>📺 Stage Ads</b><small>Ad before a Stage video: ads for brands, earnings for creators</small></span></button><p class="small" style="text-align:left">See brand projects. Do the work and earn 80%.</p>`+(l.length?l.map(d=>dealCard(d)).join(''):'<div class="emptyp"><h3>No projects yet</h3><p>New projects will appear here.</p></div>')}
  else if(t==='s')body=adTab();else if(t==='a')body=dealMyApps();else if(t==='p')body=dealMine();else if(t==='x'&&isAdmin())body=dealAdmin()+adAdmin();
  const tab=(k,l)=>`<button data-da="tab|${k}" class="${t===k&&!mem.dnew&&!mem.dpm&&!mem.dopen?'on':''}">${l}</button>`;
  return sheet(head('Brand Deals','dlx')+`<div class="dlw"><div class="dtabs">${tab('f','Find')}${tab('a','My applications')}${tab('p','My projects')}${isAdmin()?tab('x','Owner'):''}</div>${body}<p class="small" style="text-align:left;font-size:10.5px;margin-top:14px">The brand pays Relsh Klik first. When the work is done the creator gets 80%, and 20% is the Relsh Klik fee.</p><p class="small" style="text-align:left;font-size:10.5px">Login: ${esc(((auth.currentUser||{}).email)||'?')}</p></div>`);
}
async function dsave(id,patch){await setDoc(doc(db,'deals',id),patch,{merge:true});await dealLoad()}
app.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.df;if(!k)return;(mem.dd||(mem.dd={}))[k]=e.target.value;if(k==='pay'||k==='slots'){const p=$('dprev');if(p)p.innerHTML=dprev(mem.dd)}});
app.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.df;if(k)(mem.dd||(mem.dd={}))[k]=e.target.value});
app.addEventListener('click',async e=>{
  const b=e.target.closest('[data-da],#dlbtn,#dlx');if(!b)return;
  if(b.id==='dlbtn'){mem.deal=true;mem.dt='f';mem.dnew=mem.dpm=mem.dopen=null;render(true);dealLoad();return}
  if(b.id==='dlx'){mem.deal=false;mem.dnew=mem.dpm=mem.dopen=null;render(true);return}
  const [a,x,y]=(b.dataset.da||'').split('|'),f=mem.dd||{};
  try{
  if(a==='tab'){mem.dt=x;mem.dnew=mem.dpm=mem.dopen=null;render(true);if(x==='x'||x==='f'||x==='a'||x==='p')dealLoad()}
  else if(a==='reload')dealLoad();
  else if(a==='open'){mem.dopen=x;render(true)}
  else if(a==='pm'){mem.dpm=x;mem.dopen=null;render(true)}
  else if(a==='new'){mem.dd={slots:1,cat:'Any',minConn:0,reel:1,post:0,story:0};mem.dnew=true;render(true)}
  else if(a==='create'){
    const pay=Number(f.pay)||0,slots=Math.min(5,Math.max(1,Number(f.slots)||1)),title=(f.title||'').trim(),brand=(f.brand||'').trim();
    if(brand.length<2)return toast('Write the brand name');if(title.length<3)return toast('Write the project title');
    if(pay<DEAL_MINPAY)return toast('At least '+inr(DEAL_MINPAY)+' rakho');
    if(!f.closes)return toast('Choose the last date to apply');
    if(!(Number(f.reel)||Number(f.post)||Number(f.story)))return toast('Choose at least one content item');
    const d={brandId:S.uid,brand:brand.slice(0,40),title:title.slice(0,70),desc:(f.desc||'').slice(0,800),reel:Number(f.reel)||0,post:Number(f.post)||0,story:Number(f.story)||0,postFrom:f.postFrom?new Date(f.postFrom).getTime():0,postTo:f.postTo?new Date(f.postTo).getTime():0,pay,slots,free:(f.free||'').trim().slice(0,80),cat:f.cat||'Any',minConn:Number(f.minConn)||0,closes:new Date(f.closes).getTime()+86399000,status:'pay_wait',createdAt:Date.now()};
    const r=await addDoc(collection(db,'deals'),d);mem.dnew=null;mem.dpm=r.id;mem.dt='p';await dealLoad();
  }
  else if(a==='paid'){const u=(f.utr||'').trim();if(u.length<6)return toast('Write the UTR / reference number');await dsave(x,{status:'pay_sent',payRef:u.slice(0,40),paySentAt:Date.now(),payNote:''});toast('Sent for checking')}
  else if(a==='copyupi'){const u=DL.cfg.upi||'';navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(u).then(()=>toast('Copied'),()=>toast(u)):toast(u)}
  else if(a==='cp'){navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(x||'').then(()=>toast('Copied'),()=>toast(x)):toast(x)}
  else if(a==='apply'){const upi=(f.myupi||'').trim();if(!/^[\w.\-]{2,}@[\w]{2,}$/.test(upi))return toast('Write a correct UPI ID, like name@oksbi');const d=DL.deals.find(z=>z.id===x);if(!d||!dOpenNow(d))return toast('This project is no longer open');
    await setDoc(doc(db,'dealapps',x+'_'+S.uid),{dealId:x,uid:S.uid,brandId:d.brandId,upi,at:Date.now(),status:'applied'});toast('Interest sent');await dealLoad()}
  else if(a==='appr'){const ap=DL.apps.find(z=>z.id===x),d=ap&&DL.deals.find(z=>z.id===ap.dealId);if(!d)return;if(dTaken(d)>=(d.slots||1))return toast('All creator spots are filled');await setDoc(doc(db,'dealapps',x),{status:'approved'},{merge:true});await dealLoad()}
  else if(a==='rej'){await setDoc(doc(db,'dealapps',x),{status:'rejected'},{merge:true});await dealLoad()}
  else if(a==='fin'){await setDoc(doc(db,'dealapps',x),{status:'done',doneAt:Date.now()},{merge:true});toast('The owner will pay the creator');await dealLoad()}
  else if(a==='close'){await dsave(x,{status:'closed'})}
  else if(a==='kit'){mem.deal=false;render(true);openKit(x)}
  else if(a==='chat'){mem.deal=false;render(true);openThread(x)}
  else if(a==='report'){await addReport({type:'deal',dealId:x,reporterId:S.uid,at:Date.now()});toast('Report sent')}
  else if(isAdmin()){
    if(a==='saveupi'){const u=(f.aupi||'').trim();if(!u)return toast('Write the UPI ID');await setDoc(doc(db,'config','pay'),{upi:u,name:(f.aname||'').trim()},{merge:true});toast('Saved');await dealLoad()}
    else if(a==='pok'){await dsave(x,{status:'live',paidAt:Date.now(),payNote:''});toast('Project is live')}
    else if(a==='pno'){await dsave(x,{status:'pay_wait',payNote:'Payment not received. Send again with the correct UTR.'})}
    else if(a==='cpaid'){await setDoc(doc(db,'dealapps',x),{paid:true,paidAt:Date.now()},{merge:true});await dealLoad()}
  }
  }catch(err){toast('Could not do it: '+String((err&&err.code)||(err&&err.message)||err).slice(0,50))}
});
{const st=document.createElement('style');st.textContent=`
.dlw{font-size:12.5px}.dtabs{display:flex;gap:4px;margin:8px 0 12px;overflow-x:auto;scrollbar-width:none}.dtabs::-webkit-scrollbar{display:none}.dtabs button{flex:1 1 auto;white-space:nowrap;border:0;border-radius:99px;padding:7px 6px;font-size:11px;font-weight:700;background:var(--soft);color:var(--ink)}.dtabs button.on{background:#0f766e;color:#fff}
.dcard{align-items:center;gap:10px}.dcard b{font-size:13px}.dcard small{display:block;font-size:11px;color:var(--muted)}.dearn{text-align:right;flex:none}.dearn b{color:#0f766e;font-size:15px}
.dearnbox{background:linear-gradient(135deg,#0f9a90,#2fb7a8 60%,#ff7a6e);color:#fff;border-radius:16px;padding:12px 14px;margin:8px 0}.dearnbox span{font-size:11px;opacity:.9}.dearnbox b{display:block;font-size:24px}.dearnbox small{font-size:11px;opacity:.95}
.dh b{font-size:16px;display:block}.dh small{color:var(--muted);font-size:12px}.dst{background:var(--soft);border-radius:12px;padding:10px;margin:8px 0;font-size:12px}
.dprev{background:var(--soft);border-radius:12px;padding:9px 11px;margin:8px 0;font-size:12px}.dprev b{display:block;color:#0f766e}.dprev small{color:var(--muted);font-size:11px}
.dbadge{font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:#e5e7eb;color:#374151}.dbadge.live{background:#d1fae5;color:#065f46}.dbadge.pay_wait{background:#ffedd5;color:#9a3412}.dbadge.pay_sent{background:#dbeafe;color:#1e40af}
.dap{background:#fff;border:1px solid rgba(15,154,144,.18);border-radius:14px;padding:10px;margin:8px 0}.drow{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.dlw .chip{font-size:11px;padding:5px 11px}.dlw .btn{font-size:13px;padding:11px 14px;margin-top:8px}.dlw textarea.plain{width:100%;box-sizing:border-box}
`;document.head.appendChild(st)}


/* ---------- RK_MEDIA2: multi-photo counter, caption more, clip play/mute ---------- */
document.addEventListener('scroll',e=>{const c=e.target;if(c&&c.classList&&c.classList.contains('pcar')){const n=c.children.length,i=Math.min(n,Math.max(1,Math.round(c.scrollLeft/(c.clientWidth||1))+1)),t=c.parentElement.querySelector('.pcnt');if(t)t.textContent=i+'/'+n}},true);
document.addEventListener('click',e=>{
  const mo=e.target.closest&&e.target.closest('[data-more]');
  if(mo){const t=mo.parentElement.querySelector('.ctext');if(t)t.classList.remove('clamp');mo.remove();return}
  const mu=e.target.closest&&e.target.closest('[data-mute]');
  if(mu){e.stopPropagation();mem.muted=!mem.muted;document.querySelectorAll('.reel video').forEach(v=>{v.muted=!!mem.muted});document.querySelectorAll('[data-mute]').forEach(b=>b.textContent=mem.muted?'\ud83d\udd07':'\ud83d\udd0a');return}
},true);
document.addEventListener('click',e=>{const v=e.target.closest&&e.target.closest('.reel video');if(!v)return;setTimeout(()=>{const r=v.closest('.reel');if(r)r.classList.toggle('paused',v.paused)},60)});
{const st=document.createElement('style');st.textContent=`
.pcar{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;width:100%}.pcar::-webkit-scrollbar{display:none}
.pcar img{flex:0 0 100%;width:100%;scroll-snap-align:center;object-fit:contain;background:var(--soft);height:auto}
.pcnt{position:absolute;top:12px;right:12px;z-index:3;background:rgba(0,0,0,.55);color:#fff;font-size:12px;font-weight:700;padding:4px 10px;border-radius:99px}
.ctext.clamp{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.pcap .more{border:0;background:none;color:var(--muted);font-size:13px;padding:0;font-weight:700}
.pact [data-fav]{margin-left:auto}.pact button span{font-weight:700}
.mstrip{display:flex;gap:8px;overflow-x:auto;padding:4px 0 8px}.mth{flex:none;width:92px;height:92px;border-radius:14px;overflow:hidden;position:relative;background:var(--soft)}
.mth img{width:100%;height:100%;object-fit:cover;display:block}.mth button{position:absolute;top:4px;right:4px;width:24px;height:24px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:12px;padding:0}
.madd{display:grid;place-content:center;text-align:center;border:2px dashed var(--line);font-size:30px;color:var(--teal);cursor:pointer;line-height:1}.madd small{font-size:11px;font-weight:700}
.rplay{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:84px;height:84px;border-radius:50%;background:rgba(0,0,0,.45);display:none;place-items:center;z-index:3;pointer-events:none}.rplay svg{width:42px;height:42px;fill:#fff}
.reel.paused .rplay{display:grid}
.rmute{position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 66px);z-index:4;width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:17px;padding:0;display:grid;place-items:center}
`;document.head.appendChild(st)}


{let tt;document.addEventListener('click',e=>{if(!document.body.classList.contains('inclips'))return;if(e.target.closest('.ctoggle,.cplus,.gbtn,.rmute,.rside,.rinfo,.nav'))return;const y=e.clientY;if(y>110&&!document.body.classList.contains('tbar'))return;document.body.classList.toggle('tbar');clearTimeout(tt);if(document.body.classList.contains('tbar'))tt=setTimeout(()=>document.body.classList.remove('tbar'),4000)},true)}


/* ---------- RK_ADS: Stage Ads (brand pays first, 5s ad before Stage video, creator 60% / app 40%) ---------- */
const AD_RATE=0.05,AD_CSHARE=0.6,AD_MIN=500,AD_SECS=5;
const AD={list:[],views:{},loaded:false,at:0,mine:null,paid:{},seen:{},tally:null,busy:false};
const adMax=a=>Math.floor((a.pay||0)/AD_RATE);
async function adCount(id){try{const c=await getCountFromServer(collection(db,'rooms','ad_'+id,'v'));AD.views[id]=c.data().count}catch(_){}}
async function adsLoad(){
  if(!S.uid||AD.busy)return;AD.busy=true;AD.at=Date.now();
  try{const q=await getDocs(query(collection(db,'deals'),where('status','==','live')));const l=[];q.forEach(d=>{const x=d.data();if(x.kind==='ad'&&x.status==='live')l.push({...x,id:d.id})});AD.list=l;await Promise.all(l.map(a=>adCount(a.id)));AD.loaded=true}catch(_){}
  AD.busy=false;
}
setInterval(()=>{if(S.uid&&S.tab==='stage'&&Date.now()-AD.at>240000)adsLoad()},3000);
function adPick(p){
  if(!AD.loaded||!p||p.authorId===S.uid)return null;
  const ok=AD.list.filter(a=>a.brandId!==S.uid&&okImg(a.img)&&(AD.views[a.id]||0)<adMax(a)&&!AD.seen[a.id]);
  return ok.length?ok[Math.floor(Math.random()*ok.length)]:null;
}
async function adRecord(a,p){
  AD.seen[a.id]=1;AD.views[a.id]=(AD.views[a.id]||0)+1;
  try{const day=Math.floor(Date.now()/864e5),key=S.uid+'_'+day,b=writeBatch(db),at=Date.now();
    b.set(doc(db,'rooms','ad_'+a.id,'v',key),{uid:S.uid,cid:p.authorId,pid:p.id,at});
    b.set(doc(db,'rooms','adc_'+p.authorId,'v',a.id+'_'+key),{adId:a.id,uid:S.uid,pid:p.id,at});
    await b.commit()}catch(_){}
}
let adTimer=null;
function adOverlay(){
  const a=AD.list.find(x=>x.id===mem.adp);if(!a)return '';
  return `<div class="adov"><div class="adtop"><span class="spon">Sponsored \u00b7 ${esc(a.brand)}</span><span class="adcd">Video <b id="adcd">${mem.adT||AD_SECS}</b> sec until the video starts</span></div>
   <img class="adimg" alt="${esc(a.title)}" src="${a.img}"><div class="adbot"><div class="adtt">${esc(a.title)}</div><div class="adbtns">${/^https?:\/\//.test(a.link||'')?`<a class="btn sm" target="_blank" rel="noopener" href="${esc(a.link)}">Watch \u203a</a>`:''}<button class="btn ghost sm" id="adskip" ${mem.adT>AD_SECS-3?'hidden':''}>Skip \u25b6</button></div></div></div>`;
}
function adFinish(){
  clearInterval(adTimer);adTimer=null;mem.adp=null;
  const o=document.querySelector('.adov');if(o)o.remove();
  const v=document.querySelector('.splayer video');if(v){try{v.play().catch(()=>{})}catch(_){}}
}
document.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest&&t.closest('#spx')){clearInterval(adTimer);adTimer=null;mem.adp=null;mem.adq=null;return}
  if(t.closest&&t.closest('#adskip')){adFinish();return}
  const b=t.closest&&t.closest('[data-play]');if(!b)return;
  clearInterval(adTimer);adTimer=null;mem.adp=null;mem.adq={pid:b.dataset.play,times:null,i:0};
},true);
/* mid-roll: ad in the middle of long videos (only videos 2 min or longer) */
setInterval(()=>{
  const q=mem.adq;if(!q||mem.adp)return;
  const v=document.querySelector('.splayer video');if(!v||!isFinite(v.duration)||!v.duration)return;
  if(!q.times){const d=v.duration;q.times=d<120?[]:(d>=600?[Math.min(d*0.3,60),d*0.8]:[Math.min(d*0.3,60)])}
  if(q.i>=q.times.length||v.paused||v.currentTime<q.times[q.i])return;
  q.i++;
  const p=S.posts.find(x=>x.id===q.pid),a=adPick(p);if(!a)return;
  mem.adp=a.id;mem.adT=AD_SECS;try{v.pause()}catch(_){}
  const host=document.querySelector('.splayer')||document.body;host.insertAdjacentHTML('beforeend',adOverlay());
  adRecord(a,p);
  adTimer=setInterval(()=>{
    mem.adT--;const c=document.getElementById('adcd');if(c)c.textContent=Math.max(0,mem.adT);
    const sk=document.getElementById('adskip');if(sk&&mem.adT<=AD_SECS-3)sk.hidden=false;
    if(mem.adT<=0)adFinish();
  },1000);
},500);

/* --- brand / creator / owner screens (inside Brand Deals sheet, tab 's') --- */
const myAds=()=>(DL.ads||[]).filter(a=>a.brandId===S.uid);
async function adMineLoad(){
  try{const c=await getCountFromServer(collection(db,'rooms','adc_'+S.uid,'v'));AD.mine=c.data().count;
    const p=await getDoc(doc(db,'config','adpaid'));AD.paid=p.exists()?p.data():{}}catch(_){}
  if(mem.deal)render(true);
}
function adForm(){
  const f=mem.af||(mem.af={});
  const inp=(k,l,t,ph)=>`<div class="small">${l}</div><input class="plain" data-af="${k}" type="${t||'text'}" placeholder="${ph||''}" value="${esc(f[k]==null?'':f[k])}">`;
  return `<div class="zsec">New Stage Ad</div>${inp('brand','Brand name','text','example: Meera Sweets')}${inp('title','One line for the ad','text','example: Diwali gift box 20% off')}
   ${inp('link','Link (website or WhatsApp)','url','https://...')}
   <div class="small">Ad photo</div><label class="drop" for="adfile" style="min-height:90px">${f.img?`<img alt="Ad" src="${f.img}" style="max-height:160px">`:'Choose photo'}</label><input type="file" id="adfile" hidden accept="image/*">
   ${inp('pay','Budget \u20b9 (minimum '+AD_MIN+')','number','example: 1000')}
   <div id="adprev" class="dprev">${adPrev(f)}</div>
   <button class="btn" data-ad="create" style="margin-top:12px">Create ad</button><button class="btn ghost" data-ad="list">Back</button>`;
}
const adPrev=f=>{const p=Number(f.pay)||0;return p>=AD_MIN?`<b>You pay first: ${inr(p)}</b><small>Your ad will be shown about ${adMax({pay:p}).toLocaleString('en-IN')} times (\u20b950 per 1000 views). The video creator gets 60%.</small>`:`<small>Enter a budget to see the number of views.</small>`};
function adMineCard(a){
  const v=AD.views[a.id]||0,mx=adMax(a);
  return `<button class="zrow dcard" data-ad="one|${a.id}"><span style="flex:1;min-width:0"><b>${esc(a.title)}</b><small>${esc(a.brand)} \u00b7 ${inr(a.pay)}${a.status==='live'?' \u00b7 '+v.toLocaleString('en-IN')+'/'+mx.toLocaleString('en-IN')+' views':''}</small></span><span class="dbadge ${a.status}">${DSTAT[a.status]||a.status}</span></button>`;
}
function adOne(a){
  const upi=DL.cfg.upi;
  let h=`<button class="btn ghost" data-ad="list" style="margin:0 0 8px">\u2039 Back</button><div class="dh"><b>${esc(a.title)}</b><small>${esc(a.brand)} \u00b7 <span class="dbadge ${a.status}">${DSTAT[a.status]||a.status}</span></small></div>${okImg(a.img)?`<img alt="" src="${a.img}" style="width:100%;border-radius:14px;margin:8px 0">`:''}`;
  if(a.status==='pay_wait'){
    h+=`<div class="dearnbox"><span>Make this payment first</span><b>${inr(a.pay)}</b><small>${upi?'UPI ID: <u>'+esc(upi)+'</u>'+(DL.cfg.name?' ('+esc(DL.cfg.name)+')':''):'The owner has not added a UPI ID yet. Check again later.'}</small></div>${a.payNote?`<p class="small" style="color:#c2410c;text-align:left">${esc(a.payNote)}</p>`:''}
    ${upi?`<button class="btn ghost" data-da="copyupi">Copy UPI ID</button>`:''}<input class="plain" data-af="utr" placeholder="UTR / reference number" value="${esc((mem.af&&mem.af.utr)||'')}"><button class="btn" data-ad="paid|${a.id}">I have paid</button>`;
  }else if(a.status==='pay_sent'){h+=`<p class="small" style="text-align:left">Your payment (${inr(a.pay)}, UTR: ${esc(a.payRef||'')}) is being checked. The ad goes live after that.</p>`}
  else{const v=AD.views[a.id]||0,mx=adMax(a);h+=`<div class="dearnbox"><span>Views so far</span><b>${v.toLocaleString('en-IN')}</b><small>${mx.toLocaleString('en-IN')} views budget. The ad stops by itself when it is used up.</small></div>${a.status==='live'?`<button class="btn ghost" data-ad="close|${a.id}">Stop ad</button>`:''}`}
  return h;
}
function adTab(){
  if(mem.af&&mem.af.form)return adForm();
  const one=mem.aone&&(DL.ads||[]).find(x=>x.id===mem.aone);if(one)return adOne(one);
  const earn=(AD.mine||0)*AD_RATE*AD_CSHARE,paid=(AD.paid||{})[S.uid]||0,my=myAds();
  return `<button class="btn ghost" data-da="tab|f" style="margin:0 0 8px">\u2039 Back</button>
   <p class="small" style="text-align:left">A ${AD_SECS} second ad shows before long Stage videos. Creator gets 60%, app gets 40%.</p>
   <div class="dearnbox"><span>Your Stage ad earnings</span><b>${inr(earn)}</b><small>${(AD.mine||0).toLocaleString('en-IN')} ad views \u00b7 paid ${inr(paid)}${earn-paid>=1?' \u00b7 pending '+inr(earn-paid):''}</small></div>
   <div class="zsec">My ads</div><button class="btn" data-ad="new">+ Create new ad</button>${my.length?my.map(adMineCard).join(''):'<p class="small">No ads yet.</p>'}`;
}
function adAdmin(){
  const w=(DL.ads||[]).filter(a=>a.status==='pay_sent'),lv=(DL.ads||[]).filter(a=>a.status==='live');
  let h=`<button class="zrow dcard" data-geo="open"><span style="flex:1"><b>🗺️ Where users are from</b><small>Map and list: users in each city and state</small></span></button><div class="zsec">Stage Ads: check payments (${w.length})</div>`+(w.length?w.map(a=>`<div class="dap"><b style="font-size:13px">${esc(a.brand)} \u00b7 ${inr(a.pay)}</b><small style="display:block;color:var(--muted)">UTR: ${esc(a.payRef||'')}</small><div class="drow"><button class="chip on" data-ad="live|${a.id}">Payment received, make live</button><button class="chip" data-ad="rej|${a.id}">Payment not received</button></div></div>`).join(''):'<p class="small">None.</p>');
  h+=`<div class="zsec">Stage Ads: live (${lv.length})</div>`+lv.map(a=>`<div class="dap"><b style="font-size:13px">${esc(a.title)}</b><small style="display:block;color:var(--muted)">${esc(a.brand)} \u00b7 ${(AD.views[a.id]||0).toLocaleString('en-IN')}/${adMax(a).toLocaleString('en-IN')} views</small><button class="chip" data-ad="close|${a.id}">Close</button></div>`).join('');
  h+=`<div class="zsec">Dollar rate (\u20b9 = $1)</div><input class="plain" id="adusd" type="number" min="50" max="200" value="${ER.usd}">`;
  h+=`<div class="zsec">Stage Ads: pay 60% to creators</div><button class="btn ghost" data-ad="calc">${AD.tally?'Recalculate':'See calculation'}</button>`;
  if(AD.tally){const rows=Object.keys(AD.tally.c).map(u=>({u,own:AD.tally.c[u]*AD_RATE*AD_CSHARE-(AD.paid[u]||0),tot:AD.tally.c[u]*AD_RATE*AD_CSHARE})).filter(r=>r.own>=1);
    h+=`<p class="small">Total views ${AD.tally.n.toLocaleString('en-IN')} \u00b7 your 40% earning ${inr(AD.tally.n*AD_RATE*(1-AD_CSHARE))}</p>`+(rows.length?rows.map(r=>{const u=user(r.u);return `<div class="dap"><b style="font-size:13px">${esc(u.name||r.u)}</b><small style="display:block;color:var(--muted)">To pay: ${inr(r.own)} \u00b7 UPI: ${esc(uset(r.u).payupi||'not given')}</small><button class="chip on" data-ad="pay|${r.u}|${Math.round(r.tot*100)/100}">Sent</button></div>`}).join(''):'<p class="small">Nothing to pay to anyone yet.</p>')}
  return h;
}
async function adSave(id,patch){await setDoc(doc(db,'deals',id),patch,{merge:true});await dealLoad();await adsLoad()}
app.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.af;if(!k)return;(mem.af||(mem.af={}))[k]=e.target.value;if(k==='pay'){const p=$('adprev');if(p)p.innerHTML=adPrev(mem.af)}});
app.addEventListener('change',e=>{
  if(e.target.id==='adfile'){const f=e.target.files[0];if(!f)return;shrink(f,u=>{(mem.af||(mem.af={})).img=u;render(true)},true)}
});
app.addEventListener('click',async e=>{
  const b=e.target.closest('[data-ad]');if(!b)return;
  const [a,x,y]=b.dataset.ad.split('|'),f=mem.af||(mem.af={});
  try{
  if(a==='open'){mem.dt='s';mem.aone=null;f.form=false;render(true);dealLoad();adMineLoad()}
  else if(a==='list'){mem.aone=null;f.form=false;render(true)}
  else if(a==='new'){mem.af={form:true};render(true)}
  else if(a==='one'){mem.aone=x;render(true)}
  else if(a==='create'){
    const pay=Number(f.pay)||0;
    if(!(f.brand||'').trim()||!(f.title||'').trim())return toast('Write the brand name and the ad line');
    if(!/^https?:\/\//.test((f.link||'').trim()))return toast('The link must start with https://');
    if(!okImg(f.img))return toast('Choose the ad photo');
    if(pay<AD_MIN)return toast('Minimum budget is \u20b9'+AD_MIN);
    if(f.img.length>600000)return toast('The photo is too heavy');
    const r=await addDoc(collection(db,'deals'),{kind:'ad',brandId:S.uid,brand:f.brand.trim().slice(0,40),title:f.title.trim().slice(0,80),link:f.link.trim().slice(0,300),img:f.img,pay:pay,slots:1,status:'pay_wait',createdAt:Date.now()});
    mem.af={};mem.aone=r.id;await dealLoad();toast('Ad created. Now make the payment')}
  else if(a==='paid'){const u=(f.utr||'').trim();if(u.length<6)return toast('Write the UTR / reference number');await adSave(x,{status:'pay_sent',payRef:u.slice(0,40),paySentAt:Date.now(),payNote:''});toast('Sent for checking')}
  else if(a==='close'){await adSave(x,{status:'closed'});toast('Ad stopped')}
  else if(a==='live'&&isAdmin()){await adSave(x,{status:'live',liveAt:Date.now()});toast('Ad is live')}
  else if(a==='rej'&&isAdmin()){await adSave(x,{status:'pay_wait',payNote:'Payment not received. Send again with the correct UTR.'});toast('The brand has been told')}
  else if(a==='calc'&&isAdmin()){
    const t={n:0,c:{}};
    for(const ad of (DL.ads||[]).filter(z=>z.status==='live'||z.status==='closed')){const q=await getDocs(query(collection(db,'rooms','ad_'+ad.id,'v'),limit(5000)));q.forEach(d=>{const v=d.data();t.n++;t.c[v.cid]=(t.c[v.cid]||0)+1})}
    AD.tally=t;try{const p=await getDoc(doc(db,'config','adpaid'));AD.paid=p.exists()?p.data():{}}catch(_){}render(true)}
  else if(a==='pay'&&isAdmin()){await setDoc(doc(db,'config','adpaid'),{[x]:Number(y)},{merge:true});AD.paid[x]=Number(y);toast('Recorded');render(true)}
  }catch(er){toast('Could not do it: '+String((er&&er.code)||(er&&er.message)||er).slice(0,50))}
});
{const st=document.createElement('style');st.textContent=`
.adov{position:fixed;inset:0;z-index:45;background:#000;color:#fff;display:flex;flex-direction:column}
.adtop{display:flex;justify-content:space-between;align-items:center;padding:max(12px,env(safe-area-inset-top)) 14px 8px;font-size:12px;font-weight:700}.adcd{background:rgba(255,255,255,.18);padding:4px 10px;border-radius:99px}
.adimg{flex:1;min-height:0;width:100%;object-fit:contain}
.adbot{padding:12px 16px max(16px,env(safe-area-inset-bottom));display:grid;gap:10px}.adtt{font-size:16px;font-weight:800}.adbtns{display:flex;gap:10px}
`;document.head.appendChild(st)}
setTimeout(()=>{if(S.uid)adsLoad()},4000);


/* ---------- RK_EARN: creator earnings screen (Stage ad views per video) ---------- */
const ER={loaded:false,busy:false,pv:{},old:0,total:0,paid:0,usd:93};
const fUSD=r=>{const d=r/(ER.usd||93);return d>0&&d<0.01?'<$0.01':'$'+d.toFixed(2)};
const fINR=r=>'\u20b9'+(Math.round(r*100)/100).toFixed(2);
async function liveUsd(){
  try{const k=new AbortController(),t=setTimeout(()=>k.abort(),5000);const r=await fetch('https://open.er-api.com/v6/latest/USD',{signal:k.signal});clearTimeout(t);const j=await r.json();const v=j&&j.rates&&Number(j.rates.INR);if(v>50&&v<200)return Math.round(v*100)/100}catch(_){}
  return 93;
}
async function earnLoad(){
  if(ER.busy)return;ER.busy=true;if(mem.earn)render(true);
  try{
    const [q,c,p]=await Promise.all([getDocs(query(collection(db,'rooms','adc_'+S.uid,'v'),limit(5000))),getDoc(doc(db,'config','pay')),getDoc(doc(db,'config','adpaid'))]);
    ER.pv={};ER.old=0;ER.total=0;q.forEach(d=>{const v=d.data();ER.total++;if(v.pid)ER.pv[v.pid]=(ER.pv[v.pid]||0)+1;else ER.old++});
    ER.usd=(c.exists()&&Number(c.data().usd))||await liveUsd();ER.paid=(p.exists()&&Number(p.data()[S.uid]))||0;ER.loaded=true;
  }catch(e){ER.err=String((e&&e.code)||e).slice(0,40)}
  ER.busy=false;if(mem.earn)render(true);
}
function earnSheet(){
  const per=AD_RATE*AD_CSHARE,tot=ER.total*per,left=Math.max(0,tot-ER.paid),t=mem.et||'v';
  const my=S.posts.filter(p=>p.authorId===S.uid&&p.kind==='long'&&!p.archived);
  const row=p=>{const v=ER.pv[p.id]||0,m=meta[p.id]||{likes:0};return {p,v,l:m.likes||0,r:v*per}};
  let rows=my.map(row);
  rows.sort(t==='r'?(a,b)=>b.r-a.r:t==='n'?(a,b)=>ms(b.p.createdAt)-ms(a.p.createdAt):(a,b)=>b.v-a.v);
  const thumb=p=>p.thumb&&okImg(p.thumb)?p.thumb:thumbL(p.vid);
  const me=(S.me&&S.me.set)||{};
  const tab=(k,l)=>`<button class="chip ${t===k?'on':''}" data-et="${k}">${l}</button>`;
  return sheet(head('My earnings','ex')+`<div class="earnw">
   <div class="ebox"><div class="etop"><span>Your earnings</span><span class="emon">Monetized \u2705</span></div><b class="ebig">${ER.loaded?fUSD(tot):'...'}</b><small>${ER.loaded?fINR(tot)+' \u00b7 '+ER.total.toLocaleString('en-IN')+' ad views':(ER.err?'Could not load ('+esc(ER.err)+')':'Loading...')}</small>
    <div class="esplit"><span>Paid<b>${fUSD(ER.paid)}</b></span><span>Pending<b>${fUSD(left)}</b></span></div></div>
   <p class="small" style="text-align:left">When an ad plays before your Stage video, you get 60% for each view. No conditions from the start.</p>
   <div class="zsec">Where to send the money (UPI ID)</div><input class="plain" id="payupi" placeholder="name@oksbi" value="${esc(me.payupi||'')}"><div class="small">The owner sends rupees by UPI. Rate: \u20b9${ER.usd} = $1</div>
   <div class="zsec">Video Performance <span class="small" style="float:right">${my.length} videos</span></div>
   <div class="reasons">${tab('v','Top Views')}${tab('r','Top Earnings')}${tab('n','Newest')}</div>
   ${rows.length?rows.map((x,i)=>`<div class="erow"><b class="en">#${i+1}</b><img class="eth" alt="" src="${esc(thumb(x.p))}"><div class="et"><b>${esc(x.p.cap)}</b><small>${x.v.toLocaleString('en-IN')} ad views \u00b7 ${x.l} Spark \u00b7 ${durTxt(x.p.dur)}</small><span class="epill">${fUSD(x.r)} <small>(${fINR(x.r)})</small></span></div></div>`).join(''):`<p class="small">No Stage videos yet. Upload a long video; earnings show here when ads play.</p>`}
   ${ER.old?`<p class="small" style="text-align:left">Purane ${ER.old.toLocaleString('en-IN')} views are not linked to any one video; they are included in the total above.</p>`:''}
   </div>`);
}
app.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('#ebtn')){mem.earn=true;mem.et='v';render(true);earnLoad();return}
  if(t.closest('#ex')){mem.earn=false;render(true);return}
  const b=t.closest('[data-et]');if(b){mem.et=b.dataset.et;render(true)}
});
app.addEventListener('change',e=>{
  if(e.target.id==='adusd'&&isAdmin()){const v=Math.round(Number(e.target.value));if(v>=50&&v<=200){setDoc(doc(db,'config','pay'),{usd:v},{merge:true}).then(()=>{ER.usd=v;toast('Rate saved')},()=>toast('Could not save'))}else toast('Write a rate between 50 and 200');return}
  if(e.target.id==='payupi'){const v=e.target.value.trim().slice(0,60);zsave({payupi:v});toast('UPI saved \u2705')}
});
{const st=document.createElement('style');st.textContent=`
.earnw{display:grid;gap:10px}
.ebox{background:linear-gradient(135deg,#0f766e,#14b8a6);color:#fff;border-radius:22px;padding:18px;display:grid;gap:4px}
.etop{display:flex;justify-content:space-between;font-weight:700;font-size:13px;opacity:.95}.emon{background:rgba(255,255,255,.22);padding:3px 10px;border-radius:99px;font-size:11.5px}
.ebig{font-size:38px;line-height:1.1}.ebox small{opacity:.9}
.esplit{display:flex;gap:10px;margin-top:8px}.esplit span{flex:1;background:rgba(0,0,0,.15);border-radius:14px;padding:8px 10px;font-size:12px;display:grid;gap:2px}.esplit b{font-size:16px}
.erow{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}.en{color:var(--teal);width:26px;flex:none}
.eth{width:84px;height:48px;object-fit:cover;border-radius:10px;flex:none;background:#0b1220}
.et{min-width:0;display:grid;gap:2px}.et b{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.et>small{color:var(--muted);font-size:11.5px}
.epill{justify-self:start;background:rgba(20,184,166,.14);color:#0f766e;font-weight:800;font-size:13px;padding:3px 10px;border-radius:10px}.epill small{font-weight:600;opacity:.8}
`;document.head.appendChild(st)}

{const st=document.createElement('style');st.textContent='.sfield button.fic{border:0;background:none;padding:4px 6px;cursor:pointer}';document.head.appendChild(st)}

/* ---------- RK_GEO: login place (city/state from IP) + owner-only map ---------- */
const GEO={busy:false,data:null,err:''};
async function geoLookup(){
  const tryJ=async(u,f)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);try{const r=await fetch(u,{signal:c.signal});const j=await r.json();return f(j)}catch(_){return null}finally{clearTimeout(t)}};
  return await tryJ('https://ipwho.is/',j=>j&&j.success!==false&&j.city?{c:j.city,s:j.region||'',k:j.country_code||'',la:Math.round(j.latitude*100)/100,lo:Math.round(j.longitude*100)/100}:null)
   ||await tryJ('https://ipapi.co/json/',j=>j&&j.city?{c:j.city,s:j.region||'',k:j.country_code||'',la:Math.round(j.latitude*100)/100,lo:Math.round(j.longitude*100)/100}:null);
}
let geoDone='';
async function geoStamp(){
  if(!S.uid||!S.me||geoDone===S.uid)return;geoDone=S.uid;
  let seen=false;try{seen=sessionStorage.getItem('rk.geo')===S.uid}catch(_){}
  if(seen)return;try{sessionStorage.setItem('rk.geo',S.uid)}catch(_){}
  const patch={lastLogin:Date.now(),logins:increment(1),loc:null};const off=!!uset(S.uid).noloc,gref=doc(db,'users',S.uid,'private','geo');
  try{if(off)await setDoc(gref,{loc:null});else{const g=await getDoc(gref),old=(g.exists()&&g.data().loc)||S.me.loc,fresh=old&&old.at&&Date.now()-old.at<432e5,l=fresh?old:await geoLookup();if(l){l.at=l.at||Date.now();await setDoc(gref,{loc:l})}}}catch(_){}
  try{await setDoc(doc(db,'users',S.uid),patch,{merge:true})}catch(_){}
}
setInterval(geoStamp,4000);
document.addEventListener('click',e=>{if(!e.target.closest('[data-zt="noloc"]'))return;setTimeout(()=>{if(uset(S.uid).noloc)setDoc(doc(db,'users',S.uid,'private','geo'),{loc:null}).catch(()=>{})},300)},true);
window.addEventListener('appinstalled',()=>{try{if(S.uid)setDoc(doc(db,'users',S.uid),{inst:true},{merge:true})}catch(_){}});
async function geoLoad(){
  if(GEO.busy)return;GEO.busy=true;GEO.err='';render(true);
  try{
    const q=await getDocs(query(collection(db,'users'),limit(3000)));
    const d={n:0,today:0,week:0,noloc:0,inst:0,logins:0,st:{},ct:{}};const now=Date.now();
    const locs={};
    await Promise.all(q.docs.map(async x=>{const pub=x.data().loc;try{const g=await getDoc(doc(db,'users',x.id,'private','geo'));if(g.exists()&&g.data().loc)locs[x.id]=g.data().loc;
      if(pub){if(!g.exists())await setDoc(doc(db,'users',x.id,'private','geo'),{loc:pub});await setDoc(doc(db,'users',x.id),{loc:null},{merge:true})}}catch(_){}
      if(!locs[x.id]&&pub)locs[x.id]=pub}));
    q.forEach(x=>{const u=x.data();d.n++;d.logins+=u.logins||0;if(u.inst)d.inst++;
      if(u.lastLogin>now-864e5)d.today++;if(u.lastLogin>now-7*864e5)d.week++;
      const l=locs[x.id];if(!l||!l.c){d.noloc++;return}
      const sk=(l.s||'?')+', '+(l.k||'');const s=d.st[sk]||(d.st[sk]={n:0,lg:0});s.n++;s.lg+=u.logins||0;
      const ck=l.c+', '+(l.s||'');const c=d.ct[ck]||(d.ct[ck]={n:0,la:l.la,lo:l.lo,s:l.s});c.n++});
    GEO.data=d;
  }catch(e){GEO.err=String((e&&e.code)||e).slice(0,50)}
  GEO.busy=false;render(true);
}
function geoSheet(){
  const d=GEO.data;
  const bar=(n,mx)=>`<span class="gbar"><i style="width:${Math.max(4,Math.round(n/mx*100))}%"></i></span>`;
  let body;
  if(GEO.busy&&!d)body='<p class="small">Loading...</p>';
  else if(GEO.err)body=`<p class="small" style="color:#c2410c">Could not load (${esc(GEO.err)})</p>`;
  else if(!d)body='<p class="small">...</p>';
  else{
    const sts=Object.entries(d.st).sort((a,b)=>b[1].n-a[1].n),cts=Object.entries(d.ct).sort((a,b)=>b[1].n-a[1].n).slice(0,20);
    const mxs=sts.length?sts[0][1].n:1,mxc=cts.length?cts[0][1].n:1;
    body=`<div class="gstat"><div><b>${d.n}</b><small>Total users</small></div><div><b>${d.today}</b><small>Logins today</small></div><div><b>${d.week}</b><small>in 7 days</small></div><div><b>${d.inst}</b><small>App install</small></div></div>
    <div id="geomap" class="geomap"><p class="small" style="padding:14px">Loading map...</p></div>
    <div class="zsec">By state</div>${sts.length?sts.map(([k,v])=>`<div class="grow2"><span>${esc(k)}</span>${bar(v.n,mxs)}<b>${v.n}</b></div>`).join(''):'<p class="small">No locations yet. They fill in as users log in again.</p>'}
    <div class="zsec">Top cities</div>${cts.map(([k,v])=>`<div class="grow2"><span>${esc(k)}</span>${bar(v.n,mxc)}<b>${v.n}</b></div>`).join('')}
    <p class="small" style="text-align:left">${d.noloc} users have no known location yet (they have not logged in on the new version). This is an estimate from the internet (IP), so a city can sometimes be wrong. For real download numbers, check Play Console once the app is on Play Store.</p>`;
  }
  return sheet(head('Where users are from','gx')+`<div class="earnw">${body}<button class="btn ghost" data-geo="reload">Reload</button></div>`);
}
let leafP=null;
function leafLoad(){
  if(window.L)return Promise.resolve();
  if(leafP)return leafP;
  leafP=new Promise((ok,no)=>{
    const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';document.head.appendChild(l);
    const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';s.onload=ok;s.onerror=()=>{leafP=null;no()};document.head.appendChild(s)});
  return leafP;
}
async function geoDraw(){
  const el=document.getElementById('geomap');if(!el||!GEO.data||el.classList.contains('leaflet-container')||el._lf)return;el._lf=1;
  try{await leafLoad()}catch(_){const e2=document.getElementById('geomap');if(e2)e2.innerHTML='<p class="small" style="padding:14px">The map did not open (internet?). See the list below.</p>';return}
  const e=document.getElementById('geomap');if(!e||e.classList.contains('leaflet-container'))return;e.innerHTML='';
  const pts=Object.entries(GEO.data.ct).filter(([k,v])=>v.la!=null);
  const m=L.map(e,{zoomControl:false,attributionControl:true,zoomSnap:.5,minZoom:3,worldCopyJump:true}).setView([22.5,80],4);L.control.zoom({position:'bottomright'}).addTo(m);
  let tl=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:17,attribution:'Tiles &copy; Esri'}).addTo(m),terr=0;
  tl.on('tileerror',()=>{if(++terr===4){m.removeLayer(tl);L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'&copy; OpenStreetMap'}).addTo(m)}});
  const mx=Math.max(1,...pts.map(([k,v])=>v.n)),ll=[];
  pts.forEach(([k,v])=>{const d=30+26*Math.sqrt(v.n/mx);L.marker([v.la,v.lo],{icon:L.divIcon({className:'gpin',html:'<span style="width:'+d+'px;height:'+d+'px;line-height:'+d+'px">'+v.n+'</span>',iconSize:[d,d],iconAnchor:[d/2,d/2]})}).addTo(m).bindPopup('<b>'+esc(k)+'</b><br>'+v.n+' users');ll.push([v.la,v.lo])});
  const fit=()=>{try{m.invalidateSize();if(ll.length)m.fitBounds(ll,{padding:[30,30],maxZoom:8})}catch(_){}};
  fit();[250,700,1500].forEach(t=>setTimeout(fit,t));
  if(ll.length===1)m.setZoom(6);
}
{let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(()=>{if(document.getElementById('geomap'))geoDraw()},120)}).observe(document.body,{childList:true,subtree:true})}
app.addEventListener('click',e=>{
  const t=e.target;
  if(t.closest('[data-geo="open"]')&&isAdmin()){mem.geo=true;GEO.data=null;render(true);geoLoad();return}
  if(t.closest('[data-geo="reload"]')){geoLoad();return}
  if(t.closest('#gx')){mem.geo=false;render(true)}
});
{const st=document.createElement('style');st.textContent=`
.gpin span{display:block;text-align:center;border-radius:50%;background:rgba(20,184,166,.88);color:#fff;font-weight:800;font-size:14px;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}.geomap{height:340px;border-radius:18px;overflow:hidden;background:var(--soft);border:1px solid var(--line)}
.gstat{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.gstat div{background:var(--soft);border-radius:14px;padding:10px 4px;text-align:center}.gstat b{display:block;font-size:20px;color:var(--teal)}.gstat small{font-size:10.5px;color:var(--muted)}
.grow2{display:grid;grid-template-columns:minmax(0,1.3fr) 1fr 32px;gap:8px;align-items:center;padding:5px 0;font-size:13px}.grow2 span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.grow2 b{text-align:right}
.gbar{display:block;height:8px;border-radius:9px;background:var(--soft)}.gbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#0f766e,#14b8a6)}
`;document.head.appendChild(st)}

function ncList(q){
  q=(q||'').trim().toLowerCase();
  let l=otherUsers().filter(u=>!S.blocked[u.id]&&(!q||(u.name+' '+u.handle).toLowerCase().includes(q)));
  if(!q)l=l.slice().sort((x,y)=>(S.following[y.id]?1:0)-(S.following[x.id]?1:0));
  const hd=!q&&l.some(u=>S.following[u.id])?'<div class="sec" style="margin:6px 2px">Your Connections</div>':'';
  return l.length?hd+l.map(u=>`<button class="row ncrow" data-th="${u.id}">${avatar(u,56)}<div class="grow"><b>${esc(u.name)}</b><small>${esc(u.handle)}${(u.cats||[]).length?' \u00b7 '+esc(u.cats.slice(0,2).join(', ')):''}</small></div></button>`).join(''):`<div class="empty">${q?'No one found with that name.':'No one else has joined yet. Invite a friend on WhatsApp!'}</div>`;
}
function ncSheet(){
  return `<div class="ncfull"><div class="nctop"><button id="ncx" class="ncback" aria-label="Back">${ic('back')}</button><div class="ncbox"><input id="ncq" placeholder="Write a name or username" autocomplete="off" value="${esc(mem.ncq||'')}"><button id="ncclr" type="button" aria-label="Clear" ${mem.ncq?'':'hidden'}>\u2715</button></div></div><div id="nclist" class="nclist">${ncList(mem.ncq)}</div></div>`;
}
app.addEventListener('input',e=>{if(e.target.id==='ncq'){mem.ncq=e.target.value;uFind(mem.ncq);const l=$('nclist');if(l)l.innerHTML=ncList(mem.ncq);const c=$('ncclr');if(c)c.hidden=!mem.ncq}});
app.addEventListener('click',e=>{if(e.target.closest('#ncclr')){mem.ncq='';const q=$('ncq');if(q){q.value='';q.focus()}const l=$('nclist');if(l)l.innerHTML=ncList('');const c=$('ncclr');if(c)c.hidden=true}});
{const st=document.createElement('style');st.textContent=`
.ncfull{position:fixed;inset:0;z-index:60;background:var(--bg,#f5f9f9);display:flex;flex-direction:column}
.nctop{display:flex;align-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) 12px 10px;border-bottom:1px solid var(--line)}
.ncback{border:0;background:none;padding:6px;width:40px;height:40px;display:grid;place-items:center;color:var(--ink,#0f172a)}.ncback svg{width:24px;height:24px}
.ncbox{flex:1;display:flex;align-items:center;background:var(--soft,#e8f1f0);border-radius:99px;padding:0 6px 0 16px}
.ncbox input{flex:1;min-width:0;border:0;background:none;outline:0;font-size:16px;padding:12px 0;color:inherit}
.ncbox button{border:0;background:rgba(0,0,0,.12);border-radius:50%;width:26px;height:26px;font-size:12px;padding:0;margin-right:4px;color:inherit}
.nclist{flex:1;overflow-y:auto;padding:8px 16px calc(24px + env(safe-area-inset-bottom))}.ncrow{gap:14px!important}.ncrow b{font-size:16px}
`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`
body.instage .top{display:none}
.stbar{display:flex;align-items:center;gap:8px;padding:max(6px,env(safe-area-inset-top)) 0 6px}
.stbar .hubseg.mini{flex:1;margin:0;padding:3px;min-width:0}.stbar .hubseg.mini button{padding:7px 4px;font-size:13px}
.stbar .iconbtn{width:38px;height:38px;flex:none}.stbar .stup{background:var(--coral,#ff6b5e);color:#fff;border-color:transparent}.stbar .stup svg{stroke:#fff}
`;document.head.appendChild(st)}

/* ---------- RK_CMP: shrink a big video inside the app (re-encode in real time) ---------- */
const CMP={busy:false,stop:false,pct:0,msg:''};
const cmpLim=()=>(window.__CMP_LIM||((mem.cm==='long'?100:40)*1048576));
function bigCard(){
  const f=mem.big;if(!f||mem.vurl)return '';
  const mb=Math.round(f.size/1048576),lim=Math.round(cmpLim()/1048576);
  return `<div class="bigcard"><b>This video is ${mb} MB (limit ${lim} MB)</b><small>The app can make it smaller. It takes as long as the video. Keep the app open, keep the screen on and do not open other apps.</small>${CMP.busy?`<div class="cbar"><i id="cmpbar" style="width:${CMP.pct}%"></i></div><small id="cmptxt">${CMP.msg||CMP.pct+'% done'}</small><button class="btn ghost" data-cmp="stop">Stop</button>`:`<button class="btn" data-cmp="go">Make smaller</button><button class="btn ghost" data-cmp="drop">Choose another video</button>`}</div>`;
}
async function cmpRun(){
  const f=mem.big;if(!f||CMP.busy)return;
  if(typeof MediaRecorder==='undefined'){toast('This option does not work on this phone');return}
  CMP.busy=true;CMP.stop=false;CMP.pct=0;CMP.msg='Starting...';render(true);
  const LIM=mem.cm==='long'?600:60,lim=cmpLim()*0.9;
  const u=URL.createObjectURL(f),v=document.createElement('video');
  v.src=u;v.playsInline=true;v.preload='auto';v.crossOrigin='anonymous';
  let wl=null,ctx=null,rec=null,tick=null;
  const clean=()=>{clearInterval(tick);try{wl&&wl.release()}catch(_){}try{ctx&&ctx.close()}catch(_){}try{v.pause()}catch(_){}try{URL.revokeObjectURL(u)}catch(_){}CMP.busy=false};
  const fail=m=>{clean();toast(m);if(mem.big)render(true)};
  try{await new Promise((ok,no)=>{v.onloadedmetadata=ok;v.onerror=()=>no(new Error('open'));setTimeout(()=>no(new Error('slow')),15000)})}catch(_){return fail('Could not open this video. Choose another one')}
  const dur=v.duration;
  if(!isFinite(dur)||dur<=0)return fail('Could not read the video length');
  if(dur>LIM)return fail(mem.cm==='long'?'The video is longer than 10 minutes':'A clip cannot be longer than 60 seconds');
  try{wl=await navigator.wakeLock.request('screen')}catch(_){}
  let vs,as=[];
  try{vs=(v.captureStream?v.captureStream():v.mozCaptureStream()).getVideoTracks()}catch(_){return fail('This option does not work on this phone')}
  try{ctx=new (window.AudioContext||window.webkitAudioContext)();const src=ctx.createMediaElementSource(v),dest=ctx.createMediaStreamDestination();src.connect(dest);as=dest.stream.getAudioTracks();if(ctx.state==='suspended')await ctx.resume()}catch(_){as=[]}
  const vb=Math.round(Math.max(250000,Math.min(3000000,lim*8/dur-(as.length?96000:0))));
  const mt=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))||'';
  const chunks=[];
  try{rec=new MediaRecorder(new MediaStream([...vs,...as]),{mimeType:mt||undefined,videoBitsPerSecond:vb,audioBitsPerSecond:96000})}catch(_){return fail('This option does not work on this phone')}
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{
    const stopped=CMP.stop;clean();
    if(stopped){CMP.pct=0;render(true);return}
    const blob=new Blob(chunks,{type:'video/webm'});
    if(blob.size>cmpLim()*1.02){toast('Still too big ('+Math.round(blob.size/1048576)+' MB). Choose a shorter video');render(true);return}
    const nf=new File([blob],(f.name||'video').replace(/\.[^.]+$/,'')+'-small.webm',{type:'video/webm'});
    mem.vfile=nf;mem.vurl=URL.createObjectURL(nf);mem.vdur=Math.round(dur);mem.big=null;CMP.pct=0;
    toast('Video made smaller: '+Math.round(nf.size/1048576)+' MB');render(true);
  };
  rec.start(1000);
  tick=setInterval(()=>{
    if(CMP.stop){try{rec.stop()}catch(_){}return}
    const p=Math.min(99,Math.round(v.currentTime/dur*100));CMP.pct=p;
    const b=document.getElementById('cmpbar');if(b)b.style.width=p+'%';
    const left=Math.max(0,Math.round(dur-v.currentTime)),t=document.getElementById('cmptxt');
    if(t){CMP.msg=p+'% done \u00b7 '+(left>=60?Math.ceil(left/60)+' minute':left+' second')+' left';t.textContent=CMP.msg}
  },500);
  v.onended=()=>{try{rec.stop()}catch(_){}};
  try{await v.play()}catch(_){CMP.stop=true;try{rec.stop()}catch(_){}toast('The video could not play. Tap again')}
}
app.addEventListener('click',e=>{
  const b=e.target.closest('[data-cmp]');if(!b)return;const a=b.dataset.cmp;
  if(a==='go')cmpRun();
  else if(a==='stop'){CMP.stop=true}
  else if(a==='drop'){mem.big=null;render(true)}
});
{const st=document.createElement('style');st.textContent=`
.bigcard{display:grid;gap:8px;border:2px dashed var(--line);border-radius:18px;padding:14px;margin:8px 0;background:var(--soft)}.bigcard b{font-size:14px}.bigcard small{color:var(--muted);font-size:12px}
.cbar{height:10px;border-radius:9px;background:rgba(0,0,0,.1);overflow:hidden}.cbar i{display:block;height:100%;background:linear-gradient(90deg,#0f766e,#14b8a6);width:0;transition:width .4s}
`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`
.cfull{background:var(--bg)!important;align-items:stretch!important}.cfull>div{border-radius:0!important;max-height:100%!important;height:100%;align-content:start;padding-bottom:0!important;background:var(--bg)!important}
.cfull .modes{position:sticky;bottom:0;margin:6px -16px 0;padding:10px 16px max(12px,env(safe-area-inset-bottom,0px));background:var(--bg);border-top:1px solid var(--line);z-index:3}
.cfull .modes button{border:0;background:transparent;border-radius:12px;flex-direction:column;gap:3px;font-size:12px}.cfull .modes button.on{background:var(--soft);color:var(--teal)}
.cpick{display:grid;gap:12px;justify-items:center;text-align:center;padding:26px 14px;border:2px dashed var(--line);border-radius:22px;background:var(--soft)}.cpick .eimg{width:64px;height:64px}.crow{display:flex;gap:10px;width:100%}.crow .btn{flex:1;text-align:center}
.cbig{width:100%;max-height:46vh;object-fit:cover;border-radius:18px;display:block;background:#000}
.cfull .vprev video{max-height:46vh}.cfull .vpick{min-height:34vh;align-content:center}
`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent='body .toast{position:fixed;top:70px;z-index:9999}';document.head.appendChild(st)}


/* ---------- RK_BACK: phone Back button goes one step at a time ---------- */
const BK={d:0,last:null,pop:false,skip:0},TH=[];
const BK_OV=['call','xov','stm','stv','stn','cam','ped','cpost','pm','del','edit','xshare','nc','geo','earn','deal','kit','nf','play','inv','set','about','menu','sheet'];
const bkOv=()=>BK_OV.filter(k=>mem[k]);
function bkSync(){
  if(!S.uid||!S.me)return;
  if(BK.last===null)BK.last=S.tab;
  if(S.tab!==BK.last){
    if(!BK.pop){if(TH.length&&TH[TH.length-1]===S.tab)TH.pop();else{TH.push(BK.last);if(TH.length>15)TH.shift()}}
    BK.last=S.tab;
  }
  const d=bkOv().length+(mem.thread?1:0)+TH.length;
  if(d>BK.d){for(let i=BK.d;i<d;i++)history.pushState({rk:i+1},'')}
  else if(d<BK.d){BK.skip++;history.go(d-BK.d)}
  BK.d=d;
}
{const _r=render;render=function(f){_r(f);try{bkSync()}catch(_){}}}
window.addEventListener('popstate',()=>{
  if(BK.skip>0){BK.skip--;return}
  if(!S.uid||!S.me)return;
  BK.d=Math.max(0,BK.d-1);BK.pop=true;
  try{
    const ov=bkOv();
    if(ov.length){const k=ov[0];mem[k]=(k==='play')?null:false;if(k==='ped'&&window.__pedx)window.__pedx();if(k==='cam'&&window.__camx)window.__camx();if(k==='stv'&&window.__stvx)window.__stvx();if(k==='stm'&&window.__stmx)window.__stmx();if(k==='xov'&&window.__xovx)window.__xovx();if(k==='call'&&window.__callx)window.__callx();if(k==='stn'&&window.__stnx)window.__stnx();if(k==='sheet')mem.big=null}
    else if(mem.thread){closeThread()}
    else if(TH.length){S.tab=TH.pop()}
    render(true);
  }finally{BK.pop=false}
});


/* ---------- RK_PED: photo editor (crop, filter, adjust, text, draw, emoji) ---------- */
const PF={Normal:'',Warm:'sepia(.35) saturate(1.25) hue-rotate(-10deg)',Cool:'saturate(1.1) hue-rotate(15deg) brightness(1.03)',Mono:'grayscale(1)',Vivid:'saturate(1.7) contrast(1.1)',Fade:'contrast(.85) brightness(1.1) saturate(.8)',Old:'sepia(.8) contrast(.95)',Drama:'contrast(1.35) saturate(.9) brightness(.95)',Soft:'brightness(1.08) contrast(.92) saturate(1.1)'};
const PCOL=['#ffffff','#111111','#ff5a4f','#14b8a6','#facc15','#3b82f6','#ec4899'];
const PEMO=['😀','😍','🥳','😎','🔥','❤️','✨','👍','🎉','😂','🙏','💯','🌸','🌈','⭐','🎵','🍕','☕','🐥','👑'];
function pedOpen(idx,tool){
  const list=mem.medias||(mem.media?[mem.media]:[]);const src=list[idx];if(!src||document.getElementById('phed'))return;
  const img=new Image();img.onload=()=>start(img);img.onerror=()=>toast('Could not open the photo');img.src=src;
  function start(im){
    const E={crop:'orig',f:'Normal',br:100,ct:100,sa:100,items:[],strokes:[],tool:tool||'crop',col:'#ffffff',pw:5,sel:null};
    const ov=document.createElement('div');ov.id='phed';
    ov.innerHTML=`<div class="phtop"><button id="phx" aria-label="Close">\u2715</button><b>Edit</b><button id="phd" class="phdone">Done</button></div><div class="phcv"><canvas id="phc"></canvas></div><div class="phpanel" id="php"></div><div class="phtabs" id="pht">${[['crop','Crop'],['filter','Filter'],['adj','Adjust'],['text','Text'],['draw','Draw'],['emo','Emoji']].map(t=>`<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div>`;
    document.body.appendChild(ov);mem.ped=true;try{bkSync()}catch(_){}
    const cv=ov.querySelector('#phc'),cx=cv.getContext('2d'),panel=ov.querySelector('#php');
    const ratio=()=>E.crop==='1:1'?1:E.crop==='4:5'?0.8:E.crop==='9:16'?9/16:im.width/im.height;
    function draw(c,W,H){
      const r=W/H,ir=im.width/im.height;let sw=im.width,sh=im.height,sx=0,sy=0;
      if(ir>r){sw=im.height*r;sx=(im.width-sw)/2}else{sh=im.width/r;sy=(im.height-sh)/2}
      c.save();c.filter=`${PF[E.f]||''} brightness(${E.br}%) contrast(${E.ct}%) saturate(${E.sa}%)`.trim();c.drawImage(im,sx,sy,sw,sh,0,0,W,H);c.restore();c.filter='none';
      c.lineCap='round';c.lineJoin='round';
      E.strokes.forEach(s=>{if(s.p.length<1)return;c.strokeStyle=s.c;c.lineWidth=s.w*W/360;c.beginPath();c.moveTo(s.p[0][0]*W,s.p[0][1]*H);s.p.forEach(q=>c.lineTo(q[0]*W+.01,q[1]*H));c.stroke()});
      E.items.forEach((it,i)=>{c.font=`800 ${it.s*W}px Inter,system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';
        if(!it.e){c.lineWidth=it.s*W*.12;c.strokeStyle=it.c==='#111111'?'#fff':'rgba(0,0,0,.45)';c.strokeText(it.t,it.x*W,it.y*H)}
        c.fillStyle=it.c;c.fillText(it.t,it.x*W,it.y*H);
        if(i===E.sel&&c===cx&&(E.tool==='text'||E.tool==='emo')){const m=c.measureText(it.t).width;c.strokeStyle='#14b8a6';c.setLineDash([6,4]);c.lineWidth=2;c.strokeRect(it.x*W-m/2-8,it.y*H-it.s*W*.7,m+16,it.s*W*1.4);c.setLineDash([])}});
    }
    function paint(){const r=ratio(),W=720,H=Math.round(W/r);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}cv.style.aspectRatio=r;draw(cx,W,H)}
    const sw=()=>PCOL.map(c=>`<button class="phsw ${E.col===c?'on':''}" data-col="${c}" style="background:${c}"></button>`).join('');
    function ui(){
      ov.querySelectorAll('#pht button').forEach(b=>b.classList.toggle('on',b.dataset.t===E.tool));
      const t=E.tool;let h='';
      if(t==='crop')h=`<div class="phrow">${[['orig','Poori'],['1:1','Square'],['4:5','4:5'],['9:16','9:16']].map(o=>`<button class="phchip ${E.crop===o[0]?'on':''}" data-crop="${o[0]}">${o[1]}</button>`).join('')}</div>`;
      else if(t==='filter')h=`<div class="phrow sc">${Object.keys(PF).map(k=>`<button class="phchip ${E.f===k?'on':''}" data-f="${k}">${k}</button>`).join('')}</div>`;
      else if(t==='adj')h=[['br','Roshni'],['ct','Contrast'],['sa','Rang']].map(a=>`<label class="phsl"><span>${a[1]}</span><input type="range" min="50" max="150" value="${E[a[0]]}" data-adj="${a[0]}"></label>`).join('')+`<button class="phchip" data-adjr="1">Reset</button>`;
      else if(t==='text')h=`<div class="phrow"><input id="phti" class="phin" maxlength="40" placeholder="Write here..."><button class="phchip on" id="phta">Add</button></div><div class="phrow">${sw()}<button class="phchip" data-sz="-1">A-</button><button class="phchip" data-sz="1">A+</button><button class="phchip" data-del="1">Remove</button></div>`;
      else if(t==='draw')h=`<div class="phrow">${sw()}<button class="phchip" data-pw="-2">Patla</button><button class="phchip" data-pw="2">Mota</button><button class="phchip" data-undo="1">Undo</button></div>`;
      else h=`<div class="phrow sc emo">${PEMO.map(e=>`<button class="phem" data-em="${e}">${e}</button>`).join('')}</div><div class="phrow"><button class="phchip" data-sz="-1">Smaller</button><button class="phchip" data-sz="1">Bigger</button><button class="phchip" data-del="1">Remove</button></div>`;
      panel.innerHTML=h;paint();
    }
    const close=()=>{ov.remove();mem.ped=false;window.__pedx=null;try{bkSync()}catch(_){}};
    window.__pedx=()=>ov.remove();
    ov.addEventListener('click',e=>{
      const t=e.target,b=t.closest('button');if(!b)return;
      if(b.id==='phx'){close();return}
      if(b.id==='phd'){done();return}
      if(b.dataset.t){E.tool=b.dataset.t;ui();return}
      if(b.dataset.crop){E.crop=b.dataset.crop;ui();return}
      if(b.dataset.f){E.f=b.dataset.f;ui();return}
      if(b.dataset.adjr){E.br=E.ct=E.sa=100;ui();return}
      if(b.dataset.col){E.col=b.dataset.col;if(E.sel!=null&&E.items[E.sel]&&!E.items[E.sel].e)E.items[E.sel].c=E.col;ui();return}
      if(b.id==='phta'){const i=$('phti').value.trim();if(!i)return;E.items.push({t:i,x:.5,y:.5,s:.09,c:E.col});E.sel=E.items.length-1;$('phti').value='';paint();return}
      if(b.dataset.em){E.items.push({t:b.dataset.em,x:.5,y:.5,s:.16,c:'#fff',e:1});E.sel=E.items.length-1;paint();return}
      if(b.dataset.sz){const it=E.items[E.sel];if(it){it.s=Math.max(.04,Math.min(.5,it.s*(b.dataset.sz>0?1.2:.83)));paint()}return}
      if(b.dataset.del){if(E.sel!=null){E.items.splice(E.sel,1);E.sel=null;paint()}return}
      if(b.dataset.pw){E.pw=Math.max(2,Math.min(24,E.pw+ +b.dataset.pw));toast('Brush: '+E.pw);return}
      if(b.dataset.undo){E.strokes.pop();paint();return}
    });
    ov.addEventListener('input',e=>{const a=e.target.dataset&&e.target.dataset.adj;if(a){E[a]=+e.target.value;paint()}});
    let drag=null;
    const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
    cv.addEventListener('pointerdown',e=>{
      const p=pt(e);cv.setPointerCapture(e.pointerId);
      if(E.tool==='draw'){const s={c:E.col,w:E.pw,p:[p]};E.strokes.push(s);drag={k:'d',s};paint();return}
      if(E.tool==='text'||E.tool==='emo'){let best=null,bd=1e9;E.items.forEach((it,i)=>{const d=Math.hypot((it.x-p[0])*cv.width,(it.y-p[1])*cv.height);if(d<it.s*cv.width*1.3&&d<bd){bd=d;best=i}});E.sel=best;if(best!=null)drag={k:'m',i:best,dx:E.items[best].x-p[0],dy:E.items[best].y-p[1]};paint()}
    });
    cv.addEventListener('pointermove',e=>{if(!drag)return;const p=pt(e);if(drag.k==='d')drag.s.p.push(p);else{const it=E.items[drag.i];it.x=Math.max(0,Math.min(1,p[0]+drag.dx));it.y=Math.max(0,Math.min(1,p[1]+drag.dy))}paint()});
    const up=()=>{drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    function done(){
      const r=ratio();let out=null;
      const lim=Math.floor(900000/Math.max(1,list.length));
      for(const w of [1080,900,720,600]){const c=document.createElement('canvas');c.width=w;c.height=Math.round(w/r);draw(c.getContext('2d'),c.width,c.height);
        for(const q of [.82,.7,.6]){out=c.toDataURL('image/jpeg',q);if(out.length<=lim)break}if(out.length<=lim)break}
      if(!out||out.length>lim){toast('The photo is too heavy');return}
      mem.medias=list.slice();mem.medias[idx]=out;mem.media=mem.medias[0];close();render(true);toast('Edited');
    }
    ui();
  }
}
app.addEventListener('click',e=>{const b=e.target.closest('[data-pedit]');if(!b)return;e.preventDefault();const c=$('cap');if(c){mem.capDraft=c.value;saveLd()}pedOpen(+b.dataset.pedit,b.dataset.tool)});
{const st=document.createElement('style');st.textContent=`
#phed{position:fixed;inset:0;z-index:9000;background:#0b0f14;color:#fff;display:flex;flex-direction:column}
.phtop{display:flex;align-items:center;justify-content:space-between;padding:max(12px,env(safe-area-inset-top,0px)) 14px 10px}.phtop button{border:0;background:rgba(255,255,255,.12);color:#fff;border-radius:12px;padding:8px 14px;font-weight:700;font-size:15px}.phtop .phdone{background:var(--teal,#14b8a6)}
.phcv{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:6px 10px}.phcv canvas{max-width:100%;max-height:100%;touch-action:none;border-radius:12px;background:#222}
.phpanel{padding:10px 14px;display:grid;gap:10px;min-height:96px;align-content:center}.phrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.phrow.sc{flex-wrap:nowrap;overflow-x:auto}
.phchip{flex:none;border:1.5px solid rgba(255,255,255,.25);background:transparent;color:#fff;border-radius:14px;padding:8px 14px;font-weight:700;font-size:13px}.phchip.on{background:#14b8a6;border-color:#14b8a6}
.phin{flex:1;min-width:0;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;border-radius:14px;padding:9px 12px;font:inherit;font-size:14px}
.phsw{width:28px;height:28px;border-radius:50%;border:2px solid rgba(255,255,255,.5);padding:0}.phsw.on{border-color:#14b8a6;box-shadow:0 0 0 2px #14b8a6}
.phsl{display:grid;grid-template-columns:78px 1fr;align-items:center;gap:8px;font-size:13px}.phsl input{width:100%}
.phem{flex:none;border:0;background:transparent;font-size:30px;padding:2px 6px}
.phtabs{display:flex;padding:8px 8px max(12px,env(safe-area-inset-bottom,0px));border-top:1px solid rgba(255,255,255,.12)}.phtabs button{flex:1;border:0;background:transparent;color:rgba(255,255,255,.65);font-weight:700;font-size:13px;padding:10px 0;border-radius:12px}.phtabs button.on{color:#14b8a6;background:rgba(20,184,166,.14)}
.cbw{position:relative}.cedit{position:absolute;right:10px;bottom:10px;border:0;border-radius:14px;padding:9px 16px;background:rgba(0,0,0,.65);color:#fff;font-weight:700;font-size:14px}.mth img{cursor:pointer}
`;document.head.appendChild(st)}


/* ---------- RK_PUP: full-screen photo upload page + music on photo posts ---------- */
const PIC={
  edit:'<path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7"/><path d="M18.4 2.6a2 2 0 0 1 3 3L12 15l-4 1 1-4z"/>',
  filt:'<circle cx="12" cy="8" r="5"/><circle cx="8" cy="15" r="5"/><circle cx="16" cy="15" r="5"/>',
  mus:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  stk:'<path d="M21 12v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4h5z"/><path d="M12 3v5a4 4 0 0 0 4 4h5"/>'
};
const pic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${PIC[k]}</svg>`;
function photoSheet(modes){
  const list=mem.medias||(mem.media?[mem.media]:[]),n=list.length;
  const i=Math.max(0,Math.min(mem.pi||0,n-1)),cat=mem.ccat||CATS[1];
  const own=typeof isAdmin==='function'&&isAdmin();
  const rail=n?`<div class="prail">${[['edit','Edit','crop'],['filt','Filter','filter']].map(a=>`<button type="button" data-pedit="${i}" data-tool="${a[2]}">${pic(a[0])}<small>${a[1]}</small></button>`).join('')}<label for="audf">${pic('mus')}<small>Music</small></label><button type="button" data-pedit="${i}" data-tool="emo">${pic('stk')}<small>Sticker</small></button></div>`:'';
  const inner=`<div class="pstage">${n?`<img class="cbig" alt="Preview" src="${list[i]}">`:`<div class="pempty"><img class="eimg" src="${LOGOIMG}" alt=""><b>New photo</b><div class="crow"><label class="btn" for="file">Gallery</label><label class="btn ghost" for="pcam">Camera</label></div></div>`}
    <div class="putop"><button type="button" id="sx" aria-label="Close">\u2715</button><b>New Post</b><button type="button" id="share" ${mem.busy?'disabled':''}>${mem.busy?'Posting...':'Post'}</button></div>${rail}</div>
  <div class="ppanel">
    ${mem.aud?`<div class="paud"><button type="button" data-aud="${mem.aud.url}" aria-label="Play">\u25b6</button><span>${esc(mem.aud.name)}</span><button type="button" id="audx" aria-label="Remove music">\u2715</button></div><div class="small">Use only your own or copyright-free audio.</div>`:''}
    <textarea id="cap" maxlength="200" placeholder="Write a caption..."></textarea>
    <div class="pick" id="pc">${CATS.slice(1).map(c=>`<button type="button" class="chip ${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('')}</div>
    <div class="mstrip">${n<6?`<label class="mth madd" for="file">+<small>${n?'Add photos':'Add photo'}</small></label>`:''}${list.map((x,k)=>`<div class="mth ${k===i?'sel':''}"><img data-psel="${k}" alt="Photo ${k+1}" src="${x}"><button data-mrm="${k}" type="button" aria-label="Remove">\u2715</button></div>`).join('')}</div>
    <div class="small">Up to 6 photos${own?'':` \u00b7 Today: ${upToday('photo')}/${UP_LIM.photo} used`}</div>
    ${sponBlock()}
    <input type="file" id="file" hidden accept="image/*" multiple><input type="file" id="pcam" hidden accept="image/*" capture="environment"><input type="file" id="audf" hidden accept="audio/*">
  </div>`+modes;
  return sheet(inner).replace('<div class="sheet"><div>','<div class="sheet cfull"><div class="pup">');
}
/* one shared music player */
let pau=null,pauBtn=null;
function audStop(){if(pau){try{pau.pause()}catch(_){}pau=null}if(pauBtn){pauBtn.textContent=pauBtn.classList.contains('pmus')?'\u266b':'\u25b6';pauBtn=null}}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-aud]');
  if(!b){if(e.target.closest('[data-nav],#sx,#share,#audx,[data-mode]'))audStop();return}
  e.preventDefault();e.stopPropagation();
  const src=b.dataset.aud,same=pau&&pau.dataset_src===src;audStop();if(same)return;
  pau=new Audio(src);pau.dataset_src=src;pau.loop=true;pauBtn=b;b.textContent='\u275a\u275a';
  pau.play().catch(()=>{audStop();toast('Could not play the music')});
},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)audStop()});
app.addEventListener('click',e=>{
  const s=e.target.closest('[data-psel]');
  if(s){const c=$('cap');if(c){mem.capDraft=c.value;saveLd()}mem.pi=+s.dataset.psel;render(true);return}
  const chip=e.target.closest('#pc .chip');if(chip)mem.ccat=chip.dataset.c;
  if(e.target.closest('#audx')){const c=$('cap');if(c)mem.capDraft=c.value;audDrop();render(true)}
});
function audDrop(){audStop();if(mem.aud){try{URL.revokeObjectURL(mem.aud.url)}catch(_){}}mem.aud=null}
app.addEventListener('change',e=>{
  if(e.target.id!=='audf')return;const f=e.target.files[0];e.target.value='';if(!f)return;
  if(f.size>10*1048576){toast('Audio must be smaller than 10 MB');return}
  const c=$('cap');if(c){mem.capDraft=c.value;saveLd()}audDrop();mem.aud={file:f,url:URL.createObjectURL(f),name:f.name||'My audio'};render(true);
});
{const st=document.createElement('style');st.textContent=`
.sheet.cfull{position:fixed;inset:0;max-width:600px;margin:0 auto}.cfull>div{width:100%}
.cfull>div.pup{display:flex!important;flex-direction:column;gap:0!important;padding:0!important;background:#0b0f14!important;color:#fff}
.pstage{position:relative;flex:none;height:58vh;display:flex;align-items:center;justify-content:center;background:#05070a}
.cfull .pstage .cbig{width:100%;height:100%;max-height:none;object-fit:contain;border-radius:0;background:transparent}
.pempty{display:grid;gap:12px;justify-items:center;width:100%;padding:0 30px}.pempty .eimg{width:72px;height:72px}
.putop{position:absolute;left:10px;right:10px;top:max(10px,env(safe-area-inset-top,0px));display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-radius:30px;background:rgba(20,26,34,.55);backdrop-filter:blur(10px)}
.putop b{font-size:16px}.putop button{border:0;color:#fff;font-weight:800;border-radius:22px;height:40px}#sx{width:40px;background:rgba(255,255,255,.14);font-size:16px}.putop #share{padding:0 22px;background:linear-gradient(135deg,#14b8a6,#0ea5e9);font-size:15px}
.prail{position:absolute;right:10px;bottom:16px;display:grid;gap:4px;padding:8px 4px;border-radius:30px;background:rgba(20,26,34,.55);backdrop-filter:blur(10px)}
.prail button,.prail label{border:0;background:transparent;color:#fff;display:grid;justify-items:center;gap:2px;width:52px;padding:6px 0}.prail svg{width:24px;height:24px}.prail small{font-size:10px;font-weight:700}
.ppanel{display:grid;gap:12px;padding:14px 14px 18px;border-radius:24px 24px 0 0;background:#131a22;margin-top:-10px;position:relative;z-index:2}
.cfull .ppanel textarea{background:#0b0f14;color:#fff;border:1.5px solid rgba(255,255,255,.14);border-radius:16px;padding:12px;font-size:13px}
.ppanel .pick{display:flex;flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;gap:8px;scrollbar-width:none}.ppanel .pick .chip{flex:none;background:rgba(255,255,255,.08);color:#fff;border-color:rgba(255,255,255,.18)}.ppanel .pick .chip.on{background:#14b8a6;border-color:#14b8a6}
.ppanel .small{color:rgba(255,255,255,.6)}.ppanel .mth{background:rgba(255,255,255,.08)}.ppanel .mth.sel{outline:2.5px solid #14b8a6;outline-offset:-2.5px}.ppanel .madd{color:#fff}
.ppanel .sponrow b{color:#fff}.ppanel .sponrow small{color:rgba(255,255,255,.6)}.ppanel input.plain{background:#0b0f14;color:#fff;border-color:rgba(255,255,255,.14)}
.paud{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:16px;background:rgba(20,184,166,.16)}.paud span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}.paud button{border:0;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff}
.cfull>div.pup .modes{position:sticky;bottom:0;margin:auto 0 0;padding:8px 16px max(10px,env(safe-area-inset-bottom,0px));background:#0b0f14;border-top:1px solid rgba(255,255,255,.1);flex:none}
.cfull>div.pup .modes button{color:rgba(255,255,255,.6)}.cfull>div.pup .modes button.on{color:#14b8a6;background:rgba(20,184,166,.14)}
.art{position:relative}.pmus{position:absolute;right:10px;bottom:10px;width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.6);color:#fff;font-size:17px;z-index:2}
`;document.head.appendChild(st)}

/* ---------- RK_CAM: full clip camera (music, effects, face effects, green screen, touch up, length, speed, timer, flash) ---------- */
const CAM_FX=[
  ['none','Normal','🚫','c',''],
  ['warm','Warm Sun','🌅','c','sepia(.35) saturate(1.4) hue-rotate(-10deg)'],
  ['cool','Cool Evening','🌊','c','saturate(1.15) hue-rotate(18deg) brightness(1.05)'],
  ['bright','Bright','☀️','c','brightness(1.25) saturate(1.15)'],
  ['sweet','Sweet','🍬','c','brightness(1.1) saturate(1.3) contrast(.92) hue-rotate(-6deg)'],
  ['night','Night Boost','🌙','c','brightness(1.7) contrast(1.05) saturate(1.1)'],
  ['mono','Black & White','🎞️','c','grayscale(1) contrast(1.15)'],
  ['old','Vintage','📜','c','sepia(.8) contrast(.95)'],
  ['drama','Cinematic','🎬','c','contrast(1.4) saturate(.85) brightness(.95)'],
  ['vivid','Vivid','🌈','c','saturate(2) contrast(1.1)'],
  ['neon','Neon','💜','c','hue-rotate(80deg) saturate(1.8) contrast(1.15)'],
  ['neg','Negative','🔄','c','invert(1) hue-rotate(180deg)'],
  ['hearts','Heart Rain','💕','o'],['glit','Stars','✨','o'],['snow','Snow','❄️','o'],['flower','Flowers','🌸','o'],
  ['rain','Rain','🌧️','o'],['frame','Rainbow Frame','🖼️','o'],['cine','Cinema Bars','🎥','o'],['vig','Vignette','⚫','o'],
  ['mirror','Mirror','🪞','w'],['quad','Four Looks','🔲','w'],['fish','Zoom Lens','🔍','w'],['pixel','Pixel','🟦','w'],
  ['shades','Sunglasses','🕶️','f'],['specs','Round Glasses','👓','f'],['crown','Crown','👑','f'],['puppy','Puppy','🐶','f'],
  ['cat','Cat','🐱','f'],['mooch','Moustache','🥸','f'],['clown','Clown Nose','🔴','f'],['lovey','Heart Eyes','😍','f'],['halo','Spinning Halo','🌟','f']
];
const CAM_TABS=[['all','All'],['c','Colour'],['o','Decor'],['w','Magic'],['f','Face'],['s','Saved']];
const camSaved=()=>{try{return JSON.parse(localStorage.getItem('rk_fx')||'[]')}catch(_){return[]}};
const CAMI={mus:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',fx:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15v6M16 18h6"/>',gs:'<rect x="3" y="3" width="18" height="18" rx="4" stroke-dasharray="4 3"/><circle cx="12" cy="10" r="3"/><path d="M7 19c1-3 3-4 5-4s4 1 5 4"/>',tu:'<path d="M4 20L15 9M14 4v3M19 9h3M18 5l2-2M17 14v3"/>',len:'<circle cx="12" cy="12" r="9"/>',flash:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/>',flip:'<path d="M4 9a8 8 0 0 1 14-3l2 2M20 3v5h-5M20 15a8 8 0 0 1-14 3l-2-2M4 21v-5h5"/>'};
const cami=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${CAMI[k]}</svg>`;
let camFace=null,camSeg=null,camVis=null;
async function camVision(){
  if(camVis)return camVis;
  const base='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@'+GV;
  const m=await import(base+'/vision_bundle.mjs');
  return camVis={m,fs:await m.FilesetResolver.forVisionTasks(base+'/wasm')};
}
async function camMake(kind){
  const {m,fs}=await camVision();
  const cls=kind==='face'?m.FaceLandmarker:m.ImageSegmenter;
  const path=kind==='face'?'face_landmarker/face_landmarker/float16/1/face_landmarker.task':'image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite';
  const opt=d=>Object.assign({baseOptions:{modelAssetPath:'https://storage.googleapis.com/mediapipe-models/'+path,delegate:d},runningMode:'VIDEO'},kind==='face'?{numFaces:1}:{outputConfidenceMasks:true,outputCategoryMask:false});
  try{return await cls.createFromOptions(fs,opt('GPU'))}catch(_){return await cls.createFromOptions(fs,opt('CPU'))}
}
async function openRecorder(){
  if(document.getElementById('cam'))return;
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){toast('The camera does not work on this phone. Choose a video from the gallery');return}
  const S0={facing:'user',fx:'none',str:1,len:30,speed:1,timer:0,flash:false,touch:0,gs:null,mirror:true,grid:false,mic:true,music:null,tab:'all'};
  const C=mem.camSet||(mem.camSet=S0);C.gs=null;
  const W=720,H=1280;
  const ov=document.createElement('div');ov.id='cam';
  const ib=(id,ic,lab)=>`<button type="button" id="${id}" aria-label="${lab}">${cami(ic)}<small>${lab}</small></button>`;
  ov.innerHTML=`<div id="camstage"><canvas id="camc" width="${W}" height="${H}"></canvas><div id="camgrid" hidden></div><div id="camfill" hidden></div>
   <div id="camtop"><button type="button" id="camx" aria-label="Close">\u2715</button><div class="camtr"><button type="button" id="camflash" aria-label="Flash">${cami('flash')}</button><button type="button" id="camspd">1\u00d7</button><button type="button" id="camtmr" aria-label="Timer">${cami('timer')}<i></i></button></div><button type="button" id="camgear" aria-label="Settings">${cami('gear')}</button></div>
   <button type="button" id="camaud">\u266b <span>Add audio</span></button>
   <div id="camside">${ib('cs-mus','mus','Audio')}${ib('cs-fx','fx','Effects')}${ib('cs-gs','gs','Green Screen')}${ib('cs-tu','tu','Touch up')}<button type="button" id="cs-len" aria-label="Length"><b id="camlenb">30</b><small>Length</small></button></div>
   <input type="range" id="camstr" min="0" max="100" value="100" hidden aria-label="Effect strength">
   <div id="camcount" hidden></div><div id="camtime" hidden></div><div id="cammsg" hidden></div>
   <div id="camwheel"></div><button type="button" id="camrec" aria-label="Record"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" id="camring"/></svg><i></i></button></div>
   <div id="cambot"><button type="button" id="camgal" aria-label="Gallery">\ud83d\uddbc\ufe0f</button><div id="camname"></div><button type="button" id="camflip" aria-label="Flip">${cami('flip')}</button></div>
   <div id="campan" hidden></div>
   <input type="file" id="camfa" accept="audio/*" hidden><input type="file" id="camfv" accept="video/*" hidden><input type="file" id="camfg" accept="image/*" hidden>`;
  document.body.appendChild(ov);mem.cam=true;try{bkSync()}catch(_){}
  const q=id=>ov.querySelector('#'+id);
  const cv=q('camc'),cx=cv.getContext('2d');
  const vid=document.createElement('video');vid.muted=true;vid.playsInline=true;
  const tmp=document.createElement('canvas'),tx=tmp.getContext('2d'),mk=document.createElement('canvas'),mx=mk.getContext('2d'),small=document.createElement('canvas'),sx=small.getContext('2d');
  let stream=null,raf=0,alive=true,face=null,faces=null,segBusy=false,fc=0,rec=null,chunks=[],going=false,t0=0,recTm=null,cntTm=null,ac=null,dest=null,micNode=null,mel=null,parts=[],busyP=false,lastTs=0;
  const msg=(t,ms)=>{const m=q('cammsg');m.textContent=t;m.hidden=!t;clearTimeout(m._t);if(ms)m._t=setTimeout(()=>m.hidden=true,ms)};
  const stopStream=()=>{if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;micNode=null};
  const fxOf=id=>CAM_FX.find(f=>f[0]===id)||CAM_FX[0];
  async function start(){
    stopStream();msg('Opening camera...');
    const v={facingMode:C.facing,width:{ideal:1280},height:{ideal:720}};
    try{stream=await navigator.mediaDevices.getUserMedia({video:v,audio:{echoCancellation:true,noiseSuppression:true}})}
    catch(_){try{stream=await navigator.mediaDevices.getUserMedia({video:v});toast('The mic is off, the video will have no sound')}catch(e){close();toast('Allow the camera: Chrome \u2192 Site settings \u2192 Camera');return}}
    if(!alive){stopStream();return}
    vid.srcObject=stream;try{await vid.play()}catch(_){}msg('');torch();
  }
  function torch(){
    const tr=stream&&stream.getVideoTracks()[0];q('camfill').hidden=!(C.flash&&C.facing==='user');
    if(tr&&C.facing!=='user')tr.applyConstraints({advanced:[{torch:C.flash}]}).catch(()=>{if(C.flash)toast('This camera has no flash')});
    q('camflash').classList.toggle('on',C.flash);
  }
  /* ----- drawing ----- */
  function cover(c,src,sw,sh,w,h){const s=Math.max(w/sw,h/sh),dw=sw*s,dh=sh*s;c.drawImage(src,(w-dw)/2,(h-dh)/2,dw,dh)}
  function baseFrame(filter){
    tx.save();tx.filter=filter||'none';if(C.facing==='user'&&C.mirror){tx.translate(W,0);tx.scale(-1,1)}
    cover(tx,vid,vid.videoWidth,vid.videoHeight,W,H);tx.restore();tx.filter='none';
  }
  function greenScreen(ts){
    if(!C.gs)return false;
    if(camSeg&&!segBusy&&fc%2===0){segBusy=true;try{camSeg.segmentForVideo(tmp,ts,r=>{
      const ms=r.confidenceMasks;if(ms&&ms.length){const m=ms[ms.length-1],a=m.getAsFloat32Array(),w=m.width,h=m.height;if(mk.width!==w||mk.height!==h){mk.width=w;mk.height=h}const im=mx.createImageData(w,h);for(let i=0;i<a.length;i++)im.data[i*4+3]=a[i]>.5?255:Math.max(0,a[i]*255-40);mx.putImageData(im,0,0)}
      segBusy=false})}catch(_){segBusy=false}}
    if(!camSeg||!mk.width)return false;
    if(C.gs.img){cover(cx,C.gs.img,C.gs.img.width,C.gs.img.height,W,H)}else{cx.filter='blur(18px)';cx.drawImage(tmp,-30,-30,W+60,H+60);cx.filter='none'}
    if(small.width!==W||small.height!==H){small.width=W;small.height=H}
    sx.globalCompositeOperation='source-over';sx.clearRect(0,0,W,H);sx.drawImage(mk,0,0,W,H);sx.globalCompositeOperation='source-in';sx.drawImage(tmp,0,0);sx.globalCompositeOperation='source-over';
    cx.drawImage(small,0,0);return true;
  }
  function touchUp(){
    if(!C.touch)return;const w=W/6,h=H/6;if(mx&&small.width!==w){small.width=w;small.height=h}
    sx.clearRect(0,0,w,h);sx.drawImage(cv,0,0,w,h);cx.save();cx.globalAlpha=.42*C.touch;cx.drawImage(small,0,0,W,H);cx.globalCompositeOperation='screen';cx.globalAlpha=.14*C.touch;cx.drawImage(small,0,0,W,H);cx.restore();
  }
  function world(id){
    if(id==='mirror'){cx.save();cx.translate(W,0);cx.scale(-1,1);cx.drawImage(tmp,0,0,W/2,H,0,0,W/2,H);cx.restore();cx.drawImage(tmp,0,0,W/2,H,0,0,W/2,H)}
    else if(id==='quad'){for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])cx.drawImage(tmp,a*W/2,b*H/2,W/2,H/2)}
    else if(id==='fish'){cx.drawImage(tmp,0,0);const r=W*.46;cx.save();cx.beginPath();cx.arc(W/2,H*.42,r,0,7);cx.clip();const k=1+.6*C.str;cx.drawImage(tmp,W/2-r/k,H*.42-r/k,2*r/k,2*r/k,W/2-r,H*.42-r,2*r,2*r);cx.restore();cx.lineWidth=8;cx.strokeStyle='rgba(255,255,255,.7)';cx.beginPath();cx.arc(W/2,H*.42,r,0,7);cx.stroke()}
    else if(id==='pixel'){const n=Math.round(90-60*C.str),w=Math.max(24,n),h=Math.round(w*H/W);if(mk.width!==w){mk.width=w;mk.height=h}mx.drawImage(tmp,0,0,w,h);cx.imageSmoothingEnabled=false;cx.drawImage(mk,0,0,W,H);cx.imageSmoothingEnabled=true}
  }
  const rnd=i=>{const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)};
  function overlay(id,t){
    const n=Math.round(10+30*C.str);cx.textAlign='center';cx.textBaseline='middle';
    const fall=(em,size,sp,up)=>{for(let i=0;i<n;i++){const s=size*(.6+rnd(i+3)*.8),p=(rnd(i+1)+t*sp*(.6+rnd(i+2)))%1,y=(up?1-p:p)*(H+100)-50,x=rnd(i)*W+Math.sin(t+i)*30;cx.font=s+'px sans-serif';cx.fillText(em,x,y)}};
    if(id==='hearts')fall('\ud83d\udc96',54,.12,true);
    else if(id==='snow')fall('\u2744\ufe0f',40,.09);
    else if(id==='flower')fall('\ud83c\udf38',52,.1);
    else if(id==='glit'){for(let i=0;i<n*1.5;i++){const a=Math.max(0,Math.sin(t*4+i*2.3));cx.globalAlpha=a;cx.font=(20+rnd(i)*42)+'px sans-serif';cx.fillText('\u2728',rnd(i+7)*W,rnd(i+9)*H)}cx.globalAlpha=1}
    else if(id==='rain'){cx.strokeStyle='rgba(190,220,255,.6)';cx.lineWidth=3;for(let i=0;i<n*3;i++){const y=((rnd(i)+t*(1.1+rnd(i+1)))%1)*H,x=rnd(i+2)*W;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-10,y+46);cx.stroke()}}
    else if(id==='frame'){const g=cx.createLinearGradient(0,0,W,H);['#ff5a4f','#facc15','#22c55e','#3b82f6','#a855f7','#ec4899'].forEach((c,i)=>g.addColorStop(i/5,c));cx.strokeStyle=g;cx.lineWidth=20+40*C.str;cx.strokeRect(0,0,W,H)}
    else if(id==='cine'){const h=H*(.05+.11*C.str);cx.fillStyle='#000';cx.fillRect(0,0,W,h);cx.fillRect(0,H-h,W,h)}
    else if(id==='vig'){const g=cx.createRadialGradient(W/2,H/2,W*.3,W/2,H/2,H*.62);g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(0,0,0,'+(.5+.45*C.str)+')');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
  }
  function faceDraw(id,t){
    const L=faces;if(!L)return;const P=i=>[L[i].x*W,L[i].y*H];
    let a=P(33),b=P(263);if(a[0]>b[0]){const s=a;a=b;b=s}
    const top=P(10),chin=P(152),nose=P(1),lip=P(0);
    const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),d=Math.hypot(b[0]-a[0],b[1]-a[1]),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
    const at=(p,fn)=>{cx.save();cx.translate(p[0],p[1]);cx.rotate(ang);fn();cx.restore()};
    const em=(e,s,x,y)=>{cx.font=s+'px sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(e,x||0,y||0)};
    const ell=(x,y,rx,ry,f)=>{cx.beginPath();cx.ellipse(x,y,rx,ry,0,0,7);if(f){cx.fillStyle=f;cx.fill()}};
    if(id==='shades'||id==='specs')at(mid,()=>{const dark=id==='shades';cx.lineWidth=d*.07;cx.strokeStyle=dark?'#111':'#c9a227';for(const s of [-1,1]){ell(s*d*.5,0,d*.38,dark?d*.28:d*.36,dark?'rgba(10,10,14,.93)':'rgba(200,230,255,.18)');cx.stroke();if(dark){ell(s*d*.5-d*.12,-d*.1,d*.09,d*.05,'rgba(255,255,255,.45)')}}cx.beginPath();cx.moveTo(-d*.14,-d*.05);cx.quadraticCurveTo(0,-d*.16,d*.14,-d*.05);cx.moveTo(-d*.88,-d*.04);cx.lineTo(-d*1.1,-d*.12);cx.moveTo(d*.88,-d*.04);cx.lineTo(d*1.1,-d*.12);cx.stroke()});
    else if(id==='crown')at([top[0],top[1]-d*.35],()=>em('\ud83d\udc51',d*1.5,0,-d*.15));
    else if(id==='halo'){for(let i=0;i<7;i++){const k=t*2+i*.9;em('\u2b50',d*.28,top[0]+Math.cos(k)*d*1.15,top[1]-d*.55+Math.sin(k)*d*.3)}}
    else if(id==='puppy'){at(top,()=>{for(const s of [-1,1]){ell(s*d*.95,d*.05,d*.3,d*.62,'#8b5a2b');ell(s*d*.95,d*.12,d*.16,d*.4,'#f0a0a0')}});at(nose,()=>{ell(0,0,d*.22,d*.16,'#151515');ell(-d*.06,-d*.05,d*.05,d*.03,'#fff')});at(lip,()=>ell(0,d*.42,d*.17,d*.28,'#ff6b81'))}
    else if(id==='cat'){at(top,()=>{for(const s of [-1,1]){cx.beginPath();cx.moveTo(s*d*.3,0);cx.lineTo(s*d*.95,-d*.8);cx.lineTo(s*d*1.05,d*.2);cx.fillStyle='#222';cx.fill();cx.beginPath();cx.moveTo(s*d*.55,-d*.08);cx.lineTo(s*d*.9,-d*.55);cx.lineTo(s*d*.93,d*.05);cx.fillStyle='#f9a8d4';cx.fill()}});at(nose,()=>{ell(0,0,d*.11,d*.08,'#ec4899');cx.strokeStyle='#fff';cx.lineWidth=d*.03;for(const s of [-1,1])for(const k of [-1,0,1]){cx.beginPath();cx.moveTo(s*d*.2,d*.12+k*d*.07);cx.lineTo(s*d*.95,d*.08+k*d*.22);cx.stroke()}})}
    else if(id==='mooch')at([(nose[0]+lip[0])/2,(nose[1]+lip[1]*1.6)/2.6+ (lip[1]-nose[1])*.12],()=>{cx.fillStyle='#1c120a';for(const s of [-1,1]){cx.beginPath();cx.moveTo(0,-d*.06);cx.quadraticCurveTo(s*d*.45,-d*.22,s*d*.72,d*.02);cx.quadraticCurveTo(s*d*.86,d*.06,s*d*.84,-d*.12);cx.quadraticCurveTo(s*d*.98,d*.24,s*d*.55,d*.2);cx.quadraticCurveTo(s*d*.25,d*.18,0,d*.06);cx.fill()}});
    else if(id==='clown')at(nose,()=>{ell(0,0,d*.3,d*.3,'#ef2b2b');ell(-d*.09,-d*.1,d*.08,d*.06,'rgba(255,255,255,.75)')});
    else if(id==='lovey'){for(const p of [a,b])at(p,()=>em('\ud83d\udc96',d*(.6+.06*Math.sin(t*6))))}
  }
  let skip=0;
  function frame(){
    if(!alive)return;raf=requestAnimationFrame(frame);
    if(!stream||vid.readyState<2||!vid.videoWidth||busyP)return;
    const now=performance.now();if(now-skip<30)return;skip=now;fc++;
    const t=now/1000,fx=fxOf(C.fx),ts=lastTs=Math.max(lastTs+1,Math.round(now));
    if(tmp.width!==W){tmp.width=W;tmp.height=H}
    baseFrame(fx[3]==='c'&&C.str>=.99?fx[4]:'none');
    if(fx[3]==='f'&&camFace&&fc%2===0){try{const r=camFace.detectForVideo(tmp,ts);faces=r.faceLandmarks&&r.faceLandmarks[0]||null}catch(_){faces=null}}
    cx.filter='none';
    if(!greenScreen(ts)){if(fx[3]==='w')world(fx[0]);else cx.drawImage(tmp,0,0)}
    if(fx[3]==='c'&&fx[4]&&C.str<.99){cx.save();cx.globalAlpha=C.str;cx.filter=fx[4];cx.drawImage(tmp,0,0);cx.restore();cx.filter='none'}
    touchUp();
    if(fx[3]==='o')overlay(fx[0],t);
    if(fx[3]==='f')faceDraw(fx[0],t);
  }
  /* ----- effects ui ----- */
  async function setFx(id){
    C.fx=id;faces=null;wheel();
    const f=fxOf(id);q('camname').innerHTML=id==='none'?'':`<button type="button" id="camsave" aria-label="Save">${camSaved().includes(id)?'\u2605':'\u2606'}</button><span>${f[1]}</span><button type="button" id="camnofx" aria-label="Remove">\u2715</button>`;
    q('camstr').hidden=!['c','o','w'].includes(f[3])||id==='none'||id==='mirror'||id==='quad';
    if(f[3]==='f'&&!camFace){msg('Loading face effect...');try{camFace=await camMake('face');msg('Keep your face in front of the camera',2500)}catch(_){msg('');toast('The effect did not load. Check your internet')}}
  }
  function wheel(){
    const w=q('camwheel');
    if(!w.children.length){w.innerHTML='<b></b>'+CAM_FX.map(f=>`<button type="button" data-fx="${f[0]}">${f[2]}</button>`).join('')+'<b></b>';
      let st;w.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const mid=w.scrollLeft+w.clientWidth/2;let best=null,bd=1e9;w.querySelectorAll('button').forEach(b=>{const d=Math.abs(b.offsetLeft+b.offsetWidth/2-mid);if(d<bd){bd=d;best=b}});if(best&&best.dataset.fx!==C.fx&&!going&&!w._auto)setFx(best.dataset.fx);w._auto=false},140)},{passive:true})}
    w.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.fx===C.fx));
    const b=w.querySelector(`[data-fx="${C.fx}"]`);if(b){const to=b.offsetLeft+b.offsetWidth/2-w.clientWidth/2;if(Math.abs(to-w.scrollLeft)>4){w._auto=true;w.scrollTo({left:to,behavior:'smooth'})}}
  }
  function panel(kind){
    const p=q('campan');if(!kind){p.hidden=true;p.innerHTML='';p.dataset.k='';return}
    p.dataset.k=kind;p.hidden=false;let h='';
    if(kind==='fx'){const sv=camSaved(),l=CAM_FX.filter(f=>C.tab==='all'||(C.tab==='s'?sv.includes(f[0]):f[3]===C.tab||f[0]==='none'));
      h=`<div class="camtabs">${CAM_TABS.map(a=>`<button type="button" data-tab="${a[0]}" class="${C.tab===a[0]?'on':''}">${a[1]}</button>`).join('')}</div><div class="camgridfx">${l.map(f=>`<button type="button" data-fx="${f[0]}" class="${C.fx===f[0]?'on':''}"><i>${f[2]}</i><small>${f[1]}</small></button>`).join('')||'<div class="camnote">No saved effects yet. Choose an effect and tap \u2606.</div>'}</div>`}
    else if(kind==='mus')h=`<h3>Audio</h3>${C.music?`<div class="camrow"><span>\u266b ${esc(C.music.name)}</span><button type="button" data-a="play">Listen</button><button type="button" data-a="mdel">Remove</button></div><label class="camsl">Where the song should start: <b>${Math.round(C.music.start||0)}s</b><input type="range" data-a="start" min="0" max="${Math.max(0,Math.floor((C.music.dur||0)-5))}" value="${C.music.start||0}"></label>`:''}<button type="button" class="camwide" data-a="mpick">Choose a song from phone</button><div class="camnote">The mic stays off while a song plays, so the song sounds clean. Use only your own or copyright-free songs.</div>`;
    else if(kind==='gs')h=`<h3>Green Screen</h3><button type="button" class="camwide" data-a="gimg">Use your own photo as background</button><button type="button" class="camwide" data-a="gblur">Blur background</button><button type="button" class="camwide" data-a="goff">Close</button>`;
    else if(kind==='tu')h=`<h3>Touch up</h3><div class="camrow">${[['Closed',0],['Halka',.45],['More',1]].map(a=>`<button type="button" data-tu="${a[1]}" class="${C.touch===a[1]?'on':''}">${a[0]}</button>`).join('')}</div>`;
    else if(kind==='len')h=`<h3>Length</h3><div class="camrow">${[15,30,60].map(n=>`<button type="button" data-len="${n}" class="${C.len===n?'on':''}">${n} sec</button>`).join('')}</div>`;
    else if(kind==='set')h=`<h3>Settings</h3><button type="button" class="camwide" data-a="mir">Front camera sheesha: ${C.mirror?'ON':'OFF'}</button><button type="button" class="camwide" data-a="grd">Grid lines: ${C.grid?'ON':'OFF'}</button><button type="button" class="camwide" data-a="mic">Mic: ${C.mic?'ON':'OFF'}</button>`;
    p.innerHTML='<button type="button" class="camgrab" aria-label="Close" data-a="pclose"></button>'+h;
  }
  async function gsOn(img){
    C.gs={img};q('cs-gs').classList.add('on');
    if(!camSeg){msg('Loading green screen...');try{camSeg=await camMake('seg');msg('')}catch(_){msg('');C.gs=null;toast('Green screen did not load. Check your internet')}}
  }
  function top2(){q('camspd').textContent=C.speed+'\u00d7';q('camlenb').textContent=C.len;q('camtmr').querySelector('i').textContent=C.timer||'';q('camtmr').classList.toggle('on',!!C.timer);q('camgrid').hidden=!C.grid;
    q('camaud').querySelector('span').textContent=C.music?C.music.name.slice(0,22):'Add audio';q('cs-tu').classList.toggle('on',!!C.touch)}
  /* ----- recording ----- */
  async function record(){
    if(!stream||going||busyP)return;
    chunks=[];
    const cs=cv.captureStream(30);let tracks=cs.getVideoTracks();
    try{
      ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')await ac.resume();dest=ac.createMediaStreamDestination();
      if(C.music){if(!C.music.node){C.music.el=new Audio(C.music.url);C.music.node=ac.createMediaElementSource(C.music.el)}mel=C.music.el;C.music.node.disconnect();C.music.node.connect(dest);C.music.node.connect(ac.destination);mel.currentTime=C.music.start||0;mel.playbackRate=1/C.speed;mel.preservesPitch=false;tracks=tracks.concat(dest.stream.getAudioTracks())}
      else if(C.mic&&stream.getAudioTracks().length){tracks=tracks.concat(stream.getAudioTracks())}
    }catch(_){tracks=tracks.concat(stream.getAudioTracks())}
    const mt=['video/webm;codecs=vp8,opus','video/webm','video/mp4'].find(t=>MediaRecorder.isTypeSupported(t));
    try{rec=new MediaRecorder(new MediaStream(tracks),Object.assign({videoBitsPerSecond:2500000},mt?{mimeType:mt}:{}))}catch(_){toast('Recording does not work on this phone');return}
    rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};rec.onstop=fin;
    going=true;panel(null);ov.classList.add('going');rec.start(500);if(mel)mel.play().catch(()=>{});t0=Date.now();
    const max=C.len*C.speed;
    q('camtime').hidden=false;
    recTm=setInterval(()=>{const s=(Date.now()-t0)/1000;q('camtime').textContent=Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');q('camring').style.strokeDashoffset=String(289*(1-Math.min(1,s/max)));if(s>=max)halt()},200);
  }
  function halt(){if(!going)return;going=false;clearInterval(recTm);if(mel){mel.pause();mel=null}try{rec.stop()}catch(_){fin()}}
  async function fin(){
    const secs=Math.max(1,(Date.now()-t0)/1000);ov.classList.remove('going');q('camtime').hidden=true;q('camring').style.strokeDashoffset='289';
    const type=((rec&&rec.mimeType)||'video/webm').split(';')[0];let blob=new Blob(chunks,{type});
    if(blob.size<2000){toast('The recording is empty. Try again');return}
    let dur=secs;
    if(C.speed!==1){try{blob=await retime(blob,C.speed,secs);dur=secs/C.speed}catch(_){toast('Could not change the speed, kept the normal video')}}
    if(!alive)return;
    if(blob.size>40*1048576){toast('The clip is too big. Record a shorter one');return}
    finish(new File([blob],'clip.'+(/mp4/.test(blob.type)?'mp4':'webm'),{type:blob.type||type}),Math.round(dur));
  }
  async function retime(blob,rate,secs){
    busyP=true;const u=URL.createObjectURL(blob),v=document.createElement('video');v.src=u;v.playsInline=true;
    const pc=document.createElement('canvas');pc.width=W;pc.height=H;const p=pc.getContext('2d');
    try{
      msg('Speed '+rate+'\u00d7 applying... please wait');await new Promise((ok,no)=>{v.onloadeddata=ok;v.onerror=no});
      if(ac.state==='suspended')await ac.resume();const d=ac.createMediaStreamDestination();ac.createMediaElementSource(v).connect(d);
      v.preservesPitch=false;v.playbackRate=rate;
      const out=[],r=new MediaRecorder(new MediaStream(pc.captureStream(30).getVideoTracks().concat(d.stream.getAudioTracks())),{videoBitsPerSecond:2500000});
      r.ondataavailable=e=>{if(e.data.size)out.push(e.data)};
      const done=new Promise(ok=>r.onstop=ok);let live=true;(function loop(){if(!live)return;p.drawImage(v,0,0,W,H);requestAnimationFrame(loop)})();
      r.start(500);await v.play();await new Promise(ok=>{v.onended=ok;setTimeout(ok,(secs/rate+3)*1000)});live=false;r.stop();await done;
      return new Blob(out,{type:'video/webm'});
    }finally{busyP=false;msg('');URL.revokeObjectURL(u)}
  }
  function finish(file,dur){
    close();mem.cm='clip';
    setVid(file,()=>{if(dur)mem.vdur=dur;render(true)});
  }
  function countThen(){
    if(going){halt();return}
    if(cntTm){clearInterval(cntTm);cntTm=null;q('camcount').hidden=true;return}
    if(!C.timer){record();return}
    let n=C.timer;const c=q('camcount');c.hidden=false;c.textContent=n;panel(null);
    cntTm=setInterval(()=>{n--;if(n<=0){clearInterval(cntTm);cntTm=null;c.hidden=true;record()}else c.textContent=n},1000);
  }
  function close(){
    if(!alive)return;alive=false;cancelAnimationFrame(raf);clearInterval(recTm);clearInterval(cntTm);
    if(rec&&going){rec.onstop=null;try{rec.stop()}catch(_){}}
    if(C.music){try{C.music.el&&C.music.el.pause()}catch(_){}C.music.el=C.music.node=null}
    stopStream();try{ac&&ac.close()}catch(_){}ov.remove();mem.cam=false;window.__camx=null;try{bkSync()}catch(_){}
  }
  window.__camx=()=>{close()};
  ov.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b){if(!q('campan').hidden&&!e.target.closest('#campan'))panel(null);return}
    const id=b.id,a=b.dataset.a;
    if(id==='camx'){close();return}
    if(id==='camrec'||(b.closest('#camwheel')&&b.dataset.fx===C.fx)){countThen();return}
    if(b.dataset.fx){if(going)return;setFx(b.dataset.fx);if(b.closest('#campan'))panel('fx');return}
    if(b.dataset.tab){C.tab=b.dataset.tab;panel('fx');return}
    if(b.dataset.tu!==undefined){C.touch=+b.dataset.tu;top2();panel('tu');return}
    if(b.dataset.len){C.len=+b.dataset.len;top2();panel(null);msg(C.len+' Seconds',1200);return}
    if(going&&id!=='camflash')return;
    if(id==='camflash'){C.flash=!C.flash;torch();return}
    if(id==='camspd'){C.speed=C.speed===1?2:C.speed===2?.5:1;top2();msg('Speed '+C.speed+'\u00d7',1200);return}
    if(id==='camtmr'){C.timer=C.timer===0?3:C.timer===3?10:0;top2();msg(C.timer?'Timer '+C.timer+' sec':'Timer off',1200);return}
    if(id==='camgear'){panel('set');return}
    if(id==='camaud'||id==='cs-mus'){panel('mus');return}
    if(id==='cs-fx'){panel('fx');return}
    if(id==='cs-gs'){panel('gs');return}
    if(id==='cs-tu'){panel('tu');return}
    if(id==='cs-len'){panel('len');return}
    if(id==='camflip'){C.facing=C.facing==='user'?'environment':'user';faces=null;start();return}
    if(id==='camgal'){q('camfv').click();return}
    if(id==='camnofx'){setFx('none');return}
    if(id==='camsave'){let s=camSaved();s=s.includes(C.fx)?s.filter(x=>x!==C.fx):s.concat(C.fx);try{localStorage.setItem('rk_fx',JSON.stringify(s))}catch(_){}b.textContent=s.includes(C.fx)?'\u2605':'\u2606';return}
    if(a==='pclose'){panel(null);return}
    if(a==='mpick'){q('camfa').click();return}
    if(a==='mdel'){C.music=null;top2();panel('mus');return}
    if(a==='play'){const m=C.music;if(m.pre&&!m.pre.paused){m.pre.pause();return}m.pre=m.pre||new Audio(m.url);m.pre.currentTime=m.start||0;m.pre.play().catch(()=>toast('Could not play the song'));setTimeout(()=>m.pre.pause(),8000);return}
    if(a==='gimg'){q('camfg').click();return}
    if(a==='gblur'){panel(null);gsOn(null);return}
    if(a==='goff'){C.gs=null;q('cs-gs').classList.remove('on');panel(null);return}
    if(a==='mir'){C.mirror=!C.mirror;panel('set');return}
    if(a==='grd'){C.grid=!C.grid;top2();panel('set');return}
    if(a==='mic'){C.mic=!C.mic;panel('set');return}
  });
  ov.addEventListener('input',e=>{
    if(e.target.id==='camstr')C.str=e.target.value/100;
    if(e.target.dataset.a==='start'){C.music.start=+e.target.value;e.target.parentNode.querySelector('b').textContent=e.target.value+'s'}
  });
  ov.addEventListener('change',e=>{
    const id=e.target.id,f=e.target.files&&e.target.files[0];if(!f)return;e.target.value='';
    if(id==='camfa'){if(f.size>15*1048576){toast('The song must be smaller than 15 MB');return}if(C.music){try{C.music.pre&&C.music.pre.pause()}catch(_){}}const m={name:f.name||'My song',url:URL.createObjectURL(f),start:0,dur:0};C.music=m;const a=new Audio(m.url);a.onloadedmetadata=()=>{m.dur=a.duration||0;if(alive&&q('campan').dataset.k==='mus')panel('mus')};top2();panel('mus')}
    if(id==='camfg'){const im=new Image();im.onload=()=>{panel(null);gsOn(im)};im.onerror=()=>toast('Could not open the photo');im.src=URL.createObjectURL(f)}
    if(id==='camfv'){const big=f.size>cmpLim();close();mem.cm='clip';if(big){mem.big=f;mem.vurl=mem.vfile=null;render(true)}else setVid(f,()=>render(true))}
  });
  C.str=C.str==null?1:C.str;q('camstr').value=C.str*100;
  top2();wheel();setFx(C.fx);frame();await start();
}
{const st=document.createElement('style');st.textContent=`
#cam{position:fixed;inset:0;z-index:8000;background:#000;color:#fff;display:flex;flex-direction:column;user-select:none}
#camstage{position:relative;flex:1;min-height:0;margin-top:env(safe-area-inset-top,0px);border-radius:22px;overflow:hidden;background:#0a0a0a}
#camc{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#cam button{border:0;background:transparent;color:#fff;padding:0;font:inherit}#cam svg{width:26px;height:26px}
#camtop{position:absolute;top:10px;left:10px;right:10px;display:flex;justify-content:space-between;align-items:center}
#camtop button{width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.38);display:grid;place-items:center;font-size:18px;font-weight:800;position:relative}#camtop button.on{background:#fff;color:#000}#camtmr i{position:absolute;bottom:-2px;right:0;font-size:10px;font-style:normal;font-weight:800}.camtr{display:flex;gap:8px}
#cam #camaud{position:absolute;top:62px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.45);border-radius:20px;padding:8px 14px;font-size:13px;font-weight:700;white-space:nowrap}
#camside{position:absolute;left:6px;top:22%;display:grid;gap:8px}#camside button{display:grid;justify-items:center;width:62px;gap:2px;filter:drop-shadow(0 1px 3px #000)}#camside small{font-size:10px;font-weight:700}#camside button.on{color:#2dd4bf}#camlenb{width:28px;height:28px;border-radius:50%;border:2px dashed #fff;display:grid;place-items:center;font-size:11px}
#camstr{position:absolute;right:-62px;top:40%;width:170px;transform:rotate(-90deg);accent-color:#fff}
#camwheel{position:absolute;left:0;right:0;bottom:14px;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:center;height:86px}#camwheel::-webkit-scrollbar{display:none}#camwheel b{flex:0 0 calc(50% - 44px)}
#cam #camwheel button{flex:none;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.22);font-size:26px;scroll-snap-align:center}#cam #camwheel button.on{background:rgba(255,255,255,.92)}
#cam #camrec{position:absolute;left:50%;bottom:17px;transform:translateX(-50%);width:80px;height:80px;border-radius:50%;pointer-events:none}#camrec svg{position:absolute;inset:0;width:80px!important;height:80px!important;transform:rotate(-90deg)}#camrec circle{fill:none;stroke:#fff;stroke-width:7}#camring{stroke-dasharray:289}
#cam.going #camrec{pointer-events:auto}#cam.going #camrec circle{stroke:#ff3b3b;stroke-dashoffset:289}#camrec i{display:none}#cam.going #camrec i{display:block;width:26px;height:26px;border-radius:7px;background:#ff3b3b;margin:27px}
#cam.going #camwheel,#cam.going #camside,#cam.going #camaud,#cam.going #camtop,#cam.going #cambot,#cam.going #camstr{visibility:hidden}
#cambot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px max(12px,env(safe-area-inset-bottom,0px))}#cambot>button{width:44px;height:44px;flex:none;border-radius:12px;background:rgba(255,255,255,.14)!important;display:grid;place-items:center;font-size:22px}
#camname{flex:1;min-width:0;display:flex;justify-content:center;align-items:center;gap:6px}#camname:not(:empty){background:rgba(255,255,255,.14);border-radius:20px;height:40px}#camname span{flex:1;text-align:center;font-size:13px;font-weight:700}#camname button{width:36px;height:36px;font-size:16px}
#camcount{position:absolute;inset:0;display:grid;place-items:center;font-size:120px;font-weight:900;text-shadow:0 4px 20px #000;pointer-events:none}#camcount[hidden],#camfill[hidden],#camgrid[hidden]{display:none}
#camtime{position:absolute;top:16px;left:50%;transform:translateX(-50%);background:#ff3b3b;border-radius:14px;padding:4px 12px;font-weight:800;font-size:13px}
#cammsg{position:absolute;top:110px;left:20px;right:20px;text-align:center;font-weight:800;text-shadow:0 1px 6px #000;pointer-events:none}
#camgrid{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent calc(33.3% - 1px),rgba(255,255,255,.35) 33.3%,transparent calc(33.3% + 1px),transparent calc(66.6% - 1px),rgba(255,255,255,.35) 66.6%,transparent calc(66.6% + 1px)),linear-gradient(transparent calc(33.3% - 1px),rgba(255,255,255,.35) 33.3%,transparent calc(33.3% + 1px),transparent calc(66.6% - 1px),rgba(255,255,255,.35) 66.6%,transparent calc(66.6% + 1px))}
#camfill{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 90px 40px rgba(255,248,230,.95)}
#campan{position:absolute;left:0;right:0;bottom:0;max-height:52%;overflow-y:auto;background:#151a21;border-radius:22px 22px 0 0;padding:6px 14px max(16px,env(safe-area-inset-bottom,0px));display:grid;gap:10px;align-content:start;z-index:3}#campan[hidden]{display:none}
#cam .camgrab{width:44px;height:5px;border-radius:3px;background:#556;justify-self:center;margin:4px 0}#campan h3{font-size:15px;margin:0}
.camtabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}#cam .camtabs button{flex:none;padding:7px 14px;border-radius:14px;font-size:13px;font-weight:700;color:#9aa4b2}#cam .camtabs button.on{background:#fff;color:#000}
.camgridfx{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#cam .camgridfx button{display:grid;justify-items:center;gap:4px;padding:10px 4px;border-radius:14px;background:rgba(255,255,255,.07);border:2px solid transparent}#cam .camgridfx button.on{border-color:#2dd4bf}.camgridfx i{font-style:normal;font-size:30px}.camgridfx small{font-size:11px}
#cam .camwide,#cam .camrow button{padding:11px 12px;border-radius:14px;background:rgba(255,255,255,.1);font-weight:700;font-size:13px}.camrow{display:flex;gap:8px;align-items:center}.camrow button{flex:1}.camrow span{flex:2;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:12px}#cam .camrow button.on{background:#14b8a6}
.camsl{display:grid;gap:4px;font-size:12px}.camnote{font-size:11px;color:#9aa4b2;grid-column:1/-1}
`;document.head.appendChild(st)}

/* ---------- RK_PRV: private account (connect requests + server-locked posts) ---------- */
let prvSubs={},pubList=[],prvList={},reqUnsub=null,prvMoving=false;
const cOf=id=>((S.posts.find(x=>x.id===id)||{})._c)||'posts';
const myCol=()=>uset(S.uid).priv?'pposts':'posts';
function prvMerge(){
  const m=new Map();Object.values(extraList).concat([storyList]).forEach(l=>l.forEach(p=>m.set(p.id,p)));mineList.forEach(p=>m.set(p.id,p));pubList.forEach(p=>m.set(p.id,p));
  Object.values(prvList).forEach(l=>l.forEach(p=>m.set(p.id,p)));
  stSplit([...m.values()].sort((a,b)=>ms(b.createdAt)-ms(a.createdAt)));
  S.posts.forEach(p=>ensureMeta(p.id));rr();
}
function prvStop(){Object.values(prvSubs).forEach(u=>u());prvSubs={};prvList={};pubList=[];liteReset();if(reqUnsub)reqUnsub();reqUnsub=null}
function prvSync(){
  if(!S.uid)return;
  const want=new Set([S.uid]);Object.keys(S.following).forEach(id=>{if(uset(id).priv)want.add(id)});
  Object.keys(prvSubs).forEach(id=>{if(!want.has(id)){prvSubs[id]();delete prvSubs[id];delete prvList[id];prvMerge()}});
  want.forEach(id=>{if(prvSubs[id])return;
    prvSubs[id]=onSnapshot(query(collection(db,'pposts'),where('authorId','==',id)),s=>{prvList[id]=s.docs.map(d=>({id:d.id,...d.data({serverTimestamps:'estimate'}),_c:'pposts'}));prvMerge()},()=>{delete prvSubs[id]})});
  if(!reqUnsub)reqUnsub=onSnapshot(collection(db,'users',S.uid,'requests'),s=>{S.reqs=s.docs.map(d=>({id:d.id,...d.data()}));rr()},()=>{});
  /* which private people have I already asked? */
  Object.keys(S.users).forEach(id=>{if(id===S.uid||!uset(id).priv||S.following[id]||id in S.asked)return;S.asked[id]=1;
    getDoc(doc(db,'users',id,'requests',S.uid)).then(d=>{if(d.exists()){S.requested[id]=true;rr()}}).catch(()=>{})});
  if(uset(S.uid).priv)prvMove(true,true);
}
const fbl=id=>S.following[id]?'Connected':S.requested[id]?'Requested':'+ Connect';
async function reqToggle(id){
  const r=doc(db,'users',id,'requests',S.uid),had=!!S.requested[id];
  try{
    if(had){await deleteDoc(r);delete S.requested[id];toast('Request withdrawn')}
    else{await setDoc(r,{at:Date.now()});S.requested[id]=true;notify(id,'freq');toast('Request sent. Wait for approval')}
  }catch(e){toast(errMsg(e))}
  render(true);
}
async function reqAnswer(rid,ok){
  try{
    const b=writeBatch(db);
    if(ok){b.set(doc(db,'users',S.uid,'followers',rid),{at:serverTimestamp()});b.set(doc(db,'users',rid,'following',S.uid),{at:serverTimestamp()})}
    b.delete(doc(db,'users',S.uid,'requests',rid));await b.commit();toast(ok?'Approved':'Declined');
  }catch(e){toast(errMsg(e))}
}
/* move my old posts into (or out of) the locked collection */
async function prvMove(toPriv,quiet){
  if(prvMoving)return;prvMoving=true;const from=toPriv?'posts':'pposts',to=toPriv?'pposts':'posts';
  try{
    const q=await getDocs(query(collection(db,from),where('authorId','==',S.uid)));
    for(const d of q.docs){await setDoc(doc(db,to,d.id),d.data());await deleteDoc(d.ref)}
    if(!quiet&&q.docs.length)toast(q.docs.length+(toPriv?' posts locked':' posts are now open to everyone'));
  }catch(e){if(!quiet)toast('The private lock is not active yet (Rules need to be published)')}
  prvMoving=false;
}
function reqRows(){
  const l=S.reqs||[];if(!l.length)return '';
  return `<div class="zsec">Connect requests (${l.length})</div>`+l.map(r=>{const u=user(r.id);return `<div class="row">${avatar(u,40)}<div class="grow"><b>${esc(u.name)}</b><small>@${esc(u.handle)}</small></div><button class="cbtn" data-req="1:${r.id}">Manzoor</button><button class="cbtn on" data-req="0:${r.id}">No</button></div>`}).join('');
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-req]');if(b){const [ok,id]=b.dataset.req.split(':');reqAnswer(id,ok==='1');return}
  if(e.target.closest('[data-reqopen]')){mem.nf=true;render(true);return}
  if(e.target.closest('[data-zt="priv"]'))setTimeout(()=>{const on=!!uset(S.uid).priv;prvMove(on,false);prvSync()},800);
},true);

/* ---------- RK_STORY: stories that stay for 26 hours ---------- */
const ST_MS=26*36e5,ST_DAY=10,ST_SEC=30;
const stLive=p=>Date.now()-ms(p.createdAt)<ST_MS;
const stGone=new Set();
function stSplit(all){
  S.posts=all.filter(p=>p.kind!=='story');
  const st=all.filter(p=>p.kind==='story');
  S.stories=st.filter(stLive);
  st.filter(p=>p.authorId===S.uid&&!stLive(p)&&!stGone.has(p.id)).forEach(p=>{stGone.add(p.id);deleteDoc(doc(db,p._c||'posts',p.id)).catch(()=>{})});
}
const stSeen=()=>{try{return JSON.parse(localStorage.getItem('rk.seen')||'{}')}catch(_){return {}}};
function stMark(p){try{const o=stSeen(),t=Date.now();Object.keys(o).forEach(k=>{if(t-o[k]>ST_MS)delete o[k]});o[p.id]=t;localStorage.setItem('rk.seen',JSON.stringify(o))}catch(_){}}
const stOf=id=>(S.stories||[]).filter(p=>p.authorId===id&&stLive(p)&&visible(p)).sort((a,b)=>ms(a.createdAt)-ms(b.createdAt));
const stPeople=()=>[...new Set((S.stories||[]).map(p=>p.authorId))].filter(id=>id!==S.uid&&S.following[id]&&stOf(id).length);
const stCover=p=>okImg(p.img)?p.img:okVid(p.vid)?esc(thumbOf(p.vid)):'';
function stStrip(){
  const seen=stSeen(),mine=stOf(S.uid);
  const tile=(id,list,name)=>{const c=stCover(list[list.length-1]),fresh=list.some(p=>!seen[p.id]);return `<button class="stile ${fresh?'new':''}${onCls({id})}" data-av="${id}" data-stv="${id}">${c?`<img alt="" src="${c}">`:''}<span>${esc(name)}</span></button>`};
  const ppl=stPeople().sort((a,b)=>stOf(a).every(p=>seen[p.id])-stOf(b).every(p=>seen[p.id]));
  return `<div class="stbar"><button class="stile add" data-stadd="1"><i>+</i><span>Your story</span></button>${mine.length?tile(S.uid,mine,'My story'):''}${ppl.map(id=>tile(id,stOf(id),user(id).handle)).join('')}</div>`;
}
function stPick(){
  if((S.stories||[]).filter(p=>p.authorId===S.uid).length>=ST_DAY){toast('At most '+ST_DAY+' stories at a time. Remove an old one');return}
  const i=document.createElement('input');i.type='file';i.accept='image/*,video/*';
  i.onchange=()=>{const f=i.files[0];if(f)stLoad(f)};i.click();
}
function stLoad(f){
  if(f.type.startsWith('image/')){shrink(f,u=>stCompose({img:u}));return}
  if(!f.type.startsWith('video/')){toast('Choose a photo or video');return}
  if(f.size<1000){toast('This video looks empty. Choose another one');return}
  if(f.size>40*1048576){toast('The video is bigger than 40 MB. Choose a smaller one');return}
  const url=URL.createObjectURL(f),v=document.createElement('video');v.preload='metadata';
  let done=false;const go=d=>{if(done)return;done=true;clearTimeout(tm);if(isFinite(d)&&d>ST_SEC+.9){URL.revokeObjectURL(url);toast('A story video can be up to '+ST_SEC+' seconds');return}stCompose({file:f,url})};
  const tm=setTimeout(()=>{done=true;URL.revokeObjectURL(url);toast('Could not open this video. Choose another one')},8000);
  v.onloadedmetadata=()=>go(v.duration);v.onerror=()=>{if(done)return;done=true;clearTimeout(tm);URL.revokeObjectURL(url);toast('Could not open this video. Choose another one')};v.src=url;
}
function stCompose(m){
  if(document.getElementById('stn'))return;
  const o=document.createElement('div');o.id='stn';o.className='stov';
  o.innerHTML=`<div class="sttop"><button id="stx" aria-label="Close">\u2715</button><b>New story</b></div><div class="stmid">${m.img?`<img alt="" src="${m.img}">`:`<video src="${m.url}" autoplay loop muted playsinline></video>`}</div><div class="stsong"><button id="stm">\u266b Add song</button><button id="stmx" hidden aria-label="Remove song">\u2715</button></div><div class="stbot"><input id="stt" maxlength="100" placeholder="Write something (optional)"><button id="sts">Post</button></div>`;
  document.body.appendChild(o);let busy=false,song=null;const au=new Audio();au.loop=true;
  const setSong=x=>{song=x;const v=o.querySelector('video');au.pause();if(x){au.src=x.url||x.local;au.play().catch(()=>{})}if(v)v.muted=true;o.querySelector('#stm').textContent=x?'\u266b '+x.name:'\u266b Add song';o.querySelector('#stmx').hidden=!x};
  const close=()=>{mem.stn=false;window.__stnx=null;au.pause();if(window.__stmx)window.__stmx();mem.stm=false;if(m.url)URL.revokeObjectURL(m.url);if(song&&song.local)URL.revokeObjectURL(song.local);o.remove()};
  o.querySelector('#stm').onclick=()=>{au.pause();sngOpen(x=>{if(x)setSong(x);else if(song)au.play().catch(()=>{})})};
  o.querySelector('#stmx').onclick=()=>setSong(null);
  window.__stnx=close;mem.stn=true;render(true);
  o.querySelector('#stx').onclick=()=>{close();render(true)};
  o.querySelector('#sts').onclick=async e=>{
    if(busy)return;busy=true;const b=e.currentTarget;b.disabled=true;b.textContent='Posting...';
    try{
      let d;
      if(m.img){if(m.img.length>930000)throw new Error('The photo is too heavy. Choose another one');d={img:m.img}}
      else{if(!CLOUD)throw new Error('Video setup is not finished yet');const r=await uploadVideo(m.file,p=>{b.textContent=p+'%'});if(!okVid(r.secure_url))throw new Error('Upload failed');d={vid:r.secure_url}}
      if(song){let url=song.url;if(!url){if(!CLOUD)throw new Error('Music setup is not finished yet');b.textContent='Song...';const r=await uploadVideo(song.file,()=>{});if(!okVid(r.secure_url))throw new Error('Upload failed');url=r.secure_url}d.aud=url;d.an=song.name.slice(0,60)}
      if(!o.isConnected)return;
      await addDoc(collection(db,myCol()),{...d,authorId:S.uid,cat:'Story',cap:o.querySelector('#stt').value.trim(),kind:'story',createdAt:serverTimestamp()});
      close();toast('Story posted \u2714 It stays for 26 hours');render(true);
    }catch(err){busy=false;b.disabled=false;b.textContent='Post';toast(errMsg(err))}
  };
}
function stView(id){
  if(document.getElementById('stv')||!stOf(id).length)return;
  const seen=stSeen(),people=id===S.uid?[id]:[id,...stPeople().filter(x=>x!==id&&stOf(x).some(p=>!seen[p.id]))];
  const au=new Audio();au.loop=true;let quiet=false;
  let pi=0,list=stOf(id),n=Math.max(0,list.findIndex(p=>!seen[p.id])),timer=null,cur=null;
  const o=document.createElement('div');o.id='stv';o.className='stov';document.body.appendChild(o);
  const close=()=>{clearTimeout(timer);au.pause();mem.stv=false;window.__stvx=null;o.remove()};
  const shut=()=>{close();render(true)};
  const next=()=>{if(n<list.length-1){n++;show()}else if(pi<people.length-1){pi++;list=stOf(people[pi]);n=0;list.length?show():shut()}else shut()};
  const prev=()=>{if(n>0)n--;else if(pi>0){pi--;list=stOf(people[pi]);n=0}list.length?show():shut()};
  function show(){
    clearTimeout(timer);au.pause();const p=list[n];if(!p){shut();return}cur=p;const hasSong=okVid(p.aud);
    const u=user(p.authorId),mine=p.authorId===S.uid;
    o.innerHTML=`<div class="stprog">${list.map((x,i)=>`<i class="${i<n?'full':i===n?'run':''}"><em></em></i>`).join('')}</div><div class="sttop">${avatar(u,34)}<b>${esc(u.handle)}<small>${ago(p.createdAt)}</small></b><button class="stdo" data-a="${mine?'del':'rep'}">${mine?'Remove':'Report'}</button>${!mine&&isBoss()?'<button class="stdo" data-a="del">Remove</button>':''}<button data-a="x" aria-label="Close">\u2715</button></div>
      <div class="stmid">${okImg(p.img)?`<img alt="Story" src="${p.img}">`:okVid(p.vid)?`<video src="${esc(vsrc(p.vid))}" autoplay playsinline></video>`:''}<button class="sthit l" data-a="prev" aria-label="Previous"></button><button class="sthit r" data-a="next" aria-label="Next"></button></div>${hasSong?`<div class="stsong"><span>\u266b ${esc(p.an||'Song')}</span><button data-a="snd" aria-label="Sound">${quiet?'\ud83d\udd07':'\ud83d\udd0a'}</button></div>`:''}${p.cap?`<div class="stcap">${esc(p.cap)}</div>`:''}`;
    stMark(p);
    const bar=o.querySelector('.stprog .run em'),v=o.querySelector('video');
    if(v){v.onended=next;v.onerror=()=>{timer=setTimeout(next,3000)};v.ontimeupdate=()=>{if(v.duration)bar.style.width=(v.currentTime/v.duration*100)+'%'};v.muted=hasSong||quiet;const pl=v.play();if(pl&&pl.catch)pl.catch(()=>{v.muted=true;v.play().catch(()=>{})})}
    else{const sec=hasSong?15:5;bar.style.animation='stfill '+sec+'s linear forwards';timer=setTimeout(next,sec*1000)}
    if(hasSong){au.src=p.aud;au.muted=quiet;au.play().catch(()=>{})}
  }
  o.onclick=async e=>{
    const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,p=cur;
    if(a==='snd'){quiet=!quiet;au.muted=quiet;const v=o.querySelector('video');if(v&&!okVid(p.aud))v.muted=quiet;b.textContent=quiet?'\ud83d\udd07':'\ud83d\udd0a';return}
    if(a==='x')shut();else if(a==='next')next();else if(a==='prev')prev();
    else{
      clearTimeout(timer);au.pause();const v=o.querySelector('video');if(v)v.pause();const bar=o.querySelector('.stprog .run em');bar.style.animationPlayState='paused';
      if(!b.dataset.sure){b.dataset.sure='1';b.textContent=a==='del'?'Really remove?':'Really report?';timer=setTimeout(show,4000);return}
      try{
        if(a==='del'){await deleteDoc(doc(db,p._c||'posts',p.id));S.stories=S.stories.filter(x=>x.id!==p.id);dropPost(p.id);toast('Story removed')}
        else{await addReport({reporterId:S.uid,type:'story',targetId:p.id,targetUserId:p.authorId,reason:'Story report',createdAt:serverTimestamp()});toast('Thanks. We will review this.')}
      }catch(err){toast(errMsg(err))}
      shut();
    }
  };
  window.__stvx=close;mem.stv=true;render(true);show();
}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-stadd]')){stPick();return}
  const b=e.target.closest('[data-stv]');if(b)stView(b.dataset.stv);
});
{const st=document.createElement('style');st.textContent=`
.stbar{display:flex;gap:8px;overflow-x:auto;padding:10px 12px 2px;scrollbar-width:none}
.stile{flex:none;position:relative;width:74px;height:104px;border-radius:14px;overflow:hidden;border:2px solid transparent;background:linear-gradient(160deg,#10212b,#14b8a6);color:#fff;padding:0}
.stile.new{border-color:#ff5a4f}
.stile img{width:100%;height:100%;object-fit:cover;display:block}
.stile span{position:absolute;left:0;right:0;bottom:0;padding:14px 4px 5px;font-size:11px;font-weight:700;line-height:1.2;background:linear-gradient(transparent,rgba(0,0,0,.75));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.stile.add{background:var(--soft,#eef5f4);color:var(--fg,#10212b);border:2px dashed #14b8a6}
.stile.add i{display:block;font-style:normal;font-size:30px;font-weight:700;color:#14b8a6;margin-bottom:18px}
.stile.add span{background:none}
.stov{position:fixed;inset:0;max-width:600px;margin:0 auto;z-index:7000;background:#000;color:#fff;display:flex;flex-direction:column}
.stov button{color:#fff;background:rgba(255,255,255,.16);border:0;border-radius:99px;min-width:38px;height:38px;padding:0 12px;font-weight:700}
.sttop{display:flex;align-items:center;gap:10px;padding:10px 12px}
.sttop b{flex:1;min-width:0;font-size:14px}
.sttop b small{display:block;font-weight:500;opacity:.7;font-size:11px}
.stmid{flex:1;min-height:0;position:relative;display:flex;align-items:center;justify-content:center}
.stmid img,.stmid video{max-width:100%;max-height:100%;width:100%;height:100%;object-fit:contain}
.stov button.sthit{position:absolute;top:0;bottom:0;height:auto;background:none;border-radius:0;-webkit-tap-highlight-color:transparent}
.sthit.l{left:0;width:35%}.sthit.r{right:0;width:65%}
.stcap{padding:12px 16px max(16px,env(safe-area-inset-bottom,0px));text-align:center;font-size:15px}
body:has(.stov) #ghf{display:none}
.stprog{display:flex;gap:4px;padding:8px 10px 0}
.stprog i{flex:1;height:3px;border-radius:3px;background:rgba(255,255,255,.3);overflow:hidden}
.stprog em{display:block;height:100%;width:0;background:#fff}
.stprog i.full em{width:100%}
@keyframes stfill{to{width:100%}}
.stbot{display:flex;gap:8px;padding:10px 12px max(12px,env(safe-area-inset-bottom,0px))}
.stbot input{flex:1;min-width:0;border-radius:99px;border:0;padding:0 16px;height:44px;background:#1c252d;color:#fff;font-size:15px}
.stov .stbot button{background:#ff5a4f;height:44px;padding:0 20px}
`;document.head.appendChild(st)}

/* ---------- RK_SONG: song list (only the owner adds songs; anyone can use a song from their own phone) ---------- */
const sngRef=()=>doc(db,'config','sounds');
async function sngLoad(){const d=await getDoc(sngRef());const l=d.exists()&&d.data().list;return Array.isArray(l)?l.filter(x=>x&&okVid(x.url)):[]}
function sngOpen(done){
  if(document.getElementById('stm2'))return;
  const owner=typeof isAdmin==='function'&&isAdmin(),au=new Audio();
  let list=null,tab='all',q='',playing='',adding=null,busy=false,err='';
  const o=document.createElement('div');o.id='stm2';o.className='sngov';document.body.appendChild(o);
  const close=x=>{au.pause();mem.stm=false;window.__stmx=null;o.remove();done(x||null)};
  const fav=()=>uset(S.uid).sfav||[];
  const pickFile=cb=>{const i=document.createElement('input');i.type='file';i.accept='audio/*';i.onchange=()=>{const f=i.files[0];if(!f)return;if(f.size>15*1048576){toast('Choose a song smaller than 15 MB');return}cb(f,f.name.replace(/\.[A-Za-z0-9]+$/,'').slice(0,60))};i.click()};
  o.innerHTML=`<div class="sngbox"><div class="sngtop"><input id="sngq" type="search" placeholder="Search songs" aria-label="Search songs"><button data-a="x" aria-label="Close">\u2715</button></div><div class="sngtabs"><button data-a="all" class="on">All songs</button><button data-a="saved">Saved</button><button data-a="phone">From phone</button>${owner?'<button data-a="add">+ Add (owner)</button>':''}</div><div class="snglist" id="sngl"></div></div>`;
  const box=o.querySelector('#sngl');
  function draw(){
    o.querySelectorAll('.sngtabs [data-a=all],.sngtabs [data-a=saved]').forEach(b=>b.classList.toggle('on',b.dataset.a===tab));
    if(adding){box.innerHTML=`<div class="sngform"><input id="sngn" maxlength="60" value="${esc(adding.name).replace(/"/g,'&quot;')}" placeholder="Song name"><input id="sngb" maxlength="40" placeholder="Singer / creator"><label><input type="checkbox" id="sngok"> This is my own song or I have permission to add it to the app</label><button data-a="save">Add to list</button><button data-a="cancel">Cancel</button></div>`;return}
    if(err){box.innerHTML=`<p class="sngnote">${esc(err)}</p>`;return}
    if(!list){box.innerHTML='<p class="sngnote">Loading songs...</p>';return}
    const f=fav(),show=list.filter(x=>(tab==='all'||f.includes(x.id))&&(x.name+' '+(x.by||'')).toLowerCase().includes(q));
    box.innerHTML=show.length?show.map(x=>`<div class="sngrow ${playing===x.id?'on':''}"><button class="sngplay" data-a="play" data-i="${esc(x.id)}"><i>${playing===x.id?'\u275a\u275a':'\u25b6'}</i><span><b>${esc(x.name)}</b><small>${esc(x.by||'')}</small></span></button><button data-a="fav" data-i="${esc(x.id)}" aria-label="Save">${f.includes(x.id)?'\u2605':'\u2606'}</button>${owner?`<button data-a="del" data-i="${esc(x.id)}" aria-label="Remove">\ud83d\uddd1</button>`:''}${playing===x.id?`<button class="snguse" data-a="use" data-i="${esc(x.id)}" aria-label="Choose">\u2192</button>`:''}</div>`).join(''):`<p class="sngnote">${tab==='saved'?'No songs saved.':q?'No such song found.':'The list is empty. Tap “From phone” to add your own song.'}</p>`;
  }
  o.querySelector('#sngq').oninput=e=>{q=e.target.value.trim().toLowerCase();adding=null;draw()};
  o.onclick=async e=>{
    const b=e.target.closest('[data-a]');if(!b){if(e.target===o)close();return}
    const a=b.dataset.a,x=(list||[]).find(y=>y.id===b.dataset.i);
    if(a==='x')close();
    else if(a==='all'||a==='saved'){tab=a;adding=null;draw()}
    else if(a==='phone')pickFile((file,name)=>close({file,name,local:URL.createObjectURL(file)}));
    else if(a==='add')pickFile((file,name)=>{au.pause();playing='';adding={file,name};draw()});
    else if(a==='cancel'){adding=null;draw()}
    else if(a==='play'&&x){if(playing===x.id){au.pause();playing=''}else{au.src=x.url;au.play().catch(()=>toast('Could not play the song'));playing=x.id}draw()}
    else if(a==='use'&&x)close({url:x.url,name:x.name});
    else if(a==='fav'&&x){const f=fav(),nf=f.includes(x.id)?f.filter(i=>i!==x.id):f.concat(x.id);S.me=Object.assign({},S.me);S.me.set=Object.assign({},S.me.set,{sfav:nf});if(S.users[S.uid])S.users[S.uid]=S.me;draw();setDoc(doc(db,'users',S.uid),{set:S.me.set},{merge:true}).catch(er=>toast(errMsg(er)))}
    else if(a==='del'&&x){if(!b.dataset.sure){b.dataset.sure='1';b.textContent='Sure?';return}try{const l=(await sngLoad()).filter(y=>y.id!==x.id);await setDoc(sngRef(),{list:l});list=l;au.pause();playing='';draw()}catch(er){toast(errMsg(er))}}
    else if(a==='save'&&adding&&!busy){
      const name=o.querySelector('#sngn').value.trim(),by=o.querySelector('#sngb').value.trim();
      if(!name){toast('Write the song name');return}
      if(!o.querySelector('#sngok').checked){toast('Tick the permission box first');return}
      busy=true;b.textContent='Adding...';
      try{if(!CLOUD)throw new Error('Music setup is not finished yet');const r=await uploadVideo(adding.file,()=>{});if(!okVid(r.secure_url))throw new Error('Upload failed');
        const l=await sngLoad();l.unshift({id:Date.now().toString(36),name,by,url:r.secure_url});await setDoc(sngRef(),{list:l.slice(0,300)});list=l;adding=null;toast('Song added to the list \u2714')}catch(er){b.textContent='Add to list';toast(errMsg(er))}
      busy=false;if(!adding)draw();
    }
  };
  window.__stmx=()=>close();mem.stm=true;render(true);draw();
  sngLoad().then(l=>{list=l;draw()}).catch(er=>{err=errMsg(er);draw()});
}
{const st=document.createElement('style');st.textContent=`
body:has(.sngov) #ghf{display:none}
.stsong{display:flex;gap:8px;align-items:center;justify-content:center;padding:8px 12px 0;font-size:13px}
.stsong button,.stsong span{max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sngov{position:fixed;inset:0;max-width:600px;margin:0 auto;z-index:7500;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;color:#fff}
.sngbox{width:100%;height:75%;background:#10212b;border-radius:20px 20px 0 0;display:flex;flex-direction:column;padding:12px 12px max(12px,env(safe-area-inset-bottom,0px));box-sizing:border-box}
.sngov button{background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:99px;min-height:36px;padding:0 12px;font-weight:700}
.sngov input[type=search],.sngform input:not([type=checkbox]){flex:1;min-width:0;height:42px;border-radius:12px;border:0;padding:0 14px;background:#1d333f;color:#fff;font-size:15px}
.sngtop{display:flex;gap:8px;align-items:center}
.sngtabs{display:flex;gap:6px;overflow-x:auto;padding:10px 0;flex:none}
.sngtabs button{flex:none;font-size:12px}
.sngov .sngtabs button.on{background:#14b8a6}
.snglist{flex:1;overflow-y:auto}
.sngrow{display:flex;align-items:center;gap:6px;padding:4px;border-radius:14px}
.sngrow.on{background:rgba(20,184,166,.18)}
.sngov button.sngplay{flex:1;min-width:0;display:flex;align-items:center;gap:10px;background:none;text-align:left;padding:6px 2px;border-radius:12px}
.sngplay i{flex:none;width:42px;height:42px;border-radius:12px;background:#14b8a6;display:grid;place-items:center;font-style:normal}
.sngplay span{min-width:0}.sngplay b,.sngplay small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sngplay small{opacity:.65;font-weight:500}
.sngov button.snguse{background:#ff5a4f;font-size:18px}
.sngnote{text-align:center;opacity:.7;padding:30px 10px}
.sngform{display:flex;flex-direction:column;gap:10px}.sngform input:not([type=checkbox]){flex:none}.sngform label{font-size:13px;display:flex;gap:8px}
`;document.head.appendChild(st)}

/* ---------- RK_CMT: comment controls (turn off, delete, pin, report) ---------- */
async function cmAct(a,cid){
  const pid=mem.cpost,p=S.posts.find(x=>x.id===pid);if(!pid||!p)return;
  const save=patch=>setDoc(doc(db,cOf(pid),pid),patch,{merge:true});
  try{
    if(a==='tog'){const v=!p.nocm;await save({nocm:v});p.nocm=v;toast(v?'Comments turned off':'Comments turned on')}
    else if(a==='pin'){const v=p.pin===cid?'':cid;await save({pin:v});p.pin=v;mem.cmo=null;toast(v?'Comment pinned':'Unpinned')}
    else if(a==='del'){
      if(mem.cmsure!==cid){mem.cmsure=cid;render(true);return}
      await deleteDoc(doc(db,'posts',pid,'comments',cid));mem.cmts=mem.cmts.filter(c=>c.id!==cid);mem.cmo=mem.cmsure=null;toast('Comment deleted');
    }else if(a==='rep'){
      const c=mem.cmts.find(x=>x.id===cid);if(!c)return;
      await addReport({reporterId:S.uid,type:'comment',targetId:pid+'/'+cid,targetUserId:c.authorId||'',reason:(c.text||'').slice(0,200),createdAt:serverTimestamp()});mem.cmo=null;toast('Thanks. We will review this.');
    }
  }catch(e){toast(e.code==='permission-denied'?'Not done yet (new Rules need to be published)':errMsg(e))}
  render(true);
}
app.addEventListener('click',e=>{
  const o=e.target.closest('[data-cmo]');if(o){mem.cmo=mem.cmo===o.dataset.cmo?null:o.dataset.cmo;mem.cmsure=null;render(true);return}
  const b=e.target.closest('[data-cact]');if(b){const i=b.dataset.cact.indexOf(':');cmAct(b.dataset.cact.slice(0,i),b.dataset.cact.slice(i+1))}
});
{const st=document.createElement('style');st.textContent=`
.cmline{display:flex;gap:8px;align-items:flex-start}.cmline>div{flex:1;min-width:0;overflow-wrap:anywhere}
.cmdot{background:none;border:0;color:inherit;font-size:18px;min-width:36px;height:30px}
.cmpin{font-size:11px;font-weight:800;color:#12a594}
.cmacts{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
.cmacts button,.cmtog{border:1px solid var(--line,#d5e2e0);background:var(--soft,#eef5f4);color:inherit;border-radius:99px;padding:7px 14px;font-weight:700;font-size:12px}
`;document.head.appendChild(st)}

/* ---------- RK_SHARE: share sheet, post card in chat, chat header actions ---------- */
function xov(cls,html,onclick){
  if(window.__xovx){window.__xovx()}
  const o=document.createElement('div');o.id='xov';o.className='xov '+cls;o.innerHTML=html;document.body.appendChild(o);
  const close=()=>{mem.xov=false;window.__xovx=null;o.querySelectorAll('video').forEach(v=>v.pause());o.remove()};
  const shut=()=>{close();render(true)};
  o.onclick=e=>{if(e.target===o||e.target.closest('[data-x]')){shut();return}onclick&&onclick(e,o,close,shut)};
  window.__xovx=close;mem.xov=true;render(true);return o;
}
const PC={},pcBusy=new Set();
const postFind=id=>(S.posts||[]).find(p=>p.id===id)||PC[id];
async function postGet(id){
  const f=postFind(id);if(f!==undefined)return f;
  for(const c of ['posts','pposts']){
    try{const d=await getDoc(doc(db,c,id));if(d.exists()){PC[id]={id,_c:c,...d.data()};return PC[id]}}catch(_){}
  }
  return PC[id]=null;
}
const postThumb=p=>okImg(p.img)?p.img:okVid(p.vid)?esc(thumbOf(p.vid)):'';
const postOk=p=>p&&p.kind!=='story'&&!(S.blocked||{})[p.authorId];
function pcard(x){
  const p=postFind(x.pid),mine=x.senderId===S.uid?'me':'them';
  if(p===undefined&&!pcBusy.has(x.pid)){pcBusy.add(x.pid);postGet(x.pid).then(()=>{pcBusy.delete(x.pid);thrPaint()})}
  if(!postOk(p))return `<div class="shcard ${mine} gone">${p===undefined?'Loading post...':'This post can no longer be shown'}</div>`;
  const u=user(p.authorId),th=postThumb(p);
  return `<button type="button" class="shcard ${mine}" data-popen="${esc(p.id)}"><span class="pchead">${avatar(u,24)}<b>${esc(u.handle)}</b></span><span class="pcimg">${th?`<img alt="" src="${th}">`:''}${p.vid?'<i>\u25b6</i>':''}</span>${p.cap?`<small>${esc(String(p.cap).slice(0,60))}</small>`:''}</button>`;
}
function thrHTML(u,msgs){
  const top=`<div class="thinfo">${avatar(u,76)}<b>${esc(u.name)}</b><small>@${esc(u.handle)}</small><div class="thacts"><button type="button" data-th-prof="${u.id}"><i>\ud83d\udc64</i>Profile</button><button type="button" data-th-safe="1"><i>\ud83d\udee1\ufe0f</i>Safety tips</button><button type="button" data-th-block="${u.id}"><i>\ud83d\udeab</i>Block</button></div></div>`;
  return top+(msgs.length?msgs.map(x=>x.pid?pcard(x):`<div class="bub ${x.senderId===S.uid?'me':'them'}">${esc(x.text)}</div>`).join(''):`<div class="empty">Say hi to ${esc(u.name.split(' ')[0])} \ud83d\udc4b</div>`);
}
/* only the message list is repainted, so the keyboard stays open and new messages still show */
function thrPaint(){
  if(!mem.thread)return;const box=document.getElementById('msgs');if(!box){rr();return}
  box.innerHTML=thrHTML(user(mem.thread),mem.msgs||[]);
  const down=()=>{box.scrollTop=box.scrollHeight;const l=box.lastElementChild;if(l&&(mem.msgs||[]).length&&box.scrollHeight<=box.clientHeight+2)l.scrollIntoView({block:'nearest'})};
  down();box.querySelectorAll('img').forEach(i=>{if(!i.complete)i.onload=down});
}
async function postShow(id){
  const p=await postGet(id);
  if(!postOk(p)){toast('This post can no longer be shown');return}
  const u=user(p.authorId);
  xov('pview',`<div class="xtop"><button data-x aria-label="Close">\u2715</button>${avatar(u,34)}<b>${esc(u.handle)}</b></div><div class="xmid">${okImg(p.img)?`<img alt="Post" src="${p.img}">`:okVid(p.vid)?`<video src="${esc(vsrc(p.vid))}" controls autoplay playsinline></video>`:''}</div>${p.cap?`<div class="xcap">${esc(p.cap)}</div>`:''}`);
}
async function shareOpen(id){
  if(S.uid)await loadAll();
  const p=postFind(id);if(!p)return;
  const priv=p._c==='pposts',link=appURL()+'?p='+encodeURIComponent(id),text='See this on Relsh Klik: '+link;
  const rank=u=>{const c=(S.chats||[]).find(c=>(c.members||[]).includes(u.id));return c?ms(c.updatedAt):0};
  const people=otherUsers().filter(u=>!(S.blocked||{})[u.id]&&uset(u.id).msgw!=='none').sort((a,b)=>rank(b)-rank(a));
  const opt=(k,ico,name,col)=>`<button type="button" data-o="${k}"><i style="background:${col}">${ico}</i><span>${name}</span></button>`;
  const out=priv?'':(p.kind==='long'?'':opt('story','\u2795','Story','#14b8a6'))+opt('wa','\ud83d\udcac','WhatsApp','#1f9d55')+opt('sms','\u2709\ufe0f','SMS','#3461c9')+opt('fb','<b>f</b>','Facebook','#2a5db0')+opt('copy','\ud83d\udd17','Copy link','#6b7a86')+(navigator.share?opt('more','\u22ef','More','#10212b'):'');
  const o=xov('shs',`<div class="shbox"><div class="shtop"><input type="search" id="shq" placeholder="Search" aria-label="Search people"><button data-x aria-label="Close">\u2715</button></div><div class="shgrid">${people.length?people.map(u=>`<button type="button" class="shp" data-u="${u.id}" data-k="${esc((u.name+' '+u.handle).toLowerCase()).replace(/"/g,'&quot;')}">${avatar(u,66)}<span>${esc(u.name)}</span></button>`).join(''):'<p class="sngnote">No one else has joined yet.</p>'}</div><div class="shsend" hidden><input id="shmsg" maxlength="200" placeholder="Write a message (optional)"><button type="button" data-send="1">Send</button></div><div class="shstory" hidden>${postThumb(p)?`<img alt="" src="${postThumb(p)}">`:''}<span>Add this post to your story?</span><button type="button" class="no" data-sno="1">Cancel</button><button type="button" data-syes="1">Add to story</button></div><div class="shrow">${out||'<span class="small">Private posts can only be sent in chat.</span>'}</div></div>`,async(e,o,close,shut)=>{
    const who=e.target.closest('[data-u]');
    if(who){
      who.classList.toggle('sent');const n=o.querySelectorAll('.shp.sent').length;
      o.querySelector('.shsend').hidden=!n;o.querySelector('.shrow').hidden=!!n;o.querySelector('[data-send]').textContent=n>1?'Send ('+n+')':'Send';
      return;
    }
    const sb=e.target.closest('[data-send]');
    if(sb){
      if(sb.disabled)return;sb.disabled=true;sb.textContent='Sending...';
      const note=o.querySelector('#shmsg').value.trim();let ok=0,err=null;
      for(const el of o.querySelectorAll('.shp.sent')){
        const uid=el.dataset.u,cid=chatId(S.uid,uid),msgs=collection(db,'chats',cid,'messages');
        try{await Promise.all([setDoc(doc(db,'chats',cid),{members:[S.uid,uid],last:(note||'\ud83d\udcce Sent a post').slice(0,60),updatedAt:serverTimestamp()},{merge:true}),
          addDoc(msgs,{senderId:S.uid,pid:id,text:'\ud83d\udcce Post',createdAt:serverTimestamp()}),
          note?addDoc(msgs,{senderId:S.uid,text:note,createdAt:serverTimestamp()}):null]);ok++;el.classList.remove('sent')}catch(er){err=er}
      }
      if(err){sb.disabled=false;sb.textContent='Send again';toast(errMsg(err))}else{toast(ok>1?ok+' people received it \u2714':'Sent \u2714');shut()}
      return;
    }
    const st=o.querySelector('.shstory');
    if(e.target.closest('[data-sno]')){st.hidden=true;o.querySelector('.shrow').hidden=false;return}
    const yes=e.target.closest('[data-syes]');
    if(yes){
      if(yes.disabled)return;yes.disabled=true;yes.textContent='Posting...';
      const d=okImg(p.img)?{img:p.img}:{vid:p.vid};
      try{await addDoc(collection(db,myCol()),{...d,authorId:S.uid,cat:'Story',cap:p.authorId===S.uid?String(p.cap||'').slice(0,100):'@'+user(p.authorId).handle+' ’s post',kind:'story',createdAt:serverTimestamp()});toast('Story posted \u2714');shut()}catch(er){yes.disabled=false;yes.textContent='Add to story';toast(errMsg(er))}
      return;
    }
    const b=e.target.closest('[data-o]');if(!b)return;const k=b.dataset.o;
    if(k==='wa')window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener');
    else if(k==='fb')window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link),'_blank','noopener');
    else if(k==='sms')location.href='sms:?body='+encodeURIComponent(text);
    else if(k==='more')navigator.share({text,url:link}).catch(()=>{});
    else if(k==='copy')navigator.clipboard.writeText(link).then(()=>toast('Link copied'),()=>toast('Could not copy the link'));
    else if(k==='story'){st.hidden=false;o.querySelector('.shrow').hidden=true}
  });
  o.querySelector('#shq').oninput=e=>{const q=e.target.value.trim().toLowerCase();o.querySelectorAll('.shp').forEach(x=>{x.hidden=!!q&&!x.dataset.k.includes(q)})};
}
async function profShow(uid){
  await Promise.all([authorPosts(uid),S.uid?uGet(uid).catch(()=>{}):0]);
  const u=user(uid),list=(S.posts||[]).filter(p=>p.authorId===uid&&visible(p));
  xov('prof',`<div class="xtop"><button data-x aria-label="Close">\u2715</button><b>@${esc(u.handle)}</b></div><div class="thinfo">${avatar(u,96)}<b>${esc(u.name)}</b>${u.bio?`<small>${esc(u.bio)}</small>`:''}<button type="button" class="cbtn solid" data-f="1">${fbl(uid)}</button></div><div class="pgrid">${list.length?list.map(p=>`<button type="button" data-p="${esc(p.id)}">${postThumb(p)?`<img alt="" src="${postThumb(p)}">`:''}</button>`).join(''):'<p class="sngnote">No posts yet.</p>'}</div>`,async(e,o)=>{
    const g=e.target.closest('[data-p]');if(g){postShow(g.dataset.p);return}
    const f=e.target.closest('[data-f]');if(f){await toggleFollow(uid);f.textContent=fbl(uid)}
  });
}
const safeShow=()=>xov('safe',`<div class="xtop"><button data-x aria-label="Close">\u2715</button><b>Safety tips</b></div><ul><li>Never send OTP, password or bank details to anyone.</li><li>Avoid people asking for money in the name of prizes or jobs.</li><li>Do not click unknown links.</li><li>If someone troubles you, Block and Report them.</li></ul>`);
document.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-shr]'))){e.preventDefault();shareOpen(b.dataset.shr);return}
  if((b=t.closest('[data-popen]'))){postShow(b.dataset.popen);return}
  if((b=t.closest('[data-th-prof]'))){profShow(b.dataset.thProf);return}
  if(t.closest('[data-th-safe]')){safeShow();return}
  if((b=t.closest('[data-th-block]'))){if(!b.dataset.sure){b.dataset.sure='1';b.innerHTML='<i>\ud83d\udeab</i>Really block?';return}blockUser(b.dataset.thBlock);return}
  if((b=t.closest('[data-emo]'))){const i=document.getElementById('cmi');if(i&&i.value.length<118)i.value+=b.dataset.emo}
});
/* a shared link (?p=id) opens that post after login */
{const pid=new URLSearchParams(location.search).get('p');if(pid&&/^[\w-]{1,60}$/.test(pid)){let n=0;const t=setInterval(()=>{if(S.uid&&S.me){clearInterval(t);setTimeout(()=>postShow(pid),1200)}else if(++n>600)clearInterval(t)},500)}}
{const st=document.createElement('style');st.textContent=`
body:has(#mf) #ghf,body:has(#mf) #gvf,body:has(.xov) #ghf,body:has(.xov) #gvf{display:none!important}
.wa{background:none;border:0;color:inherit;padding:0;cursor:pointer}
.thinfo{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;text-align:center;align-self:stretch;flex:none}
.thinfo .av{border-radius:50%}.thinfo small{opacity:.65}
.thacts{display:flex;gap:18px;margin-top:8px}
.thacts button{background:none;border:0;color:inherit;font-size:12px;font-weight:700;display:flex;flex-direction:column;align-items:center;gap:5px}
.thacts i{width:46px;height:46px;border-radius:50%;background:var(--soft,#eef5f4);display:grid;place-items:center;font-style:normal;font-size:20px}
.shcard{display:flex;flex-direction:column;width:200px;max-width:70%;border:1px solid var(--line,#d5e2e0);background:var(--soft,#eef5f4);color:inherit;border-radius:18px;overflow:hidden;padding:0;text-align:left;flex:none;margin:3px 0}
.shcard.me{align-self:flex-end;margin-left:auto}.shcard.them{align-self:flex-start;margin-right:auto}
.shcard.gone{padding:14px;font-size:13px;opacity:.7}
.pchead{display:flex;align-items:center;gap:6px;padding:8px;font-size:12px}
.pcimg{display:block;position:relative;aspect-ratio:3/4;background:#10212b}
.pcimg img{width:100%;height:100%;object-fit:cover;display:block}
.pcimg i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;color:#fff;font-size:34px;text-shadow:0 2px 8px #000}
.shcard small{padding:6px 10px;display:block}
.cmline .av{flex:none;border-radius:50%}
.cmemo{display:flex;justify-content:space-between;padding:6px 0}
.cmemo button{background:none;border:0;font-size:24px;padding:4px 2px}
.xov{position:fixed;inset:0;max-width:600px;margin:0 auto;z-index:6800;display:flex;flex-direction:column;background:var(--bg,#f3f9f8);color:var(--fg,#10212b);overflow-y:auto}
.xtop{display:flex;align-items:center;gap:10px;padding:10px 12px;flex:none}
.xtop button,.shtop button{width:38px;height:38px;flex:none;border-radius:50%;border:0;background:rgba(127,127,127,.2);color:inherit;font-weight:700}
.xov.pview{background:#000;color:#fff;overflow:hidden}
.xmid{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.xmid img,.xmid video{width:100%;height:100%;object-fit:contain}
.xcap{padding:12px 16px max(16px,env(safe-area-inset-bottom,0px))}
.xov.safe ul{padding:0 24px 0 36px;line-height:1.7}
.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:2px}
.pgrid button{aspect-ratio:1;border:0;padding:0;background:#10212b}.pgrid img{width:100%;height:100%;object-fit:cover;display:block}
.pgrid p{grid-column:1/-1}
.xov.shs{background:rgba(0,0,0,.5);justify-content:flex-end;overflow:hidden}
.shbox{height:72%;display:flex;flex-direction:column;background:var(--bg,#f3f9f8);border-radius:22px 22px 0 0;padding-top:12px}
.shtop{display:flex;gap:8px;padding:0 12px;align-items:center}
.shtop input{flex:1;min-width:0;height:44px;border:0;border-radius:14px;padding:0 16px;background:var(--soft,#e6efee);color:inherit;font-size:15px}
.shgrid{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:16px 6px;align-content:start;padding:14px 8px}
.shp{background:none;border:0;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0;position:relative}
.shp[hidden]{display:none}.shp .av{border-radius:50%}
.shp span{font-size:12px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.shp.sent::after{content:'\u2713';position:absolute;top:0;right:14px;width:24px;height:24px;border-radius:50%;background:#14b8a6;color:#fff;display:grid;place-items:center;font-weight:800}
.shrow{display:flex;gap:14px;overflow-x:auto;padding:12px 12px max(14px,env(safe-area-inset-bottom,0px));border-top:1px solid var(--line,#d5e2e0)}
.shrow button{flex:none;background:none;border:0;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;min-width:58px}
.shrow i{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:22px;color:#fff}
`;document.head.appendChild(st)}

/* ---------- RK_RPL: comment like and reply ---------- */
/* only the list is repainted, so the keyboard stays open while comments arrive */
function cmPaint(){
  const box=document.querySelector('.cmlist');if(!box||!mem.cpost){rr();return}
  box.innerHTML=cmRows()||'<div class="empty">No thoughts yet.</div>';
}
async function cmLike(cid){
  const c=(mem.cmts||[]).find(x=>x.id===cid);if(!c)return;
  const before=Array.isArray(c.likes)?c.likes:[],on=before.includes(S.uid);
  c.likes=on?before.filter(x=>x!==S.uid):before.concat(S.uid);cmPaint();
  try{await updateDoc(doc(db,'posts',mem.cpost,'comments',cid),{likes:on?arrayRemove(S.uid):arrayUnion(S.uid)})}
  catch(e){c.likes=before;cmPaint();toast(e.code==='permission-denied'?'Not done yet (new Rules need to be published)':errMsg(e))}
}
document.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-clike]'))){cmLike(b.dataset.clike);return}
  if((b=t.closest('[data-cmore]'))){const o=mem.copen=mem.copen||{};o[b.dataset.cmore]=!o[b.dataset.cmore];cmPaint();return}
  if((b=t.closest('[data-creply]'))){const c=(mem.cmts||[]).find(x=>x.id===b.dataset.creply);if(!c)return;mem.creply={root:c.rt||c.id,uid:c.authorId,handle:c.handle};render(true);const i=document.getElementById('cmi');if(i)i.focus();return}
  if(t.closest('[data-crx]')){mem.creply=null;render(true)}
},true);
{const st=document.createElement('style');st.textContent=`
.cmline p{margin:2px 0 0;overflow-wrap:anywhere}
.cmrow.kid{margin-left:44px}
.cmreply{background:none;border:0;color:inherit;opacity:.65;font-weight:700;font-size:12px;padding:6px 10px 2px 0}
.cmlike{flex:none;background:none;border:0;color:inherit;min-width:36px;display:flex;flex-direction:column;align-items:center;font-size:11px;padding:2px 0}
.cmlike i{font-style:normal;font-size:22px;line-height:1.1}.cmlike.on i{color:#ff3b4e}
.cmmore{display:block;background:none;border:0;color:inherit;opacity:.65;font-weight:700;font-size:12px;margin-left:44px;padding:6px 0}
.cmto{display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:6px 12px;border-radius:10px;background:var(--soft,#eef5f4)}
.cmto button{background:none;border:0;color:inherit;font-weight:700;min-width:32px}
.shsend{display:flex;gap:8px;padding:12px 12px max(14px,env(safe-area-inset-bottom,0px));border-top:1px solid var(--line,#d5e2e0)}
.shsend[hidden],.shrow[hidden]{display:none}
.shsend input{flex:1;min-width:0;height:46px;border:0;border-radius:99px;padding:0 16px;background:var(--soft,#e6efee);color:inherit;font-size:15px}
.shsend button{flex:none;height:46px;border:0;border-radius:99px;padding:0 24px;background:#ff5a4f;color:#fff;font-weight:800;font-size:15px}
`;document.head.appendChild(st)}

/* panels use the whole screen width, with no gaps at the sides */
{const st=document.createElement('style');st.textContent='.sheet{position:fixed;inset:0;max-width:600px;margin:0 auto;z-index:6000}';document.head.appendChild(st)}

/* ---------- RK_HIDE: on the feed, the top bar and category line hide while scrolling down ---------- */
{let last=0,lock=0,sum=0;
document.addEventListener('scroll',e=>{
  const v=e.target;if(!v||v.id!=='view'||!v.querySelector('.fchips'))return;
  const y=Math.max(0,Math.min(v.scrollTop,v.scrollHeight-v.clientHeight)),d=y-last;last=y;
  const off=on=>{if(document.body.classList.contains('hidebars')!==on){document.body.classList.toggle('hidebars',on);lock=Date.now()+350}sum=0};
  if(y<20){off(false);return}
  if(Date.now()<lock||!d)return;
  sum=(d>0)===(sum>0)?sum+d:d;
  if(sum>24&&y>90&&v.scrollHeight-v.clientHeight>240)off(true);else if(sum<-16)off(false);
},true);
const st=document.createElement('style');st.textContent=`
.top{max-height:80px;transition:max-height .22s,opacity .18s,padding .22s,margin .22s}
#view>.fchips{margin-left:-24px;margin-right:-24px;padding-left:24px!important;padding-right:24px!important}
.fchips{position:sticky;top:0;z-index:15;background:var(--bg);transition:transform .22s,opacity .18s}
body.hidebars:has(.fchips) .top{max-height:0;min-height:0;opacity:0;padding-top:0;padding-bottom:0;margin-top:0;margin-bottom:0;border-width:0;overflow:hidden;pointer-events:none}
body.hidebars .fchips{transform:translateY(-110%);opacity:0;pointer-events:none}
`;document.head.appendChild(st)}

{const st=document.createElement('style');st.textContent=`
.shstory{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px 12px max(14px,env(safe-area-inset-bottom,0px));border-top:1px solid var(--line,#d5e2e0)}
.shstory[hidden]{display:none}
.shstory img{width:44px;height:58px;object-fit:cover;border-radius:8px}
.shstory span{flex:1;min-width:calc(100% - 60px);font-weight:700;font-size:13px}
.shstory button{flex:1;height:46px;border:0;border-radius:99px;background:#ff5a4f;color:#fff;font-weight:800;font-size:15px}
.shstory button.no{background:var(--soft,#e6efee);color:inherit}
`;document.head.appendChild(st)}

/* ---------- RK_ON: green dot for people who have the app open ---------- */
const ON_MS=600000;
const isOn=id=>{const u=(S.users||{})[id];if(!u||(u.set||{}).hideon)return false;if(id===S.uid)return navigator.onLine!==false;return !!u.seen&&Date.now()-u.seen<ON_MS};
const onCls=u=>u&&u.id&&isOn(u.id)?' on':'';
function dotPaint(){document.querySelectorAll('[data-av]').forEach(e=>e.classList.toggle('on',!!e.dataset.av&&isOn(e.dataset.av)))}
let lastSig='';
function onlySeen(){
  const {seen,...mine}=S.users[S.uid]||{};const sig=JSON.stringify(mine);
  const same=sig===lastSig;lastSig=sig;if(same&&S.users[S.uid])S.me=S.users[S.uid];return same;
}
let lastBeat=0;
function beat(off){
  if(!S.uid||!S.me)return;const hide=!!(S.me.set||{}).hideon;
  if(!off&&(document.visibilityState!=='visible'||Date.now()-lastBeat<240000))return;
  if(hide&&!S.me.seen)return;lastBeat=off?0:Date.now();
  setDoc(doc(db,'users',S.uid),{seen:off||hide?0:Date.now()},{merge:true}).catch(()=>{});
}
setInterval(()=>{beat();dotPaint()},15000);setTimeout(beat,4000);
document.addEventListener('visibilitychange',()=>beat(document.visibilityState!=='visible'));
/* ---------- RK_CALL: audio and video call between two people (WebRTC, call details kept only for the two of them) ---------- */
let CL=null;
const gathered=pc=>new Promise(res=>{if(pc.iceGatheringState==='complete')return res();const t=setTimeout(res,2500);pc.addEventListener('icegatheringstatechange',()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);res()}})});
function callUI(c,state){
  let o=document.getElementById('callov');
  if(!o){o=document.createElement('div');o.id='callov';document.body.appendChild(o);
    o.innerHTML=`<video class="far" autoplay playsinline></video><video class="near" autoplay playsinline muted></video><div class="cwho"></div><div class="cbtns"></div>`;
    o.onclick=e=>{const b=e.target.closest('[data-c]');if(b)callBtn(b.dataset.c,b)};
    mem.call=true;window.__callx=()=>{mem.call=true;render(true)};render(true)}
  const u=user(c.peer);
  o.className=(c.video?'vid ':'')+'s-'+state;
  o.querySelector('.cwho').innerHTML=`${avatar(u,110)}<b>${esc(u.name)}</b><small>${{ring:c.video?'Incoming video call':'Incoming audio call',out:'Ringing...',join:'Adding...',live:''}[state]}</small><i class="ctime"></i>`;
  const btn=(k,ico,name,cls='')=>`<button type="button" data-c="${k}" class="${cls}"><i>${ico}</i><span>${name}</span></button>`;
  o.querySelector('.cbtns').innerHTML=state==='ring'?btn('no','\u2715','Decline','red')+btn('yes',c.video?'\ud83d\udcf9':'\ud83d\udcde','Answer','green'):
    btn('mic','\ud83c\udfa4','Mic')+(c.video?btn('cam','\ud83d\udcf7','Camera')+btn('flip','\ud83d\udd04','Flip'):'')+btn('end','\u2715','Decline','red');
}
function buzz(on){
  clearInterval(buzz.t);if(!on){try{navigator.vibrate&&navigator.vibrate(0)}catch(_){}return}
  const go=()=>{try{navigator.vibrate&&navigator.vibrate([500,300,500])}catch(_){}try{const a=buzz.a=buzz.a||new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();g.gain.value=.08;o.frequency.value=520;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.7)}catch(_){}};
  go();buzz.t=setInterval(go,2000);
}
function callEnd(msg,tell=true){
  const c=CL;if(!c)return;CL=null;buzz(false);clearTimeout(c.timer);clearInterval(c.clock);if(c.unsub)c.unsub();
  if(c.stream)c.stream.getTracks().forEach(t=>t.stop());if(c.pc)try{c.pc.close()}catch(_){}
  if(c.id&&tell){const r=doc(db,'calls',c.id);updateDoc(r,{status:'end'}).catch(()=>{});setTimeout(()=>deleteDoc(r).catch(()=>{}),4000)}
  const o=document.getElementById('callov');if(o)o.remove();mem.call=false;window.__callx=null;if(msg)toast(msg);render(true);
}
async function callMedia(c){
  c.stream=await navigator.mediaDevices.getUserMedia({audio:true,video:c.video?{facingMode:c.facing}:false});
  if(CL!==c){c.stream.getTracks().forEach(t=>t.stop());throw new Error('closed')}
  const pc=c.pc=new RTCPeerConnection(ICE);
  c.stream.getTracks().forEach(t=>pc.addTrack(t,c.stream));
  const near=document.querySelector('#callov .near');if(near)near.srcObject=c.stream;
  pc.ontrack=e=>{const far=document.querySelector('#callov .far');if(far){far.srcObject=e.streams[0];far.play().catch(()=>{})}};
  pc.onconnectionstatechange=()=>{
    if(CL!==c)return;const st=pc.connectionState;
    if(st==='connected'&&!c.clock){clearTimeout(c.timer);callUI(c,'live');const t0=Date.now();c.clock=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000),el=document.querySelector('#callov .ctime');if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},1000)}
    else if(st==='failed')callEnd('The call could not connect (network problem)');
  };
  return pc;
}
const callErr=e=>e&&e.name==='NotAllowedError'?'Allow Mic/Camera (in Chrome site settings)':e&&e.code==='permission-denied'?'Cannot call right now (new Rules need to be published, or you are blocked)':'Could not place the call';
async function callStart(uid,video){
  if(CL){toast('You are already on a call');return}
  if((S.blocked||{})[uid]||uset(uid).msgw==='none'){toast('You cannot call this user');return}
  if(!window.RTCPeerConnection||!navigator.mediaDevices){toast('Calls do not work in this phone browser');return}
  const c=CL={peer:uid,video,facing:'user',out:true};callUI(c,'out');
  try{
    const pc=await callMedia(c);await pc.setLocalDescription(await pc.createOffer());await gathered(pc);if(CL!==c)return;
    const ref=await addDoc(collection(db,'calls'),{from:S.uid,to:uid,video,offer:pc.localDescription.sdp,status:'ring',t:Date.now()});
    if(CL!==c){updateDoc(ref,{status:'end'}).catch(()=>{});return}
    c.id=ref.id;
    c.unsub=onSnapshot(doc(db,'calls',c.id),d=>{
      if(CL!==c||!d.exists())return;const x=d.data();
      if(x.status==='no')callEnd('The call was declined');else if(x.status==='busy')callEnd('They are on another call');else if(x.status==='end')callEnd('Call ended',false);
      else if(x.answer&&!c.answered){c.answered=true;clearTimeout(c.timer);callUI(c,'join');pc.setRemoteDescription({type:'answer',sdp:x.answer}).catch(()=>callEnd('Could not place the call'))}
    },()=>{});
    c.timer=setTimeout(()=>{if(CL!==c||c.answered)return;const cid=chatId(S.uid,uid),txt=video?'\ud83d\udcf9 Missed video call':'\ud83d\udcde Missed call';
      setDoc(doc(db,'chats',cid),{members:[S.uid,uid],last:txt,updatedAt:serverTimestamp()},{merge:true}).catch(()=>{});addDoc(collection(db,'chats',cid,'messages'),{senderId:S.uid,text:txt,createdAt:serverTimestamp()}).catch(()=>{});
      callEnd('No one answered')},45000);
  }catch(e){if(CL===c)callEnd(callErr(e))}
}
function callIncoming(s){
  const list=s.docs.map(d=>({id:d.id,...d.data()}));
  if(CL&&!CL.out&&CL.id){const x=list.find(y=>y.id===CL.id);if(!x||x.status==='end')callEnd('Call ended',false)}
  for(const x of list){
    if(Date.now()-x.t>90000){deleteDoc(doc(db,'calls',x.id)).catch(()=>{});continue}
    if(x.status!=='ring'||(CL&&CL.id===x.id))continue;
    if((S.blocked||{})[x.from]||uset(S.uid).msgw==='none'){updateDoc(doc(db,'calls',x.id),{status:'no'}).catch(()=>{});continue}
    if(CL){updateDoc(doc(db,'calls',x.id),{status:'busy'}).catch(()=>{});continue}
    const c=CL={id:x.id,peer:x.from,video:!!x.video,offer:x.offer,facing:'user'};callUI(c,'ring');buzz(true);
    c.timer=setTimeout(()=>{if(CL===c)callEnd('Missed call',false)},50000);
  }
}
async function callBtn(k,b){
  const c=CL;if(!c)return;
  if(k==='end')callEnd('');
  else if(k==='no'){updateDoc(doc(db,'calls',c.id),{status:'no'}).catch(()=>{});callEnd('',false)}
  else if(k==='yes'){
    buzz(false);clearTimeout(c.timer);callUI(c,'join');
    try{const pc=await callMedia(c);await pc.setRemoteDescription({type:'offer',sdp:c.offer});await pc.setLocalDescription(await pc.createAnswer());await gathered(pc);if(CL!==c)return;
      await updateDoc(doc(db,'calls',c.id),{answer:pc.localDescription.sdp,status:'on'});
      c.timer=setTimeout(()=>{if(CL===c&&!c.clock)callEnd('The call could not connect (network problem)')},30000);
    }catch(e){if(CL===c)callEnd(callErr(e))}
  }else if(k==='mic'||k==='cam'){
    const t=c.stream&&(k==='mic'?c.stream.getAudioTracks():c.stream.getVideoTracks())[0];if(!t)return;t.enabled=!t.enabled;b.classList.toggle('off',!t.enabled);
  }else if(k==='flip'&&c.stream&&c.pc){
    const want=c.facing==='user'?'environment':'user',old=c.stream.getVideoTracks()[0];
    try{old.stop();const n=(await navigator.mediaDevices.getUserMedia({video:{facingMode:want}})).getVideoTracks()[0];
      if(CL!==c){n.stop();return}c.facing=want;c.stream.removeTrack(old);c.stream.addTrack(n);const sn=c.pc.getSenders().find(x=>x.track&&x.track.kind==='video');if(sn)await sn.replaceTrack(n);document.querySelector('#callov .near').srcObject=c.stream}catch(_){toast('Could not flip the camera')}
  }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-call]');if(b){const [k,id]=b.dataset.call.split(':');callStart(id,k==='v')}});
addEventListener('pagehide',()=>{if(CL&&CL.id&&(CL.out||CL.pc))updateDoc(doc(db,'calls',CL.id),{status:'end'}).catch(()=>{})});
{const st=document.createElement('style');st.textContent=`
.av.on{position:relative;overflow:visible!important}.av.on img{border-radius:inherit}
.av.on::after,.stile.on::after{content:'';position:absolute;right:0;bottom:0;width:13px;height:13px;border-radius:50%;background:#22c55e;border:2px solid var(--bg,#fff);z-index:2}
.stile.on::after{right:5px;bottom:5px}
.stround button.stile.on::after{right:2px;bottom:22px}
.callbtn{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:var(--soft,#eef5f4);font-size:18px}
#callov{position:fixed;inset:0;max-width:600px;margin:0 auto;z-index:100005;background:linear-gradient(160deg,#10212b,#0b5d55);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
#callov .far{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#callov:not(.vid) video{opacity:0;width:1px;height:1px}
#callov .near{position:absolute;right:12px;top:12px;width:104px;height:150px;object-fit:cover;border-radius:14px;z-index:2;background:#000}
#callov:not(.s-live) .near{opacity:.9}
#callov.s-ring .near,#callov:not(.s-live) .far{display:none}
#callov.vid:not(.s-live) .far{display:block;opacity:0}
.cwho{position:relative;z-index:1;margin-top:18vh;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;text-shadow:0 1px 6px #000}
.cwho .av{border-radius:50%}.cwho b{font-size:22px}.cwho small{opacity:.8}.cwho .ctime{font-style:normal;font-size:16px}
#callov.vid.s-live .cwho{margin-top:12px;align-self:flex-start;align-items:flex-start;padding-left:14px}
#callov.vid.s-live .cwho .av{display:none}
.cbtns{position:relative;z-index:2;display:flex;gap:22px;padding:0 12px max(34px,env(safe-area-inset-bottom,0px))}
.cbtns button{background:none;border:0;color:#fff;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;font-weight:700}
.cbtns i{width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;font-style:normal;font-size:24px}
.cbtns .red i{background:#e5484d}.cbtns .green i{background:#22c55e}.cbtns .off i{background:#fff;color:#000;opacity:.6}
`;document.head.appendChild(st)}

/* ---------- RK_LITE: load only what the screen needs (fewer database reads) ---------- */
let postN=30,postsUn=null,storyUn=null,storyList=[],mineList=[],extraList={},allU=null,uAsked=new Set(),uQ=new Set(),uT=0,found=new Set(),findT=0,dotAt=0,lastTh=null;
const liteDocs=s=>s.docs.map(d=>({id:d.id,...d.data({serverTimestamps:'estimate'})}));
function liteReset(){if(postsUn)postsUn();if(storyUn)storyUn();postsUn=storyUn=null;postN=30;storyList=[];mineList=[];extraList={};allU=null;uAsked=new Set();uQ=new Set();found=new Set();dotAt=0;lastTh=null;lastSig=''}
function postsSub(){
  if(postsUn)postsUn();
  postsUn=onSnapshot(query(collection(db,'posts'),orderBy('createdAt','desc'),limit(postN)),s=>{pubList=liteDocs(s);prvMerge()},e=>{if(e.code!=='permission-denied')toast(errMsg(e))});
}
function morePosts(n){n=Math.min(n,90);if(!S.uid||!postsUn||n<=postN)return;postN=n;postsSub()}
function storiesSub(){
  if(storyUn||!S.uid)return;
  storyUn=onSnapshot(query(collection(db,'posts'),where('createdAt','>',new Date(Date.now()-26*36e5)),orderBy('createdAt','desc'),limit(40)),s=>{storyList=liteDocs(s).filter(p=>p.kind==='story');prvMerge()},()=>{});
}
async function authorPosts(uid){
  if(!uid||uid===S.uid||extraList[uid])return;extraList[uid]=[];
  try{const s=await getDocs(query(collection(db,'posts'),where('authorId','==',uid),limit(90)));extraList[uid]=liteDocs(s);prvMerge()}catch(_){delete extraList[uid]}
}
function uRepaint(){
  if(!S.uid)return;prvSync();
  if($('sres')&&$('sq'))$('sres').innerHTML=exploreBody($('sq').value);
  else if($('nclist'))$('nclist').innerHTML=ncList(mem.ncq);
  else rr();
}
async function uGet(id){const d=await getDoc(doc(db,'users',id));if(d.exists())S.users[id]=d.data()}
function uNeed(id){
  if(!id||!S.uid||id===S.uid||uAsked.has(id))return;uAsked.add(id);uQ.add(id);
  if(!uT)uT=setTimeout(async()=>{uT=0;const ids=[...uQ];uQ.clear();await Promise.all(ids.map(i=>uGet(i).catch(()=>uAsked.delete(i))));uRepaint()},60);
}
function loadAll(){
  if(!S.uid)return Promise.resolve();
  if(!allU)allU=getDocs(query(collection(db,'users'),limit(300))).then(s=>{s.docs.forEach(d=>{if(d.id!==S.uid)S.users[d.id]=d.data()});uRepaint()}).catch(()=>{allU=null});
  return allU;
}
/* name search also finds people beyond the first 300 */
function uFind(q){
  q=(q||'').trim().toLowerCase().replace(/^@/,'');clearTimeout(findT);
  if(q.length<2||found.has(q)||!S.uid)return;
  findT=setTimeout(async()=>{found.add(q);
    const nm=q.replace(/(^|\s)\S/g,c=>c.toUpperCase());
    try{const rs=await Promise.all([['handle',q],['name',nm]].map(([f,v])=>getDocs(query(collection(db,'users'),where(f,'>=',v),where(f,'<=',v+'\uf8ff'),limit(10)))));
      let n=0;rs.forEach(s=>s.docs.forEach(d=>{if(d.id!==S.uid&&!S.users[d.id]){S.users[d.id]=d.data();n++}}));if(n)uRepaint()}catch(_){found.delete(q)}},500);
}
/* clips that arrive while watching are added at the end, without redrawing the playing one */
function addReels(){
  const nr=document.querySelector('.reels');if(!nr||!mem.io||mem.cf==='circle')return;
  const have=new Set([...nr.querySelectorAll('.reel')].map(r=>r.dataset.rid)),els=[...nr.querySelectorAll('.reel')];
  const last=S.posts.find(p=>p.id===(els[els.length-1]||{dataset:{}}).dataset.rid);if(!last)return;
  S.posts.filter(p=>p.kind==='video'&&okVid(p.vid)&&visible(p)&&!have.has(p.id)&&ms(p.createdAt)<ms(last.createdAt)).forEach(p=>{
    nr.insertAdjacentHTML('beforeend',reelHTML(p));mem.io.observe(nr.lastElementChild)});
}
/* green dot: only chat people, every 5 minutes */
function dotPoll(){
  if(!S.uid||document.visibilityState!=='visible'||Date.now()-dotAt<290000||!(S.chats||[]).length)return;dotAt=Date.now();
  const ids=[...new Set([mem.thread,...S.chats.flatMap(c=>c.members||[])])].filter(i=>i&&i!==S.uid).slice(0,20);
  Promise.all(ids.map(i=>uGet(i).catch(()=>{}))).then(dotPaint);
}
function liteTab(){
  if(!S.uid||!S.me)return;const t=mem.thread?'chat':S.tab;
  setTimeout(()=>{
    if(t==='reels')morePosts(60);else if(t==='stage'||t==='explore')morePosts(90);
    if(t==='home'&&S.cat!=='All')morePosts(90);
    if(t==='chat')dotPoll();
    if(mem.thread&&mem.thread!==lastTh)uGet(mem.thread).then(()=>{dotPaint();rr()}).catch(()=>{});
    lastTh=mem.thread;
  },0);
}
setInterval(()=>{if(S.uid&&(S.tab==='chat'||mem.thread))dotPoll()},30000);
document.addEventListener('scroll',e=>{const v=e.target;if(v&&v.classList&&v.classList.contains('reels')&&v.scrollTop+v.clientHeight*3>v.scrollHeight)morePosts(90);if(v&&v.id==='view'&&S.tab==='home'&&v.scrollTop+v.clientHeight>v.scrollHeight-700&&pubList.length>=postN)morePosts(postN+30)},true);

/* ---------- RK_ADMIN: owner's report list ---------- */
/* report alarm: a ping with no personal details to the owner's ntfy app */
const ALARM_TOPIC='rk-alarm-a06e17a3d4754ecc';
let alarmAt=0;
/* load the /publish address in a hidden frame: a page load reaches ntfy where fetch() from this app did not */
function alarmPing(){
  const f=document.createElement('iframe');f.hidden=true;f.setAttribute('aria-hidden','true');
  f.src='https://ntfy.sh/'+ALARM_TOPIC+'/publish?message='+encodeURIComponent('Nayi report aayi hai. Reports page kholo.')+'&title='+encodeURIComponent('Relsh Klik')+'&priority=5&tags=rotating_light&click='+encodeURIComponent(location.origin+location.pathname);
  document.body.appendChild(f);setTimeout(()=>f.remove(),20000);
  return Promise.resolve();
}
async function addReport(data){
  const r=await addDoc(collection(db,'reports'),data);
  if(Date.now()-alarmAt>60000){alarmAt=Date.now();alarmPing().catch(()=>{})}
  return r;
}
const REP_NAME={post:'Post',story:'Story',comment:'Comment',user:'Account',problem:'Problem',copyright:'Copyright',deal:'Brand deal'};
const repId=v=>/^[\w-]+$/.test(v||'');
async function repTarget(r){
  if((r.type==='post'||r.type==='story')&&repId(r.targetId)){
    let failed=false;
    for(const col of ['posts','pposts']){try{const d=await getDoc(doc(db,col,r.targetId));if(d.exists()){r.post=d.data();r.col=col;return}}catch(_){failed=true}}
    r.gone=!failed;r.failed=failed;
  }
}
function repCard(r,i){
  const who=id=>id?'@'+esc(user(id).handle):'-',p=r.post;
  const when=r.createdAt||r.at;
  const media=p?(okImg(p.img)?`<img alt="Reported post" src="${p.img}" style="width:100%;max-height:260px;object-fit:contain;border-radius:12px">`:okVid(p.vid)?`<video src="${esc(vsrc(p.vid))}" controls playsinline preload="metadata" style="width:100%;max-height:260px;border-radius:12px"></video>`:'')+(p.cap?`<div>${esc(p.cap)}</div>`:''):'';
  const act=(p?'<button type="button" class="cbtn" data-radm="post">Remove post</button>':'')+(r.type==='comment'&&(r.targetId||'').split('/').every(repId)?'<button type="button" class="cbtn" data-radm="comment">Remove comment</button>':'')+'<button type="button" class="cbtn on" data-radm="close">Close report</button>';
  const bad=repWho(r),ban=bad&&bad!==S.uid?'<button type="button" class="cbtn" data-radm="block">Block account</button><button type="button" class="cbtn" data-radm="wipe">Block + delete posts</button>':'';
  return `<div class="zrow" data-ri="${i}" style="display:block;text-align:left"><b>${esc(REP_NAME[r.type]||r.type||'Report')}</b> <small>${when?ago(when):''}</small>
    <div class="small" style="text-align:left">From ${who(r.reporterId)}${r.targetUserId?' \u00b7 About '+who(r.targetUserId):r.type==='user'?' \u00b7 About '+who(r.targetId):''}</div>
    ${r.reason?`<div style="margin:6px 0;word-break:break-word">${esc(r.reason)}</div>`:''}${r.dealId?`<div class="small" style="text-align:left">Deal: ${esc(r.dealId)}</div>`:''}${media}${r.gone?'<div class="small" style="text-align:left">This post is already removed.</div>':''}${r.failed?'<div class="small" style="text-align:left">Could not load this post.</div>':''}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${act}${ban}</div></div>`;
}
async function repOpen(){
  if(!isBoss())return;
  let list=[];
  const o=xov('adm','<div class="xtop"><button data-x aria-label="Close">\u2715</button><b>Reports</b></div><details style="align-self:stretch;flex:none;padding:0 8px"><summary>\ud83d\udd14 Alarm setup</summary><div class="small" style="text-align:left">ntfy app me "+" dabao aur yeh naam jodo:</div><div style="user-select:all;word-break:break-all;font-weight:700;margin:6px 0">'+ALARM_TOPIC+'</div><button type="button" class="cbtn on" data-alarm="copy">Copy name</button> <button type="button" class="cbtn" data-alarm="test">Test alarm</button></details><div style="align-self:stretch;flex:1;overflow:auto;padding:8px"><div id="replist">Loading...</div><div id="banlist" style="margin-top:18px"></div></div>',async e=>{
    const al=e.target.closest('[data-alarm]');
    if(al){
      if(al.dataset.alarm==='copy'){try{await navigator.clipboard.writeText(ALARM_TOPIC);toast('Copied')}catch(_){toast('Press and hold the name to copy')}}
      else{await alarmPing();toast('Test sent. Check your notification')}
      return;
    }
    const ub=e.target.closest('[data-unban]');
    if(ub&&!ub.disabled){ub.disabled=true;try{await deleteDoc(doc(db,'banned',ub.dataset.unban));toast('Account unblocked');await banList(o)}catch(er){ub.disabled=false;toast(errMsg(er))}return}
    const b=e.target.closest('[data-radm]');if(!b||b.disabled)return;const a=b.dataset.radm,row=b.closest('[data-ri]'),r=list[row.dataset.ri];
    if(a!=='close'&&!b.dataset.sure){b.dataset.sure='1';b.textContent='Tap again to confirm';return}
    b.disabled=true;
    try{
      if(a==='block'||a==='wipe'){await banUser(repWho(r),r.reason,a==='wipe');await banList(o);b.disabled=false;delete b.dataset.sure;b.textContent=a==='wipe'?'Block + delete posts':'Block account';return}
      if(a==='post'){await deleteDoc(doc(db,r.col,r.targetId));dropPost(r.targetId)}
      if(a==='comment'){const [pid,cid]=r.targetId.split('/');await deleteDoc(doc(db,'posts',pid,'comments',cid))}
      await deleteDoc(doc(db,'reports',r.id));row.remove();toast(a==='close'?'Report closed':'Removed');
      if(!box.querySelector('[data-ri]'))box.textContent='No reports. All clear.';
    }catch(er){b.disabled=false;toast(errMsg(er))}
  });
  const box=o.querySelector('#replist');
  banList(o);
  try{
    const s=await getDocs(query(collection(db,'reports'),limit(50)));
    list=s.docs.map(d=>({id:d.id,...d.data()}));
    await Promise.all(list.map(r=>Promise.all([repTarget(r),...[r.reporterId,r.targetUserId,r.type==='user'?r.targetId:''].filter(x=>repId(x)&&!S.users[x]).map(x=>uGet(x).catch(()=>{}))])));
    list.sort((a,b)=>ms(b.createdAt||b.at)-ms(a.createdAt||a.at));
    box.innerHTML=list.length?list.map(repCard).join(''):'No reports. All clear.';
  }catch(er){box.textContent='Could not load reports. '+errMsg(er)}
}

/* ---------- RK_BAN: owner can block an account; the database rules enforce it ---------- */
const repWho=r=>{const id=r.targetUserId||(r.type==='user'?r.targetId:'')||(r.post||{}).authorId;return repId(id)?id:''};
function bannedView(){
  return `<div style="padding:40px 20px;text-align:center;display:grid;gap:14px;justify-items:center"><div style="font-size:48px" aria-hidden="true">\u26d4</div><h2>Your account is blocked</h2>
  <p>The owner has blocked this account for breaking the community rules. You cannot post, message, comment or call.</p>
  <p>If you think this is a mistake, write to the Grievance Officer:<br><b style="user-select:all">rantu7948@gmail.com</b></p>
  <a href="privacy.html">Rules and complaints</a><button class="btn" id="banout">Log out</button></div>`;
}
async function banUser(id,why,wipe){
  if(!isBoss()||!repId(id))return;
  if(id===S.uid){toast('You cannot block yourself');return}
  if(!S.users[id])await uGet(id).catch(()=>{});
  await setDoc(doc(db,'banned',id),{at:serverTimestamp(),handle:(S.users[id]||{}).handle||'',reason:String(why||'').slice(0,200)});
  if(!wipe){toast('Account blocked');return}
  let n=0,failed=0;
  for(const col of ['posts','pposts']){
    try{const s=await getDocs(query(collection(db,col),where('authorId','==',id),limit(300)));
      for(const d of s.docs){try{await deleteDoc(doc(db,col,d.id));dropPost(d.id);n++}catch(_){failed++}}
    }catch(_){failed++}
  }
  toast(failed?'Account blocked. Some posts could not be deleted':'Account blocked. Deleted '+n+' posts');
}
async function banList(o){
  const box=o.querySelector('#banlist');if(!box)return;
  try{
    const s=await getDocs(query(collection(db,'banned'),limit(100)));
    box.innerHTML='<b>Blocked accounts</b>'+(s.docs.length?s.docs.map(d=>{const h=d.data().handle;return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0"><span>${h?'@'+esc(h):esc(d.id)}</span><button type="button" class="cbtn on" data-unban="${esc(d.id)}">Unblock</button></div>`}).join(''):'<div class="small" style="text-align:left">None</div>');
  }catch(er){box.textContent='Blocked list needs the new Firebase rules.'}
}

/* ---------- start ---------- */
onAuthStateChanged(auth,async u=>{
  try{if(u)localStorage.setItem('rk.lastok',String(Date.now()));else if(localStorage.getItem('rk.lastok'))localStorage.setItem('rk.lost',String(Date.now()))}catch(_){}
  if(!u){S.uid=null;S.me=null;stopData();mem.step='login';mem.busy=false;mem.thread=null;mem.sheet=mem.menu=mem.about=mem.edit=mem.del=mem.pm=mem.cpost=mem.set=mem.inv=mem.play=mem.nf=mem.xshare=mem.kit=mem.deal=false;mem.dayDone=false;render(true);return}
  let pend=false;try{pend=localStorage.getItem('rk.del')==='1'}catch(_){}
  if(pend){try{localStorage.removeItem('rk.del')}catch(_){};try{await deleteUser(u);toast('Your account was deleted');return}catch(_){}}
  S.uid=u.uid;
  if(!S.me){mem.step='boot';mem.busy=false;render(true)}
  loadUser(u);
});
/* load the profile; if the internet is slow, wait and retry. Never fall into "set up profile" because of an error */
async function loadUser(u){
  if(S.uid!==u.uid)return;
  try{const s=await getDoc(doc(db,'users',u.uid));
    if(S.uid!==u.uid)return;
    if(s.exists()){S.me=s.data();mem.step='';startData()}else{S.me=null;mem.step='setup';
      unsubs.push(onSnapshot(query(collection(db,'users'),limit(300)),x=>{S.users={};x.forEach(d=>S.users[d.id]=d.data())},()=>{}))}
    render(true);
  }catch(e){
    mem.step='wait';render(true);
    clearTimeout(mem.lt);mem.lt=setTimeout(()=>loadUser(u),3000);
  }
}
render(true);

/* photo viewer: tap a photo to see it full size, pinch to zoom */
(()=>{
const st=document.createElement('style');
st.textContent='.art:has(img){aspect-ratio:auto!important;margin:0!important;border-radius:0!important}.art:has(img) img{width:100%;height:auto;max-height:none;object-fit:contain;background:var(--soft)}#pv{position:fixed;inset:0;z-index:99999;background:#000;display:flex;align-items:center;justify-content:center;touch-action:none;overflow:hidden}#pv img{max-width:100%;max-height:100%;transform-origin:center;will-change:transform;user-select:none;-webkit-user-drag:none}#pvx{position:fixed;top:max(14px,env(safe-area-inset-top));right:14px;z-index:100000;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.2);color:#fff;font-size:26px;line-height:44px;text-align:center}';
st.textContent+=`
.navlogo{width:28px;height:28px;border-radius:9px;display:block;object-fit:cover}.nav .on .navlogo{opacity:1;box-shadow:0 0 0 2px var(--teal)}
.eimg{width:84px;height:84px;border-radius:24px;display:block;margin:0 auto 6px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.btn.ghost{background:transparent;color:var(--teal);border:1.5px solid var(--teal);text-align:center;cursor:pointer;display:block}
.modes{display:flex;gap:8px}.modes button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:9px;border-radius:14px;border:1.5px solid var(--line);font-weight:700;color:var(--muted);background:var(--card)}
.modes button.on{border-color:var(--teal);color:var(--teal);background:var(--soft)}.modes img{width:22px;height:22px;border-radius:7px}.modes svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:2.2}
.vpick{display:grid;gap:10px;justify-items:stretch;text-align:center;padding:14px;border:2px dashed var(--line);border-radius:20px}
.vprev video{width:100%;max-height:260px;border-radius:16px;background:#000;display:block}
.eph{display:flex;align-items:center;gap:14px}.eph .av{flex:none}.ephb{display:grid;gap:8px;flex:1}.ephb .btn{text-align:center;cursor:pointer;display:block}
.pav{position:relative;cursor:pointer}.pedit{position:absolute;right:-4px;bottom:-4px;width:26px;height:26px;border-radius:50%;background:var(--coral);display:grid;place-items:center;border:2px solid var(--card)}.pedit svg{width:14px;height:14px;stroke:#fff;fill:none;stroke-width:3}
.tlogo{width:20px;height:20px;border-radius:6px}
.vt{position:relative;padding:0;border:0}.vplay{position:absolute;right:6px;bottom:6px;width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.5);display:grid;place-items:center}.vplay svg{width:14px;height:14px;stroke:#fff;fill:none;stroke-width:2.4}
.clips{position:relative}.clips .reels{flex:1;min-height:0;border-radius:22px;margin:0;background:#0b1220}
/*RK_FULL*/
.view{margin-left:calc(-1*var(--g,0px));margin-right:calc(-1*var(--g,0px));padding-left:var(--g,0px);padding-right:var(--g,0px)}
.post{margin-left:calc(-1*var(--g,0px))!important;margin-right:calc(-1*var(--g,0px))!important;border-radius:0!important;border-left:0!important;border-right:0!important;box-shadow:none!important}
.emptyp .eiclogo{background:none!important;box-shadow:none!important;width:auto;height:auto;transform:none}
.emptyp .eiclogo svg,.emptyp .eiclogo img{width:84px;height:84px;stroke:none!important;stroke-width:0!important}
body.inclips{overflow:hidden}
body.inclips .top{display:none}
body.inclips .view{overflow:hidden;padding:0;margin:0}
body.inclips .clips{position:fixed;left:0;right:0;top:0;bottom:0;z-index:5;background:#0b1220;color:#fff;display:flex;flex-direction:column}
body.inclips .clips .reels{position:absolute;inset:0;height:100%;border-radius:0;margin:0}
body.inclips .clips .reel{height:100%}
body.inclips .clips .reel video{object-fit:cover;width:100%;height:100%}
body.inclips .ctoggle{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);z-index:8;background:rgba(0,0,0,.35);border:0;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
body.inclips .ctoggle button{color:#fff;background:none}body.inclips .ctoggle button.on{background:rgba(255,255,255,.92);color:#0b1220}
body.inclips .gbtn{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:12px;z-index:8;padding:7px 12px;font-size:12px;background:rgba(0,0,0,.4);color:#fff;border:0;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
body.inclips .gbtn.on{background:var(--teal)}
body.inclips .gbtn .gl{display:none}body.inclips .gbtn i{font-style:normal}body.inclips .gbtn{width:42px;height:42px;padding:0;display:grid;place-items:center;font-size:19px;border-radius:50%;top:calc(env(safe-area-inset-top,0px) + 8px)}
.cplus{display:none}
body.inclips .cplus{display:grid;place-items:center;position:absolute;top:calc(env(safe-area-inset-top,0px) + 10px);left:12px;z-index:8;width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,.4);color:#fff;border:0;font-size:26px;line-height:1;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
body.inclips .rside{bottom:calc(110px + env(safe-area-inset-bottom,0px))}
body.inclips .rinfo{bottom:calc(96px + env(safe-area-inset-bottom,0px))}
body.inclips .nav{position:fixed;left:10px;right:10px;bottom:0;margin:0 0 max(8px,env(safe-area-inset-bottom,0px));z-index:20;background:rgba(11,18,32,.55);border:0;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
body.inclips .nav button{color:rgba(255,255,255,.8)}body.inclips .nav button.on{background:rgba(255,255,255,.18);color:#fff}
body.inclips #gpip{bottom:calc(100px + env(safe-area-inset-bottom,0px))}
body.inclips .cglass{margin:auto;color:#fff;text-align:center;padding:24px;max-width:320px;position:relative;z-index:6}

.clips .reel{display:block;font-size:inherit;background:#0b1220}.clips .reel video{object-fit:contain;background:#0b1220}
.rside{position:absolute;right:10px;bottom:90px;display:grid;gap:16px;justify-items:center;z-index:2}
.rside button,.rside a{display:grid;justify-items:center;gap:2px;color:#fff;font-size:12px;font-weight:700;text-shadow:0 1px 4px rgba(0,0,0,.7);background:none;border:0}
.rside svg{width:30px;height:30px;stroke:#fff;fill:none;stroke-width:2;filter:drop-shadow(0 1px 3px rgba(0,0,0,.6))}.rside .liked svg{fill:var(--coral);stroke:var(--coral)}
.rside .dots{font-size:26px;line-height:1}
.rinfo{position:absolute;left:12px;right:70px;bottom:16px;color:#fff;z-index:2;text-shadow:0 1px 4px rgba(0,0,0,.8);display:grid;gap:6px}.rinfo p{margin:0;font-size:14px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}
.rwho{display:flex;align-items:center;gap:8px}.rwho .av{width:34px!important;height:34px!important;font-size:18px!important}.rwho .cbtn{margin-left:4px}
.cglass .btn{margin-top:6px}
#rcov{position:fixed;inset:0;z-index:100000;background:#000;display:flex;align-items:center;justify-content:center}
#rcv{width:100%;height:100%;object-fit:cover}
#rct{position:absolute;top:max(18px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);color:#fff;font-weight:700;background:rgba(0,0,0,.45);padding:4px 12px;border-radius:99px}
#rcx,#rcf{position:absolute;top:max(14px,env(safe-area-inset-top));width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;font-size:26px;border:0}#rcx{left:14px}#rcf{right:14px}
#rcb{position:absolute;bottom:max(34px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:78px;height:78px;border-radius:50%;border:5px solid #fff;background:transparent;display:grid;place-items:center}
#rcb i{width:54px;height:54px;border-radius:50%;background:#ff3b3b;display:block;transition:.15s}#rcb.on i{width:30px;height:30px;border-radius:8px}
#rch{position:absolute;bottom:130px;left:0;right:0;text-align:center;color:#fff;font-size:13px;text-shadow:0 1px 4px #000}
`;st.textContent+=`
.gbtn{align-self:center;padding:7px 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--muted);font-weight:700;font-size:13px}.gbtn.on{background:var(--teal);color:#fff;border-color:var(--teal)}

#ghf{position:fixed;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));width:34px;height:34px;border-radius:50%;z-index:100001;background:#fff;color:#1c2b3a;font-size:16px;display:grid;place-items:center;box-shadow:0 3px 10px rgba(0,0,0,.2);border:2px solid #12a594;padding:0}
#ghf.on{background:#12a594;color:#fff}
.gbtn[data-gest]{display:none!important}
#ghf[hidden]{display:none!important}
#gvf{position:fixed;right:12px;bottom:calc(160px + env(safe-area-inset-bottom,0px));width:46px;height:46px;border-radius:50%;z-index:100001;background:#fff;color:#1c2b3a;font-size:21px;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.22);border:2px solid #12a594}
#gvf.on{background:#ff6b63;border-color:#ff6b63}#gvf[hidden]{display:none!important}
body.inclips #gvf{bottom:auto;top:calc(env(safe-area-inset-top,0px) + 58px)}
#gdot{position:fixed;left:0;top:0;width:36px;height:36px;border-radius:50%;z-index:100002;pointer-events:none;opacity:0;--p:0%;background:conic-gradient(#12a594 var(--p),rgba(18,165,148,.28) 0);box-shadow:0 2px 10px rgba(0,0,0,.35);transition:opacity .12s}
#gdot::before{content:"";position:absolute;inset:5px;border-radius:50%;background:rgba(255,255,255,.9)}
#gdot::after{content:"";position:absolute;inset:12px;border-radius:50%;background:#ff6b63}
#gdot.hit{filter:brightness(1.3)}#gdot.hit::after{inset:6px}
#gpip{position:fixed;left:12px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:96px;height:128px;border-radius:16px;overflow:hidden;z-index:100001;border:2px solid var(--teal);background:#000;box-shadow:0 6px 20px rgba(0,0,0,.4)}
#gpip video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1)}#gpip canvas{position:absolute;inset:0;width:100%;height:100%;transform:scaleX(-1)}#gpip .glab{position:absolute;left:0;right:0;bottom:0;text-align:center;font-size:11px;font-weight:700;color:#fff;background:rgba(0,0,0,.55);padding:2px 0}#gpip.tap{border-color:#ff6b63;box-shadow:0 0 0 4px rgba(255,107,99,.5)}
`;document.head.appendChild(st);
let sc=1,tx=0,ty=0,im=null,d0=0,s0=1,px=0,py=0,lastTap=0;
const ap=()=>{if(im)im.style.transform=`translate(${tx}px,${ty}px) scale(${sc})`};
const close=()=>{const v=document.getElementById('pv');if(v)v.remove();const x=document.getElementById('pvx');if(x)x.remove();im=null};
const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
document.addEventListener('click',e=>{
  const i=e.target.closest&&e.target.closest('.art img,.ptile img');
  if(!i||document.getElementById('pv'))return;
  const v=document.createElement('div');v.id='pv';
  im=document.createElement('img');im.src=i.src;im.alt='Photo';v.appendChild(im);
  const x=document.createElement('button');x.id='pvx';x.textContent='\u00d7';x.setAttribute('aria-label','Close');x.onclick=close;
  document.body.appendChild(v);document.body.appendChild(x);
  sc=1;tx=0;ty=0;ap();
  v.addEventListener('touchstart',t=>{
    if(t.touches.length===2){d0=dist(t.touches);s0=sc}
    else if(t.touches.length===1){px=t.touches[0].clientX;py=t.touches[0].clientY;
      const n=Date.now();if(n-lastTap<300){sc=sc>1?1:2.5;tx=0;ty=0;ap()}lastTap=n}
  },{passive:true});
  v.addEventListener('touchmove',t=>{
    t.preventDefault();
    if(t.touches.length===2){sc=Math.min(6,Math.max(1,s0*dist(t.touches)/d0));if(sc===1){tx=0;ty=0}ap()}
    else if(t.touches.length===1&&sc>1){tx+=t.touches[0].clientX-px;ty+=t.touches[0].clientY-py;px=t.touches[0].clientX;py=t.touches[0].clientY;ap()}
  },{passive:false});
  v.addEventListener('click',e2=>{if(e2.target===v&&sc===1)close()});
});
})();
