'use strict';
const c=window.INVITE, $=id=>document.getElementById(id);
const put=(id,value)=>$(id).textContent=value;
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
Object.entries(c.theme).forEach(([k,v])=>document.documentElement.style.setProperty('--'+k,v));
document.title=`${c.bride} & ${c.groom} | Wedding Invitation`;
put('introNames',`${c.bride} & ${c.groom}`);put('names',`${c.bride}\n&\n${c.groom}`);put('footerNames',`${c.bride} & ${c.groom}`);
['subtitle','dateLabel','story','venue','address'].forEach(k=>put(k,c[k]));$('map').href=c.mapUrl;
function photo(src,alt,cls){const img=el('img','',cls);img.src=src;img.alt=alt;img.loading='lazy';return img;}
if(c.coverPhoto)$('cover').append(photo(c.coverPhoto,'The couple','cover-photo'));
[[c.bride,c.brideFamily,c.bridePhoto],[c.groom,c.groomFamily,c.groomPhoto]].forEach(([name,family,src])=>{const d=el('div');d.append(src?photo(src,name,'portrait'):el('div','❦','portrait placeholder'),el('h3',name),el('p',family));$('couple').append(d)});
c.events.forEach(e=>{const d=el('article','','event');d.append(el('span',e.icon),el('h3',e.name),el('p',e.date),el('p',e.venue));$('eventList').append(d)});
if(c.gallery.length){$('gallerySection').hidden=false;c.gallery.forEach((src,i)=>$('gallery').append(photo(src,`Wedding memory ${i+1}`)))}
const audio=$('music'), musicButton=$('musicButton');if(c.music)audio.src=c.music;
function syncMusic(){musicButton.textContent=audio.paused?'♫':'Ⅱ';musicButton.setAttribute('aria-label',audio.paused?'Play music':'Pause music')}
audio.addEventListener('play',syncMusic);audio.addEventListener('pause',syncMusic);
async function playMusic(){try{await audio.play()}catch{syncMusic()}}
musicButton.addEventListener('click',()=>audio.paused?playMusic():audio.pause());
document.body.classList.add('locked');$('openInvite').addEventListener('click',()=>{$('intro').classList.add('closed');$('invitation').inert=false;document.body.classList.remove('locked');$('intro').hidden=true;if(c.music){musicButton.hidden=false;playMusic()}$('invitation').querySelector('a').focus({preventScroll:true})});
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e))}
function tick(){const ms=new Date(c.date).getTime()-Date.now();if(!Number.isFinite(ms)||ms<=0){put('countdown',ms<=0?'The celebration is here!':'Date to be announced');return}const s=Math.floor(ms/1000);const values=[Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60];$('countdown').replaceChildren(...values.map((v,i)=>{const d=el('div');d.append(el('strong',String(v).padStart(2,'0')),el('small',['Days','Hours','Minutes','Seconds'][i]));return d}))}tick();setInterval(tick,1000);
$('rsvp').addEventListener('submit',e=>{e.preventDefault();if(!/^\d{7,15}$/.test(c.whatsapp)){put('rsvpStatus','The host has not configured the RSVP number yet.');return}const f=new FormData(e.target);const message=`Wedding RSVP\nName: ${f.get('guest')}\nAttendance: ${f.get('attendance')}\nGuests: ${f.get('attendance')==='Regretfully declines'?0:f.get('guests')}`;window.open(`https://wa.me/${c.whatsapp}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');put('rsvpStatus','Please send the prepared message in WhatsApp.')});
$('share').addEventListener('click',async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);put('shareStatus','Invitation link copied.')}else put('shareStatus',location.href)}catch(e){if(e.name!=='AbortError')put('shareStatus',location.href)}});
