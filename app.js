// Relsh Klik: Firebase version (login, shared posts, chat, followers, report/block/delete)
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithPhoneNumber,RecaptchaVerifier,PhoneAuthProvider,signInWithCredential,signOut,deleteUser} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {initializeFirestore,collection,doc,getDoc,setDoc,deleteDoc,addDoc,query,where,orderBy,limit,onSnapshot,getDocs,getCountFromServer,serverTimestamp,writeBatch} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";

const PLAY_LINK='https://play.google.com/store/apps/details?id=com.yourname.relshklik'; // change after the app is live
const CATS=['All','Music','Food','Travel','Comedy','Fashion','Gaming','Study','Pets','Fitness'];
const ART={Music:['🎧','#ff9ccf','#b79cff'],Food:['🍕','#ffc857','#ff7a59'],Travel:['🌄','#6cc3ff','#b79cff'],Comedy:['😹','#ffd36e','#ff8fb8'],
 Fashion:['🧣','#ff9ccf','#ffd1a6'],Gaming:['🕹️','#7a8cff','#5fd6b0'],Study:['✏️','#ffe27a','#8fe3c3'],Pets:['🐕','#ffb88a','#ff8fb8'],Fitness:['🏃','#5fd6b0','#6cc3ff']};
const REASONS=['Spam','Nudity or sexual content','Hate or abuse','Violence','Fake or scam','Something else'];
const BGS=['#ffd1e3','#ffe2b8','#cfeeff','#e3d6ff','#ffd6d6','#d3f5e8','#fff0b8','#ffe5cc'];
const EMS=['🦊','🐼','🐰','🦄','🐯','🐸','🐥','🐻'];
const VER='1.0',REL=new Date('2026-12-03T00:00:00+05:30'),NEXT=new Date(REL.getTime());NEXT.setMonth(NEXT.getMonth()+2);

const app0=initializeApp(firebaseConfig);
const auth=getAuth(app0);
const db=initializeFirestore(app0,{experimentalAutoDetectLongPolling:true});

const $=id=>document.getElementById(id);
const S={uid:null,me:null,users:{},posts:[],following:{},followersN:0,blocked:{},chats:[],tab:'home',cat:'All'};
const mem={step:'phone',phone:'',busy:false};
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
function user(uid){const u=S.users[uid];return u?{...u,id:uid}:{id:uid,name:'Someone',handle:'user',em:'🙂'}}
function avatar(u,size){return `<div class="av" style="background:${BGS[hash(u.id||u.handle)%BGS.length]};width:${size}px;height:${size}px;font-size:${Math.round(size*.5)}px">${esc(u.em||'🙂')}</div>`}
const IC={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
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
 wa:'<path d="M21 12a9 9 0 0 1-13.400 7.800L3 21l1.300-4.400A9 9 0 1 1 21 12z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-1 .8c-1-.5-2-1.500-2.500-2.500l.8-1-1-2z"/>'
};
const ic=n=>`<svg viewBox="0 0 24 24">${IC[n]}</svg>`;
function toast(m){const e=document.createElement('div');e.className='toast';e.textContent=m;$('app').appendChild(e);setTimeout(()=>e.remove(),2600)}
function errMsg(e){const c=(e&&e.code)||'';
  if(c.includes('invalid-phone'))return 'That phone number is not valid';
  if(c.includes('too-many-requests'))return 'Too many tries. Please wait a while and try again';
  if(c.includes('invalid-verification-code')||c.includes('invalid-credential'))return 'That code is not right. Try again';
  if(c.includes('code-expired'))return 'Code expired. Ask for a new one';
  if(c.includes('quota'))return 'SMS limit reached for today. Try tomorrow';
  if(c.includes('permission-denied'))return 'Not allowed. Please log in again';
  if(c.includes('network'))return 'No internet. Please check and retry';
  return 'Something went wrong. Please try again'}
const shareURL=(cap,u)=>'https://wa.me/?text='+encodeURIComponent(`Look at this on Relsh Klik 🐥\n${u.name} (@${u.handle}): ${cap||''}\n${PLAY_LINK}`);

/* ---------- auth ---------- */
const isNative=()=>!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
let FA=null,recaptcha=null;
function nativeAuth(){if(!FA)FA=window.Capacitor.registerPlugin('FirebaseAuthentication');return FA}
async function sendCode(phone){
  const num='+91'+phone;
  if(isNative()){
    const p=nativeAuth();
    const got=new Promise((res,rej)=>{
      p.addListener('phoneCodeSent',e=>res(e.verificationId));
      p.addListener('phoneVerificationFailed',e=>rej(new Error(e&&e.message||'failed')));
    });
    got.catch(()=>{});
    const r=await p.signInWithPhoneNumber({phoneNumber:num});
    mem.vid=(r&&r.verificationId)||await got;
  }else{
    if(recaptcha){try{recaptcha.clear()}catch(_){}}
    recaptcha=new RecaptchaVerifier(auth,'rc',{size:'invisible'});
    mem.conf=await signInWithPhoneNumber(auth,num,recaptcha);
  }
}
async function checkCode(code){
  if(isNative())await signInWithCredential(auth,PhoneAuthProvider.credential(mem.vid,code));
  else await mem.conf.confirm(code);
}
function authView(){
  let h='<div class="auth"><div class="mascot">🐥</div><h1>Relsh Klik</h1>';
  if(mem.step==='phone'){
    h+=`<p>Share photos with friends. Log in with your phone number.</p>
    <div class="field"><span>+91</span><input id="ph" type="tel" inputmode="numeric" maxlength="10" placeholder="Phone number" autocomplete="tel-national" value="${esc(mem.phone)}"></div>
    <button class="btn" id="sendotp">${mem.busy?'Sending...':'Send code'}</button>
    <div class="small" style="margin-top:10px">By continuing you accept our <a href="privacy.html">Privacy Policy and Rules</a>.</div><div id="rc"></div>`;
  }else if(mem.step==='otp'){
    h+=`<p>Enter the 6-digit code sent by SMS to +91 ${esc(mem.phone)}</p>
    <div class="field"><input id="otp" class="otp" inputmode="numeric" maxlength="6" placeholder="••••••" autocomplete="one-time-code"></div>
    <button class="btn" id="verify">${mem.busy?'Checking...':'Verify'}</button><button class="small" id="chg">Change number</button>`;
  }else{
    h+=`<p>Set up your profile</p>
    <div class="field"><input id="nm" maxlength="24" placeholder="Your name"></div>
    <div class="field"><span>@</span><input id="hd" maxlength="20" placeholder="username" autocapitalize="none"></div>
    <div class="small">Pick what you like (like channels on YouTube)</div><div class="pick" id="pk">${CATS.slice(1).map(c=>`<button class="chip" data-c="${c}">${c}</button>`).join('')}</div>
    <button class="btn" id="fin">${mem.busy?'Saving...':'Start'}</button><button class="small" id="lo">Log out</button>`;
  }
  return h+'</div>';
}
function authBind(){
  if($('sendotp'))$('sendotp').onclick=async()=>{
    const v=$('ph').value.replace(/\D/g,'');
    if(!/^[6-9]\d{9}$/.test(v)){toast('Enter a valid 10-digit mobile number');return}
    mem.phone=v;mem.busy=true;render(true);
    try{await sendCode(v);mem.step='otp'}catch(e){toast(errMsg(e));recaptcha=null}
    mem.busy=false;render(true)};
  if($('verify'))$('verify').onclick=async()=>{
    const c=$('otp').value.replace(/\D/g,'');if(c.length<6){toast('Enter the 6-digit code');return}
    mem.busy=true;render(true);
    try{await checkCode(c)}catch(e){toast(errMsg(e));mem.busy=false;render(true)}};
  if($('chg'))$('chg').onclick=()=>{mem.step='phone';render(true)};
  if($('lo'))$('lo').onclick=()=>signOut(auth);
  if($('pk'))$('pk').onclick=e=>{const b=e.target.closest('.chip');if(b)b.classList.toggle('on')};
  if($('fin'))$('fin').onclick=async()=>{
    const n=$('nm').value.trim(),h=$('hd').value.trim().toLowerCase().replace(/[^a-z0-9._]/g,'');
    if(!n||h.length<3){toast('Add your name and a username (3+ letters)');return}
    if(Object.entries(S.users).some(([id,u])=>id!==S.uid&&u.handle===h)){toast('That username is taken');return}
    const cats=[...document.querySelectorAll('#pk .chip.on')].map(b=>b.dataset.c);
    mem.busy=true;render(true);
    try{
      const profile={name:n,handle:h,cats,em:EMS[hash(S.uid)%EMS.length],bio:'New on Relsh Klik ✨',createdAt:serverTimestamp()};
      await setDoc(doc(db,'users',S.uid),profile);
      S.me={...profile};startData();
    }catch(e){toast(errMsg(e))}
    mem.busy=false;render(true)};
}

/* ---------- data ---------- */
function stopData(){unsubs.forEach(u=>u());unsubs=[];if(unsubThread)unsubThread();if(unsubCm)unsubCm();unsubThread=unsubCm=null;
  S.users={};S.posts=[];S.following={};S.followersN=0;S.blocked={};S.chats=[]}
function startData(){
  stopData();const uid=S.uid,D=(d,s)=>d.data({serverTimestamps:'estimate'});
  const sub=(q,fn)=>unsubs.push(onSnapshot(q,fn,e=>{if(e.code!=='permission-denied')toast(errMsg(e))}));
  sub(query(collection(db,'users'),limit(300)),s=>{S.users={};s.forEach(d=>{S.users[d.id]=d.data()});if(S.users[uid])S.me=S.users[uid];rr()});
  sub(query(collection(db,'posts'),orderBy('createdAt','desc'),limit(60)),s=>{S.posts=s.docs.map(d=>({id:d.id,...D(d)}));S.posts.forEach(p=>ensureMeta(p.id));rr()});
  sub(collection(db,'users',uid,'following'),s=>{S.following={};s.forEach(d=>S.following[d.id]=true);rr()});
  sub(collection(db,'users',uid,'followers'),s=>{S.followersN=s.size;rr()});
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
const visible=p=>!S.blocked[p.authorId];
const otherUsers=()=>Object.keys(S.users).filter(id=>id!==S.uid&&!S.blocked[id]).map(user);

/* ---------- views ---------- */
function postHTML(p){
  const u=user(p.authorId),m=meta[p.id]||{likes:0,liked:false,comments:0},mine=p.authorId===S.uid,a=ART[p.cat]||ART.Music;
  const art=okImg(p.img)?`<img alt="Post by ${esc(u.name)}" src="${p.img}">`:`<div style="width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,${a[1]},${a[2]})">${a[0]}</div>`;
  const f=S.following[p.authorId];
  return `<article class="post"><div class="phead">${avatar(u,40)}<div style="flex:1;min-width:0"><b>${esc(u.handle)}</b><small>${esc(p.cat)} · ${ago(p.createdAt)}</small></div>
   ${mine?'':`<button class="btn sm ${f?'ghost':''}" data-fol="${p.authorId}">${f?'Following':'Follow'}</button>`}<button class="dots" data-pm="${p.id}" aria-label="More">⋯</button></div>
   <div class="art">${art}<span class="tag">${esc(p.cat)}</span></div>
   <div class="pact"><button data-like="${p.id}" class="${m.liked?'liked':''}" aria-label="Like">${ic('heart')}<span>${fmt(m.likes)}</span></button>
   <button data-cm="${p.id}" aria-label="Comments">${ic('cmt')}<span>${m.comments}</span></button>
   <a class="wa" target="_blank" rel="noopener" href="${shareURL(p.cap,u)}" aria-label="Share on WhatsApp">${ic('wa')}Share</a></div>
   <div class="pcap"><b>${esc(u.handle)}</b> ${esc(p.cap)}</div></article>`;
}
function homeView(){
  const chips=`<div class="chips">${CATS.map(c=>`<button class="chip ${S.cat===c?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>`;
  const list=S.posts.filter(p=>visible(p)&&(S.cat==='All'||p.cat===S.cat));
  return chips+(list.length?list.map(postHTML).join(''):`<div class="empty">${S.cat==='All'?'No posts yet. Be the first! Tap + to share a photo.':'Nothing in '+esc(S.cat)+' yet. Be the first to post!'}</div>`);
}
function reelsView(){
  return `<div class="emptyp" style="padding-top:60px"><div class="eic">🎬</div><h3>Reels are coming soon</h3><p>Video upload needs extra storage. It will arrive in a later update.</p></div>`;
}
function chatId(a,b){return [a,b].sort().join('_')}
function chatView(){
  if(mem.thread){
    const u=user(mem.thread),msgs=mem.msgs||[];
    return `<div class="thread"><div class="thead"><button class="iconbtn" data-back="1" aria-label="Back">${ic('back')}</button>${avatar(u,40)}<div style="flex:1"><b>${esc(u.name)}</b><br><small>@${esc(u.handle)}</small></div><button class="dots" data-pu="${u.id}" aria-label="More">⋯</button></div>
     <div class="msgs" id="msgs">${msgs.length?msgs.map(x=>`<div class="bub ${x.senderId===S.uid?'me':'them'}">${esc(x.text)}</div>`).join(''):`<div class="empty">Say hi to ${esc(u.name.split(' ')[0])} 👋</div>`}</div>
     <form class="mform" id="mf"><input id="mi" maxlength="300" placeholder="Message" autocomplete="off" aria-label="Message"><button class="btn" type="submit" aria-label="Send">${ic('send').replace('<svg','<svg style="width:20px;height:20px;stroke:#fff;fill:none;stroke-width:2.2"')}</button></form></div>`;
  }
  const chats=S.chats.filter(c=>c.last).sort((a,b)=>ms(b.updatedAt)-ms(a.updatedAt)).map(c=>({c,u:user(c.members.find(x=>x!==S.uid))})).filter(x=>!S.blocked[x.u.id]);
  const others=otherUsers();
  return `<h2 style="margin:4px 2px 12px">Messages</h2>`+
   (chats.length?chats.map(x=>`<button class="row" data-th="${x.u.id}">${avatar(x.u,48)}<div class="grow"><b>${esc(x.u.name)}</b><small>${esc(x.c.last)}</small></div></button>`).join(''):`<div class="empty">No chats yet. Pick someone below to say hi.</div>`)+
   `<div class="sec">Start a chat</div>`+(others.length?others.map(u=>`<button class="row" data-th="${u.id}">${avatar(u,40)}<div class="grow"><b>${esc(u.name)}</b><small>@${esc(u.handle)}</small></div></button>`).join(''):'<div class="empty">Nobody else has joined yet. Invite friends with WhatsApp!</div>');
}
function personRow(u,extra=''){const f=S.following[u.id];
  return `<div class="row">${avatar(u,40)}<div class="grow"><b>${esc(u.name)}</b><small>@${esc(u.handle)} · ${esc((u.cats||[]).slice(0,2).join(', '))}</small></div><button class="btn sm ${f?'ghost':''}" data-fol="${u.id}">${f?'Following':'Follow'}</button>${extra}</div>`}
function resultsHTML(q){
  q=(q||'').trim().toLowerCase();
  const cats=CATS.slice(1).filter(c=>!q||c.toLowerCase().includes(q));
  const ppl=q?otherUsers().filter(u=>(u.name+' '+u.handle+' '+(u.cats||[]).join(' ')).toLowerCase().includes(q)):[];
  const posts=q?S.posts.filter(p=>visible(p)&&(p.cap+' '+p.cat+' '+user(p.authorId).handle).toLowerCase().includes(q)).slice(0,6):[];
  let h='';
  if(cats.length)h+=`<div class="sec" style="margin:4px 2px">Channels</div><div class="pick" style="justify-content:flex-start">${cats.map(c=>`<button class="chip" data-sc="${c}">${ART[c]?ART[c][0]+' ':''}${c}</button>`).join('')}</div>`;
  if(ppl.length)h+=`<div class="sec" style="margin:8px 2px 4px">People</div>`+ppl.map(u=>personRow(u,`<button class="btn sm ghost" data-th="${u.id}">Chat</button>`)).join('');
  if(posts.length)h+=`<div class="sec" style="margin:8px 2px 4px">Posts</div>`+posts.map(p=>`<button class="row" data-sc="${p.cat}">${avatar(user(p.authorId),48)}<div class="grow"><b>@${esc(user(p.authorId).handle)}</b><small>${esc(p.cap)}</small></div></button>`).join('');
  return h||`<div class="empty">No results for "${esc(q)}". Try a channel like Music or Food.</div>`;
}
function exploreBody(q){
  if((q||'').trim())return resultsHTML(q);
  const tiles=S.posts.filter(p=>visible(p)&&okImg(p.img)).slice(0,18);
  const people=otherUsers().slice(0,6);
  return (tiles.length?`<div class="egrid">${tiles.map(p=>`<button class="etile" data-sc="${p.cat}" aria-label="${p.cat}">${`<img alt="" src="${p.img}">`}</button>`).join('')}</div>`:'<div class="empty">Photos from everyone will show here.</div>')+
   (people.length?`<div class="sec">People to follow</div>`+people.map(u=>personRow(u)).join(''):'');
}
function exploreView(){
  return `<div class="sfield" style="margin-top:4px">${ic('search')}<input id="sq" type="search" autocomplete="off" placeholder="Search channels and people" aria-label="Search"></div><div id="sres">${exploreBody('')}</div>`;
}
function profileView(){
  const me=user(S.uid);Object.assign(me,S.me||{});const mine=S.posts.filter(p=>p.authorId===S.uid);
  const wa='https://wa.me/?text='+encodeURIComponent(`Follow me on Relsh Klik: @${me.handle}\n${PLAY_LINK}`);
  const grid=mine.length?`<div class="grid">${mine.map(p=>{const c=ART[p.cat]||ART.Music;return `<div class="art">${okImg(p.img)?`<img alt="" src="${p.img}">`:`<div style="width:100%;height:100%;display:grid;place-items:center;background:linear-gradient(135deg,${c[1]},${c[2]})">${c[0]}</div>`}</div>`}).join('')}</div>`:
   `<div class="emptyp"><div class="eic">📸</div><h3>Create your first post</h3><p>Share your first moment on Relsh Klik.</p><button class="btn" id="fp">Create</button></div>`;
  return `<div class="phrow"><b>@${esc(me.handle)}</b><button class="iconbtn" id="menu" aria-label="Menu">${ic('menu')}</button></div>
   <div class="phd">${avatar(me,78)}<div class="stats"><div><b>${mine.length}</b><small>posts</small></div><div><b>${fmt(S.followersN)}</b><small>followers</small></div><div><b>${Object.keys(S.following).length}</b><small>following</small></div></div></div>
   <div class="pname"><b>${esc(me.name)}</b><span style="color:var(--muted)">${esc(me.bio||'')}</span><div>${(me.cats||[]).length?me.cats.map(c=>`<span class="pill">${esc(c)}</span>`).join(''):'<span class="pill">All</span>'}</div></div>
   <div class="dash"><b>Your dashboard</b><span>${fmt(S.followersN)} followers · ${mine.length} posts</span></div>
   <div class="pbtns"><button id="editp">Edit profile</button><a id="shp" target="_blank" rel="noopener" href="${wa}">Share profile</a></div>
   <div class="ptabs"><button class="on" aria-label="Posts">${ic('grid')}</button></div>${grid}
   <div class="sec">People to follow</div>`+(otherUsers().length?otherUsers().map(u=>personRow(u)).join(''):'<div class="empty">Invite friends to join Relsh Klik!</div>');
}
const sheet=inner=>`<div class="sheet"><div>${inner}</div></div>`;
const head=(t,id)=>`<div style="display:flex;justify-content:space-between;align-items:center"><h2>${t}</h2><button class="iconbtn" id="${id}" aria-label="Close">✕</button></div>`;
function createSheet(){
  return sheet(head('New post','sx')+`<label class="drop" for="file">${mem.media?`<img alt="Preview" src="${mem.media}">`:'Tap to choose a photo from your phone'}</label><input type="file" id="file" hidden accept="image/*">
   <textarea id="cap" maxlength="200" placeholder="Write a caption..."></textarea><div class="small">Category</div><div class="pick" id="pc">${CATS.slice(1).map((c,i)=>`<button class="chip ${i===0?'on':''}" data-c="${c}">${c}</button>`).join('')}</div>
   <div class="small" style="margin:6px 0">Video reels are coming in a later update.</div><button class="btn" id="share">${mem.busy?'Posting...':'Share'}</button>`);
}
function cmSheet(){
  const rows=(mem.cmts||[]).map(c=>`<div class="cmrow"><b>${esc(c.handle)}</b> ${esc(c.text)}<small>${ago(c.createdAt)}</small></div>`).join('');
  return sheet(head('Comments','cmx')+`<div class="cmlist">${rows||'<div class="empty">No comments yet.</div>'}</div><form class="cform" id="cmf"><input id="cmi" maxlength="120" placeholder="Add a comment" aria-label="Comment"><button class="btn sm" type="submit">Post</button></form>`);
}
function pmSheet(){
  const t=mem.pm;if(!t)return '';
  if(t.step==='reason'){
    return sheet(head('Why are you reporting this?','pmx')+`<div class="reasons">${REASONS.map(r=>`<button class="chip" data-rr="${esc(r)}">${esc(r)}</button>`).join('')}</div><div class="small">Our team reviews reports and removes content that breaks the rules.</div>`);
  }
  const mine=t.kind==='post'&&t.owner===S.uid;
  return sheet(head('Options','pmx')+(mine?`<button class="mrow warn" id="delpost">Delete this post</button>`:`<button class="mrow" id="rep">Report ${t.kind==='post'?'post':'user'}</button><button class="mrow" id="blk">Block @${esc(user(t.owner).handle)}</button>`));
}
function aboutSheet(){
  return sheet(head('About Relsh Klik','aboutx')+`<div class="about"><div class="ver"><span>Version</span><b>${VER}</b></div><div class="ver"><span>Released</span><b>${dfmt(REL)}</b></div><div class="ver"><span>Next update (every 2 months)</span><b>${dfmt(NEXT)}</b></div>
   <p class="small" style="text-align:left">${daysLeft()} days to go. Planned: reels (video), stories, and notifications.</p></div>`);
}
function menuSheet(){
  return sheet(head('Menu','menux')+`<button class="mrow" id="theme">${ic('moon')}Dark or light mode</button><button class="mrow" id="about">${ic('grid')}App info and updates</button>
   <a class="mrow linkrow" href="privacy.html">${ic('menu')}Privacy Policy and Rules</a><button class="mrow" id="logout">${ic('back')}Log out</button><button class="mrow warn" id="delacc">${ic('plus')}Delete my account</button>`);
}
function editSheet(){
  const m=S.me||{};
  return sheet(head('Edit profile','editx')+`<input class="plain" id="en" maxlength="24" placeholder="Name" value="${esc(m.name)}"><textarea class="plain" id="eb" maxlength="80" placeholder="Short bio">${esc(m.bio||'')}</textarea><button class="btn" id="esave">Save</button>`);
}
function delSheet(){
  return sheet(head('Delete account?','delx')+`<p class="small" style="text-align:left">This permanently deletes your profile and your posts. This cannot be undone.</p><button class="btn" style="background:#c0392b" id="delgo">${mem.busy?'Deleting...':'Yes, delete everything'}</button><button class="small" id="delx2">No, keep my account</button>`);
}

/* ---------- shell ---------- */
function typing(){const a=document.activeElement;return !!(a&&$('app').contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&a.value&&a.type!=='file')}
function rr(){if(typing()){pending=true;return}render()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(pending&&!typing()){pending=false;render()}},250));
function render(force){
  const app=$('app');pending=false;
  if(!S.uid||!S.me){app.innerHTML=authView();authBind();return}
  const v=$('view'),sy=v?v.scrollTop:0,key=S.tab+'|'+mem.thread;
  const t=S.tab,main=t==='home'?homeView():t==='reels'?reelsView():t==='chat'?chatView():t==='explore'?exploreView():profileView();
  const nav=[['home','home'],['reels','reel'],['chat','chat'],['explore','search'],['me','user']];
  app.innerHTML=`<div class="top"><button class="iconbtn" id="plus" aria-label="Create">${ic('plus')}</button><div class="logo">Relsh Klik<span>.</span></div><button class="iconbtn" id="notif" aria-label="Notifications">${ic('heart')}</button></div>
   <div class="view" id="view">${main}</div><nav class="nav" aria-label="Main">${nav.map(n=>`<button data-nav="${n[0]}" class="${t===n[0]?'on':''}" aria-label="${n[0]}">${ic(n[1])}</button>`).join('')}</nav>`+
   (mem.sheet?createSheet():'')+(mem.cpost?cmSheet():'')+(mem.pm?pmSheet():'')+(mem.about?aboutSheet():'')+(mem.menu?menuSheet():'')+(mem.edit?editSheet():'')+(mem.del?delSheet():'');
  if(mem.sheet)bindCreate();
  const nv=$('view');if(nv&&mem.lastKey===key)nv.scrollTop=sy;mem.lastKey=key;
  const m=$('msgs');if(m)m.scrollTop=m.scrollHeight;
}

/* ---------- create post ---------- */
function shrink(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
  const m=720,s=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.7))};im.src=r.result};r.readAsDataURL(file)}
function bindCreate(){
  $('sx').onclick=()=>{mem.sheet=false;mem.media=null;mem.capDraft='';render(true)};
  $('pc').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;[...$('pc').children].forEach(x=>x.classList.remove('on'));b.classList.add('on')};
  $('file').onchange=function(){const f=this.files[0];if(!f)return;mem.capDraft=$('cap').value;shrink(f,u=>{mem.media=u;render(true)})};
  if(mem.capDraft)$('cap').value=mem.capDraft;
  $('share').onclick=async()=>{
    if(mem.busy)return;if(!mem.media){toast('Choose a photo first');return}
    if(mem.media.length>900000){toast('Photo is too big. Try another one');return}
    const cap=$('cap').value.trim(),cat=($('pc').querySelector('.on')||{}).dataset.c||'Music';
    mem.busy=true;render(true);
    try{await addDoc(collection(db,'posts'),{authorId:S.uid,cat,cap:cap||'My new post ✨',img:mem.media,kind:'photo',createdAt:serverTimestamp()});
      mem.sheet=false;mem.media=null;mem.capDraft='';S.tab='home';S.cat='All';toast('Posted! 🎉')}catch(e){toast(errMsg(e))}
    mem.busy=false;render(true)};
}

/* ---------- actions ---------- */
async function toggleFollow(id){
  const f=!S.following[id];
  if(f)S.following[id]=true;else delete S.following[id];render(true);
  try{const b=writeBatch(db);const a=doc(db,'users',S.uid,'following',id),c=doc(db,'users',id,'followers',S.uid);
    if(f){b.set(a,{at:serverTimestamp()});b.set(c,{at:serverTimestamp()})}else{b.delete(a);b.delete(c)}
    await b.commit();toast(f?'You follow '+user(id).name+' ✅':'Unfollowed')}catch(e){toast(errMsg(e))}
}
async function toggleLike(id){
  const m=meta[id]||(meta[id]={likes:0,liked:false,comments:0});m.liked=!m.liked;m.likes+=m.liked?1:-1;render(true);
  try{const r=doc(db,'posts',id,'likes',S.uid);if(m.liked)await setDoc(r,{at:serverTimestamp()});else await deleteDoc(r)}catch(e){toast(errMsg(e))}
}
function openComments(id){
  mem.cpost=id;mem.cmts=[];if(unsubCm)unsubCm();
  unsubCm=onSnapshot(query(collection(db,'posts',id,'comments'),orderBy('createdAt'),limit(100)),s=>{mem.cmts=s.docs.map(d=>d.data({serverTimestamps:'estimate'}));if(meta[id])meta[id].comments=s.size;rr()},()=>{});
  render(true);
}
function closeComments(){if(unsubCm)unsubCm();unsubCm=null;mem.cpost=null;render(true)}
async function openThread(uid){
  mem.thread=uid;mem.msgs=[];S.tab='chat';mem.search=false;render(true);
  const cid=chatId(S.uid,uid);
  try{await setDoc(doc(db,'chats',cid),{members:[S.uid,uid]},{merge:true})}catch(e){toast(errMsg(e));return}
  if(unsubThread)unsubThread();
  unsubThread=onSnapshot(query(collection(db,'chats',cid,'messages'),orderBy('createdAt'),limit(200)),s=>{mem.msgs=s.docs.map(d=>d.data({serverTimestamps:'estimate'}));rr()},e=>toast(errMsg(e)));
}
function closeThread(){if(unsubThread)unsubThread();unsubThread=null;mem.thread=null;mem.msgs=[];render(true)}
async function sendMsg(text){
  const cid=chatId(S.uid,mem.thread);
  try{await setDoc(doc(db,'chats',cid),{members:[S.uid,mem.thread],last:text.slice(0,60),updatedAt:serverTimestamp()},{merge:true});
    await addDoc(collection(db,'chats',cid,'messages'),{senderId:S.uid,text,createdAt:serverTimestamp()})}catch(e){toast(errMsg(e))}
}
async function sendReport(reason){
  const t=mem.pm;
  try{await addDoc(collection(db,'reports'),{reporterId:S.uid,type:t.kind,targetId:t.id,targetUserId:t.owner,reason,createdAt:serverTimestamp()});toast('Thanks. We will review this.')}catch(e){toast(errMsg(e))}
  mem.pm=null;render(true);
}
async function blockUser(uid){
  try{const b=writeBatch(db);b.set(doc(db,'users',S.uid,'blocked',uid),{at:serverTimestamp()});b.delete(doc(db,'users',S.uid,'following',uid));b.delete(doc(db,'users',uid,'followers',S.uid));await b.commit();
    if(mem.thread===uid)closeThread();toast('Blocked. You will not see their posts.')}catch(e){toast(errMsg(e))}
  mem.pm=null;render(true);
}
async function deletePost(id){
  try{await deleteDoc(doc(db,'posts',id));toast('Post deleted')}catch(e){toast(errMsg(e))}
  mem.pm=null;render(true);
}
async function deleteAccount(){
  mem.busy=true;render(true);
  try{
    const posts=await getDocs(query(collection(db,'posts'),where('authorId','==',S.uid)));
    for(const d of posts.docs)await deleteDoc(d.ref);
    for(const col of ['following','blocked']){const s=await getDocs(collection(db,'users',S.uid,col));for(const d of s.docs)await deleteDoc(d.ref)}
    await deleteDoc(doc(db,'users',S.uid));
    try{await deleteUser(auth.currentUser)}
    catch(e){if(e.code==='auth/requires-recent-login'){try{localStorage.setItem('rk.del','1')}catch(_){}toast('Please log in once more to finish deleting your account');await signOut(auth)}else throw e}
  }catch(e){toast(errMsg(e))}
  mem.busy=false;mem.del=false;mem.menu=false;render(true);
}

/* ---------- events ---------- */
const app=$('app');
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if((b=t.closest('[data-nav]'))){S.tab=b.dataset.nav;if(mem.thread)closeThread();else render(true);return}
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
  if((b=t.closest('[data-th]'))){openThread(b.dataset.th);return}
  if(t.closest('[data-back]')){closeThread();return}
  if((b=t.closest('[data-sc]'))){S.cat=b.dataset.sc;S.tab='home';render(true);return}
  if(t.closest('#about')){mem.menu=false;mem.about=true;render(true);return}
  if(t.closest('#aboutx')){mem.about=false;render(true);return}
  if(t.closest('#plus')||t.closest('#fp')){mem.sheet=true;render(true);return}
  if(t.closest('#notif')){toast('No new notifications yet');return}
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
app.addEventListener('input',e=>{if(e.target.id==='sq')$('sres').innerHTML=exploreBody(e.target.value)});
app.addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;
  if(f.id==='cmf'){const i=$('cmi'),v=i.value.trim();if(!v)return;i.value='';
    addDoc(collection(db,'posts',mem.cpost,'comments'),{authorId:S.uid,handle:(S.me||{}).handle||'user',text:v,createdAt:serverTimestamp()}).catch(er=>toast(errMsg(er)));return}
  if(f.id==='mf'){const i=$('mi'),v=i.value.trim();if(!v)return;i.value='';sendMsg(v);i.focus()}
});

/* ---------- start ---------- */
onAuthStateChanged(auth,async u=>{
  if(!u){S.uid=null;S.me=null;stopData();mem.step='phone';mem.busy=false;mem.thread=null;mem.sheet=mem.menu=mem.about=mem.edit=mem.del=mem.pm=mem.cpost=false;render(true);return}
  let pend=false;try{pend=localStorage.getItem('rk.del')==='1'}catch(_){}
  if(pend){try{localStorage.removeItem('rk.del')}catch(_){};try{await deleteUser(u);toast('Your account was deleted');return}catch(_){}}
  S.uid=u.uid;
  try{const s=await getDoc(doc(db,'users',u.uid));
    if(s.exists()){S.me=s.data();startData()}else{S.me=null;mem.step='setup';
      unsubs.push(onSnapshot(query(collection(db,'users'),limit(300)),x=>{S.users={};x.forEach(d=>S.users[d.id]=d.data())},()=>{}))}
  }catch(e){toast(errMsg(e));mem.step='setup'}
  render(true);
});
render(true);
