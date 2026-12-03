/* ===== Aditya Kumar portfolio: script.js =====
   Edit karne ke liye:
   - SK   : skills ki list (group name + items)
   - SEED : default projects (title t, description d, tags, live link, git link)
   - Contact details index.html mein dhoondo: 98785 30454 aur adityakumar987853@gmail.com
   Browser se add kiye gaye projects sirf us browser mein (localStorage) save hote hain. */
const SK=[['Programming',['Programming fundamentals','Logic building','Basic problem-solving']],['Web Development',['HTML','CSS','JavaScript (learning)']],['IT fundamentals',['Computer fundamentals','Data structures concepts','Database concepts','Computer networks']],['Productivity tools',['MS Word','PowerPoint','Internet research']]];
const SEED=[{t:'Personal Portfolio Website',d:'The site you’re on right now: responsive and animated, with a resume download and an add-project feature.',tags:['HTML','CSS','JavaScript'],live:'',git:''}];
const KEY='aditya_projects_v1';
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const safe=u=>/^https?:\/\//i.test(u)?u:'';
let projects;
try{const r=localStorage.getItem(KEY);projects=r?JSON.parse(r):null}catch(e){}
if(!Array.isArray(projects))projects=SEED.slice();
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(projects))}catch(e){}};

// theme, year, photo in resume card
const root=document.documentElement;
$('theme').onclick=()=>{const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;root.dataset.theme=dark?'light':'dark'};
$('yr').textContent=new Date().getFullYear();
$('rimg').src=document.querySelector('.photo img').src;

// skills
SK.forEach(([n,items])=>{const c=el('div','card');c.append(el('h3',null,n));const ch=el('div','chips');
items.forEach((s,i)=>{const p=el('span','pop',s);p.style.setProperty('--i',i);ch.append(p)});c.append(ch);$('skillList').append(c)});

// projects
function render(){
const g=$('projGrid');g.textContent='';
projects.forEach((p,i)=>{const c=el('article','card proj');c.append(el('h3',null,p.t),el('p',null,p.d));
const tg=el('div','tags');(p.tags||[]).forEach(t=>tg.append(el('span',null,t)));c.append(tg);
const l=el('div','links');
[['Live demo',p.live],['GitHub',p.git]].forEach(([n,u])=>{if(safe(u)){const a=el('a',null,n);a.href=u;a.target='_blank';a.rel='noopener';l.append(a)}});
{const x=el('button','del','Remove');x.onclick=()=>{if(confirm('Remove “'+p.t+'”?')){projects.splice(i,1);persist();render()}};l.append(x)}
if(l.children.length)c.append(l);g.append(c)});
const a=el('button','add');a.append(el('span',null,'+'),document.createTextNode('Add project'));a.onclick=()=>show(true);g.append(a);
}
function show(v){$('ov').classList.toggle('on',v);if(v){['pt','pd','pg','pl','pgit'].forEach(i=>$(i).value='');$('err').textContent='';$('pt').focus()}}
$('cancel').onclick=()=>show(false);
$('ov').onclick=e=>{if(e.target===$('ov'))show(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});
$('save').onclick=()=>{const t=$('pt').value.trim(),d=$('pd').value.trim(),live=$('pl').value.trim(),git=$('pgit').value.trim();
if(!t||!d){$('err').textContent='Add a project name and a short description.';return}
if((live&&!safe(live))||(git&&!safe(git))){$('err').textContent='Links must start with http:// or https://';return}
projects.push({t,d,tags:$('pg').value.split(',').map(s=>s.trim()).filter(Boolean).slice(0,6),live,git});persist();render();show(false)};
render();

// reveal, count-up, tilt
function count(e){const to=+e.dataset.to,dec=+e.dataset.dec||0;
if(matchMedia('(prefers-reduced-motion:reduce)').matches){e.textContent=to.toFixed(dec);return}
const t0=performance.now();(function f(t){const k=Math.min((t-t0)/1500,1);e.textContent=(to*(1-Math.pow(1-k,3))).toFixed(dec);if(k<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.num').forEach(count);io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(s=>io.observe(s));
const st=document.querySelector('.stage'),ph=document.querySelector('.photo');
if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
st.addEventListener('mousemove',e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;ph.style.transform='perspective(700px) rotateY('+x*10+'deg) rotateX('+(-y*8)+'deg)'});
st.addEventListener('mouseleave',()=>ph.style.transform='')}
