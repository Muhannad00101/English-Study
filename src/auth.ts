import './auth.css';
type U={id:string;email?:string;user_metadata?:{full_name?:string;name?:string}};
type S={access_token:string;refresh_token:string;expires_at?:number;expires_in?:number;user:U};
type E={VITE_SUPABASE_URL?:string;VITE_SUPABASE_ANON_KEY?:string};
const env=((import.meta as ImportMeta&{env?:E}).env||{}) as E,base=(env.VITE_SUPABASE_URL||'').replace(/\/+$/,''),key=env.VITE_SUPABASE_ANON_KEY||'',sk='m-lingo-auth-session-v1';
let session:S|null=null,root:HTMLDivElement|null=null,timer=0,busy=false;
const h=(t?:string)=>({apikey:key,Authorization:'Bearer '+(t||key),'Content-Type':'application/json'});
const esc=(v:string)=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c));
function save(s:S|null){session=s;if(s)localStorage.setItem(sk,JSON.stringify(s));else localStorage.removeItem(sk);}
function read():S|null{try{const x=localStorage.getItem(sk);return x?JSON.parse(x) as S:null;}catch{return null;}}
async function req(path:string,data:unknown){const r=await fetch(base+'/auth/v1/'+path,{method:'POST',headers:h(),body:JSON.stringify(data||{})}),d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.msg||d.message||d.error_description||'تعذر إكمال الطلب.');return d;}
function msg(text:string,kind='error'){const e=root?.querySelector<HTMLElement>('[data-msg]');if(e){e.textContent=text;e.className='ml-auth-message '+kind;e.hidden=false;}}
function show(mode:'login'|'signup'|'reset'='login'){
 if(!root)return;const su=mode==='signup',re=mode==='reset';
 root.innerHTML=[
 '<div class="ml-auth-shell" dir="rtl"><section class="ml-auth-card"><div class="ml-auth-brand"><i>M</i><div><b>M-Lingo</b><small>تعلّم الإنجليزية خطوة بخطوة</small></div></div>',
 '<span class="ml-auth-kicker">YOUR LEARNING JOURNEY</span><h1>',re?'استعادة كلمة المرور':su?'ابدأ رحلتك معنا':'مرحباً بعودتك','</h1><p class="ml-auth-desc">',re?'أدخل بريدك لإرسال رابط الاستعادة.':su?'أنشئ حسابك واحفظ تقدمك في كل خطوة.':'سجّل دخولك وتابع رحلتك في تعلّم الإنجليزية.','</p>',
 '<div class="ml-auth-message" data-msg hidden></div><form id="ml-auth-form">',
 su?'<label>الاسم الكامل<input name="name" autocomplete="name" minlength="2" required placeholder="اكتب اسمك"></label>':'',
 '<label>البريد الإلكتروني<input name="email" type="email" autocomplete="email" required placeholder="name@example.com"></label>',
 re?'':'<label>كلمة المرور<input name="password" type="password" autocomplete="'+(su?'new-password':'current-password')+'" minlength="8" required placeholder="8 أحرف على الأقل"></label>',
 !su&&!re?'<button type="button" class="ml-auth-link" data-mode="reset">نسيت كلمة المرور؟</button>':'',
 '<button class="ml-auth-submit" type="submit">',re?'إرسال رابط الاستعادة':su?'إنشاء حساب ←':'تسجيل الدخول ←','</button></form>',
 !re?'<div class="ml-auth-divider">أو</div><button class="ml-google-button" data-google type="button">المتابعة باستخدام Google</button>':'',
 '<div class="ml-auth-switch">',su||re?'لديك حساب؟':'ليس لديك حساب؟',' <button type="button" data-mode="',su||re?'login':'signup','">',su||re?'تسجيل الدخول':'إنشاء حساب','</button></div>',
 '<div class="ml-auth-aside"><div class="ml-auth-book">M<span>LINGO</span></div><h2>كل يوم تتعلّم فيه،<br>تقترب من الطلاقة.</h2><p>تقدمك محفوظ وينتظرك على كل أجهزتك.</p></div></section></div>'
 ].join('');
 root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.mode as 'login'|'signup'|'reset')));
 root.querySelector('[data-google]')?.addEventListener('click',()=>location.href=base+'/auth/v1/authorize?provider=google&redirect_to='+encodeURIComponent(location.origin+location.pathname));
 root.querySelector<HTMLFormElement>('#ml-auth-form')?.addEventListener('submit',async e=>{
  e.preventDefault();const f=e.currentTarget as HTMLFormElement,d=new FormData(f),email=String(d.get('email')||'').trim().toLowerCase(),password=String(d.get('password')||''),name=String(d.get('name')||''),b=f.querySelector<HTMLButtonElement>('button[type=submit]');
  if(b){b.disabled=true;b.textContent='لحظة من فضلك…';}const box=root?.querySelector<HTMLElement>('[data-msg]');if(box)box.hidden=true;
  try{if(re){await req('recover',{email,redirect_to:location.origin+location.pathname});msg('إذا كان البريد مسجلاً، سيصلك رابط الاستعادة.','success');}
  else if(su){const x=await req('signup',{email,password,data:{full_name:name,name}});if(x.access_token){save({...x,expires_at:Math.floor(Date.now()/1000)+(x.expires_in||3600)});await enter();}else msg('تم إنشاء الحساب. تحقق من بريدك ثم سجّل الدخول.','success');}
  else{const x=await req('token?grant_type=password',{email,password});save({...x,expires_at:Math.floor(Date.now()/1000)+(x.expires_in||3600)});await enter();}}
  catch(x){msg(x instanceof Error?x.message:'تعذر إكمال الطلب.');}finally{if(b?.isConnected){b.disabled=false;b.textContent=re?'إرسال رابط الاستعادة':su?'إنشاء حساب ←':'تسجيل الدخول ←';}}
 });
}
function setup(){if(root)root.innerHTML='<div class="ml-auth-shell" dir="rtl"><section class="ml-auth-card"><div class="ml-auth-brand"><i>M</i><b>M-Lingo</b></div><h1>باقي خطوة تقنية واحدة</h1><p class="ml-auth-desc">واجهة الحسابات جاهزة. أضف متغيري Supabase في إعدادات الاستضافة ثم أعد النشر.</p><div class="ml-config-steps"><code>VITE_SUPABASE_URL</code><code>VITE_SUPABASE_ANON_KEY</code><p>لا تستخدم مفتاح service_role في الواجهة.</p></div><a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">فتح Supabase ↗</a></section></div>';}
async function refresh(){if(!session?.refresh_token)return false;try{const x=await req('token?grant_type=refresh_token',{refresh_token:session.refresh_token});save({...x,expires_at:Math.floor(Date.now()/1000)+(x.expires_in||3600)});return true;}catch{save(null);return false;}}
async function valid(){if(!session)return false;return !session.expires_at||session.expires_at>Date.now()/1000+60||refresh();}
function snap(){const o:Record<string,string>={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith('m-lingo-')||k.startsWith('english-study-'))&&k!==sk){const v=localStorage.getItem(k);if(v!==null)o[k]=v;}}return o;}
function clearSnap(){const a:string[]=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&(k.startsWith('m-lingo-')||k.startsWith('english-study-'))&&k!==sk)a.push(k);}a.forEach(k=>localStorage.removeItem(k));}
async function sync(){if(!session||busy)return;busy=true;try{if(await valid()&&session)await fetch(base+'/rest/v1/user_progress?on_conflict=user_id',{method:'POST',headers:{...h(session.access_token),Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:session.user.id,payload:snap(),updated_at:new Date().toISOString()})});}catch(e){console.warn('M-Lingo sync',e);}finally{busy=false;}}
async function restore(){if(!session)return;try{const r=await fetch(base+'/rest/v1/user_progress?select=payload&user_id=eq.'+encodeURIComponent(session.user.id)+'&limit=1',{headers:h(session.access_token)});if(!r.ok)return;const rows=await r.json() as Array<{payload?:Record<string,string>}>;if(rows[0]?.payload&&Object.keys(rows[0].payload).length){clearSnap();Object.entries(rows[0].payload).forEach(([k,v])=>{if((k.startsWith('m-lingo-')||k.startsWith('english-study-'))&&typeof v==='string')localStorage.setItem(k,v);});}else await sync();}catch(e){console.warn('M-Lingo restore',e);}}
function watch(){const p=Storage.prototype as Storage&{__mlingo?:boolean};if(p.__mlingo)return;const old=Storage.prototype.setItem;Storage.prototype.setItem=function(k:string,v:string){old.call(this,k,v);if(this===localStorage&&(k.startsWith('m-lingo-')||k.startsWith('english-study-'))&&session){clearTimeout(timer);timer=window.setTimeout(()=>void sync(),1200);}};p.__mlingo=true;}
function account(){document.querySelector('#ml-account-control')?.remove();if(!session)return;const n=session.user.user_metadata?.full_name||session.user.user_metadata?.name||session.user.email||'حسابي',el=document.createElement('div');el.id='ml-account-control';el.innerHTML='<button class="ml-account-trigger"><b>'+esc(n.slice(0,1).toUpperCase())+'</b>'+esc(n.slice(0,22))+'⌄</button><div class="ml-account-menu" hidden><small>'+esc(session.user.email||'')+'</small><button data-logout>تسجيل الخروج</button></div>';document.body.append(el);const menu=el.querySelector<HTMLElement>('.ml-account-menu')!;el.querySelector('.ml-account-trigger')?.addEventListener('click',()=>menu.hidden=!menu.hidden);el.querySelector('[data-logout]')?.addEventListener('click',()=>void logout());}
async function enter(){if(!root||!session)return;await restore();root.remove();root=null;const app=document.querySelector<HTMLElement>('#app');if(app)app.style.visibility='visible';account();watch();void sync();}
async function logout(){if(session)try{await fetch(base+'/auth/v1/logout',{method:'POST',headers:h(session.access_token)});}catch{}save(null);document.querySelector('#ml-account-control')?.remove();const app=document.querySelector<HTMLElement>('#app');if(app)app.style.visibility='hidden';if(!root){root=document.createElement('div');root.id='ml-auth-root';document.body.append(root);}show('login');}
export async function initAuthGate(app:HTMLElement){app.style.visibility='hidden';root=document.createElement('div');root.id='ml-auth-root';document.body.append(root);if(!base||!key){setup();return;}const q=new URLSearchParams(location.hash.slice(1)),a=q.get('access_token'),r=q.get('refresh_token');if(a&&r){try{const x=await fetch(base+'/auth/v1/user',{headers:h(a)});if(x.ok){const user=await x.json() as U;save({access_token:a,refresh_token:r,expires_at:Number(q.get('expires_at'))||Date.now()/1000+3600,user});}}catch{}history.replaceState({},document.title,location.pathname+location.search);}session=read();if(session&&await valid())await enter();else show('login');}
