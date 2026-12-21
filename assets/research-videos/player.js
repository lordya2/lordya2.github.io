(() => {
'use strict';
const root=document.getElementById('videos');
if (!root) return;
const $=id=>document.getElementById('rv-'+id);
const D=JSON.parse($('catalog').textContent);
const video=$('screen'),cover=$('poster');
const icon=(name)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+({
play:'<path fill="currentColor" d="M6 4v16l13-8z"/>',
open:'<path d="M13 4h7v7M20 4L10 14M9 5H4v15h15v-5"/>',
doc:'<rect x="5" y="3" rx="2" width="14" height="18"/><path d="M9 8h6M9 12h6M9 16h4"/>',
vol:'<path d="M3 9v6h4l5 4V5L7 9zM16 8q4 4 0 8M19 5q7 7 0 14"/>',
silent:'<path d="M3 9v6h4l5 4V5L7 9zM16 9l6 6M16 15l6-6"/>',
quote:'<path d="M3 13V6h7v8q0 4-6 5M3 13h7M14 13V6h7v8q0 4-6 5M14 13h7"/>'
})[name]+'</svg>';
const initial = new URLSearchParams(location.search).get('video');
let current = Math.max(0, D.findIndex(d => d.id === initial));
const englishHome = root.lang === 'en';
let L = englishHome ? 0 : 1;
let active = -1;
const time=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const say=(a,b)=>L?b:a;
function make(tag,parent,cl,text){const el=document.createElement(tag);el.className=cl||'';if(text)el.textContent=text;parent.appendChild(el);return el}
function cur(){return D[current]}
function name(d){return d.question[L]}
function buttonLabel(d){return d.voice?say('English audio','영어 음성'):say('Captions only','자막 전용')}
function focusVideo(){if($('mainvideo').getBoundingClientRect().top<85||video.getBoundingClientRect().bottom>innerHeight)$('mainvideo').scrollIntoView({block:'start'})}
function playAt(sec=0){
 const d=cur();
 $('error').hidden=true;
 if(video.dataset.id!==d.id){video.src=d.video;video.dataset.id=d.id;video.load()}
 video.hidden=false;cover.hidden=true;video.currentTime=sec;
 const playback=video.play();if(playback)playback.catch(err=>{
   if(err.name!=='AbortError' && video.dataset.id===d.id) $('error').hidden=false;
 });
}
function choose(i,play){
 if(i!==current){video.pause();video.hidden=true;cover.hidden=false;video.removeAttribute('src');delete video.dataset.id;video.load();current=i}
 $('error').hidden=true;
 update();
 // Preserve the selected paper when a visitor copies the page address.
 const address=new URL(location.href);
 address.searchParams.set('video',cur().id);
 address.hash='videos';
 try { history.replaceState(history.state,'',address) } catch (_) {}
 if(play){playAt();focusVideo();video.focus({preventScroll:true})}
}
function renderLists(){
 $('playlist').replaceChildren();
 D.forEach((d,i)=>{
 const b=make('button',$('playlist'),'entry');b.type='button';
 b.setAttribute('aria-label',say('Play ','재생 ')+name(d)+(englishHome?' · '+d.abbr+' · '+d.year:'')+' · '+buttonLabel(d));b.onclick=()=>choose(i,true);
 const im=make('img',b,'thumb');im.loading='lazy';im.alt='';im.src=d.cover;
 const wrap=make('span',b);
 if (englishHome) make('span',wrap,'paper-venue',d.abbr+' · '+d.year).lang='en';
 make('span',wrap,'topic',name(d));
 make('span',wrap,'label').innerHTML=icon(d.voice?'vol':'silent')+time(d.duration)+' · '+buttonLabel(d);
 });
}
function transcript(){
 active=-1;$('lines').replaceChildren();$('tt').textContent=say('Transcript','한영 대본')+' · '+name(cur());
 cur().subs.forEach(([at,en,ko])=>{
 let btn=make('button',$('lines'),'line');make('span',btn,'time',time(at));make('span',btn,'',en).lang='en';make('span',btn,'',ko).lang='ko';
 btn.onclick=()=>{playAt(at);focusVideo();video.focus({preventScroll:true})};
 });
}
function update(){
 let d=cur();
 $('mainimage').src=d.cover;$('question').textContent=name(d);$('question').classList.toggle('long',name(d).length>(L?22:36));
 $('category').textContent=d.topic[L];$('journal').replaceChildren(d.abbr, document.createElement('i'), String(d.year));
 $('sound').innerHTML=icon(d.voice?'vol':'silent')+(d.voice?say('AI narration using my voice','제 목소리로 합성한 영어 내레이션'):say('Captions only · No audio','무음 · 한영 자막 전용'));
 $('abstract').textContent=d.summary[L];$('doi').href=d.url;$('doi').innerHTML=say('Read paper','논문 원문')+icon('open');
 $('play').innerHTML=icon('play')+say('Play','재생')+'<em>'+time(d.duration)+'</em>';
 cover.setAttribute('aria-label',say('Play ','재생 ')+name(d));video.setAttribute('aria-label',name(d));
 $('direct').href=d.video;$('direct').textContent=say('Open the video file','영상 파일 직접 열기');
 $('citation').href='/pages/research.html#publication-'+d.id;$('citation').innerHTML=icon('quote')+say('Citation','서지 정보');
 Array.from($('playlist').children).forEach((x,i)=>x.setAttribute('aria-pressed',String(i===current)));
 transcript();updateToggle();
}
function updateToggle(){
 $('toggle').setAttribute('aria-expanded',String(!$('trans').hidden));
 $('toggle').innerHTML=icon('doc')+($('trans').hidden?say('Transcript','한영 대본'):say('Hide transcript','대본 닫기'));
}
function redraw(){
 root.lang=L?'ko':'en';
 $('featured').textContent=say(englishHome ? 'Featured Research & Videos' : 'Selected research','주요 연구');
 $('description').textContent=say('Five papers · English and Korean captions','논문 5편 · 영어 및 한국어 자막');
 $('lang').textContent=say('한국어','English');
 $('lang').lang=L?'en':'ko';
 $('playlist').setAttribute('aria-label',say('Research video playlist','연구 영상 목록'));
 root.querySelector('h2').innerHTML=say('Research in <span>60 Seconds</span>','<span>60초</span>로 보는 연구');
 renderLists();
 update();
}
cover.onclick=()=>{playAt();video.focus({preventScroll:true})};
$('toggle').onclick=()=>{
 $('trans').hidden=!$('trans').hidden;
 updateToggle();
 if(!$('trans').hidden) $('trans').scrollIntoView({block:'start'});
};
$('lang').onclick=()=>{L=1-L;redraw()};
video.ontimeupdate=()=>{
 const ix=cur().subs.filter(x=>x[0]<=video.currentTime+.001).length-1;
 if(ix!==active){
  const rows=$('lines').children;
  rows[active]?.classList.remove('current');
  rows[ix]?.classList.add('current');
  active=ix;
 }
};
video.onerror=()=>{if(video.dataset.id) $('error').hidden=false};
video.onended=()=>{video.hidden=true;cover.hidden=false};
redraw();
$('fallback').hidden=true;
$('stage').hidden=false;
$('lang').hidden=false;
})();
