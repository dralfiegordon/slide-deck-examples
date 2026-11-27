'use strict';
// All product screens in this starter are fictional, local demonstrations.
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const slides = $$('.slide');
const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let current = 0, sequenceStep = 0, fanIndex = 1, transitionChoice = 'fade', transitionOverride = null;
let playing = false, autoTimer = null, walkTimer = null, walkStep = 0, walkPlaying = false;
let motionOff = mediaMotion.matches;
let autoRevealTimers = [];
function clearAutoReveals(){autoRevealTimers.forEach(clearTimeout);autoRevealTimers=[];}
const symbols = ['Aa','☼','✳','⌕','↔','123','▦','▯','◎','↗','⌕','▧','✳','▶','↗'];
function announce(message) { $('#status').textContent = message; }
function setPressed(buttons, selected) { buttons.forEach(b=>{const chosen=b===selected;b.classList.toggle('active',chosen);b.setAttribute('aria-pressed',String(chosen));}); }
function setMotion(value) {
  motionOff = value; document.body.classList.toggle('motion-off',value);
  $('#motion').textContent=value?'Motion off':'Motion on';
  $('#motion').setAttribute('aria-pressed',String(value));
  $('#motion').setAttribute('aria-label',value?'Enable motion':'Disable motion');
  if(value){setPlaying(false);stopWalk();setLightPaused(true);clearTimeout(lampTimer);if(slides[current].id==='lamp')showLamp(lampStep);}else if(slides[current].id==='light')setLightPaused(false);
}
function stopWalk(){walkPlaying=false;clearTimeout(walkTimer);walkTimer=null;$('#walk-play').textContent=walkStep===2?'Replay walkthrough':'Play walkthrough';}
function setPlaying(value){playing=value&&!motionOff;clearAutoReveals();clearTimeout(autoTimer);autoTimer=null;$('#autoplay').textContent=playing?'Pause':'Play';$('#autoplay').setAttribute('aria-pressed',String(playing));if(playing) scheduleAutoplay();}
function scheduleAutoplay(){
 clearTimeout(autoTimer);clearAutoReveals();if(!playing)return;
 const page=current, id=slides[page].id;
 const reveal={sequence:showSequence,walkthrough:showWalk,lamp:showLamp,'focus-tour':showFocus}[id];
 if(reveal)[1,2].forEach(step=>autoRevealTimers.push(setTimeout(()=>{if(playing&&current===page)reveal(step);},step*2500)));
 autoTimer=setTimeout(()=>{if(document.hidden||document.querySelector('dialog[open]')){setPlaying(false);return;}if(current===slides.length-1){setPlaying(false);return;}go(current+1,true);},8500);
}
function showSequence(step){sequenceStep=Math.max(0,Math.min(2,step));$$('[data-sequence]').forEach(el=>{const visible=Number(el.dataset.sequence)<=sequenceStep;el.classList.toggle('is-revealed',visible);el.setAttribute('aria-hidden',String(!visible));});$('#sequence-status').textContent='Step '+(sequenceStep+1)+' of 3';$('#sequence-next').disabled=sequenceStep===2;}
function showWalk(step){walkStep=Math.max(0,Math.min(2,step));$('.walk-window').dataset.walk=String(walkStep);$$('[data-walk-label]').forEach(e=>e.classList.toggle('active',Number(e.dataset.walkLabel)===walkStep));$('#walk-caption').textContent=['Choose a reusable direction.','Add it to your project.','The project is ready for review.'][walkStep];}
function go(index,automated=false,updateHash=true){
  if(!Number.isInteger(index)||index<0||index>=slides.length)return;
  const hadSlideFocus=slides[current].contains(document.activeElement);
  if(!automated)setPlaying(false);
  stopWalk();clearTimeout(lampTimer);cancelAnimationFrame(connectorFrame);setLightPaused(true);current=index;
  slides.forEach((slide,i)=>{slide.hidden=i!==index;slide.setAttribute('aria-hidden',String(i!==index));slide.classList.remove('enter-fade','enter-slide','enter-zoom');});
  const s=slides[current];s.scrollTop=0;void s.offsetWidth;
  if(!motionOff)s.classList.add('enter-'+(transitionOverride||s.dataset.transition));
  $('#effect-number').textContent=String(current+1).padStart(2,'0');$('#effect-name').textContent=s.dataset.name;$('#effect-hint').textContent=s.dataset.hint;
  $('#slide-count').textContent=String(current+1).padStart(2,'0')+' / '+slides.length;
  $('#progress-bar').style.width=((current+1)/slides.length*100)+'%';
  $('#previous').disabled=current===0;$('#next').disabled=current===slides.length-1;
  if(updateHash){try{history.replaceState(null,'','#slide-'+(current+1));}catch{}}
  if(s.id==='sequence')showSequence(0);if(s.id==='walkthrough')showWalk(0);
  if(s.id==='lamp')replayLamp();if(s.id==='light')replayLight();if(s.id==='focus-tour')showFocus(0);
  if(hadSlideFocus)$('#deck').focus({preventScroll:true});
  if(automated&&current===slides.length-1)setPlaying(false);else if(playing)scheduleAutoplay();
  announce('Slide '+(current+1)+' of '+slides.length+': '+s.dataset.name);
}
function hashIndex(){const match=location.hash.match(/^#slide-(\d+)$/);return match?Math.min(slides.length-1,Math.max(0,Number(match[1])-1)):0;}
function openDialog(id){setPlaying(false);stopWalk();setLightPaused(true);const dialog=$(id);if(!dialog.open)dialog.showModal();}
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
slides.forEach((s,i)=>{
 const b=make('button','gallery-item');b.setAttribute('aria-label','Go to slide '+(i+1)+': '+s.dataset.name);
 const art=make('div','gallery-art',symbols[i]);art.append(make('small','',String(i+1).padStart(2,'0')));const caption=make('div');caption.append(make('b','',s.dataset.name),make('p','',s.dataset.hint));b.append(art,caption);b.addEventListener('click',()=>{$('#gallery').close();go(i);});$('#gallery-grid').append(b);
 if(i<slides.length-1){const label=make('label');const checkbox=make('input');checkbox.type='checkbox';checkbox.value=String(i+1);checkbox.name='favourite';label.append(checkbox,make('span','',String(i+1).padStart(2,'0')+' · '+s.dataset.name));$('#favourites').append(label);}
});
$('#previous').addEventListener('click',()=>go(current-1));$('#next').addEventListener('click',()=>go(current+1));
$('#gallery-open').addEventListener('click',()=>openDialog('#gallery'));$$('[data-gallery]').forEach(b=>b.addEventListener('click',()=>openDialog('#gallery')));
$('#open-guide').addEventListener('click',()=>openDialog('#guide'));$$('[data-guide]').forEach(b=>b.addEventListener('click',()=>openDialog('#guide')));
$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.go))));
$$('.close-dialog').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}));
$('#motion').addEventListener('click',()=>setMotion(!motionOff));mediaMotion.addEventListener('change',e=>setMotion(e.matches));
$('#autoplay').addEventListener('click',()=>{if(motionOff){announce('Motion is off. Enable motion to play the slideshow.');return;}if(!playing&&current===slides.length-1)go(0);setPlaying(!playing);});
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else announce('Fullscreen is unavailable in this browser.');}catch{announce('Fullscreen is unavailable in this browser.');}}
$('#fullscreen').addEventListener('click',fullscreen);
window.addEventListener('hashchange',()=>{if(/^#slide-\d+$/.test(location.hash))go(hashIndex(),false,false);});
document.addEventListener('visibilitychange',()=>{if(document.hidden){setPlaying(false);stopWalk();setLightPaused(true);clearTimeout(lampTimer);}});
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,button,a,[contenteditable=true]'))return;
 if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();go(current+1);}
 if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();go(current-1);}
 if(e.key==='Home'){e.preventDefault();go(0);}if(e.key==='End'){e.preventDefault();go(slides.length-1);}
 if(e.key.toLowerCase()==='g')openDialog('#gallery');if(e.key.toLowerCase()==='f')fullscreen();
 if(e.key===' '){e.preventDefault();setPlaying(!playing);}
});
$('#compare-range').addEventListener('input',e=>{$('.comparison').style.setProperty('--split',e.target.value+'%');e.target.setAttribute('aria-valuetext',e.target.value+' percent before view');});
$('#sequence-next').addEventListener('click',()=>{setPlaying(false);showSequence(sequenceStep+1);});$('#sequence-reset').addEventListener('click',()=>showSequence(0));
const features={boards:{title:'A home for every idea.',label:'BOARDS',color:'orange',body:'A feature card can open a focused explanation, an interface preview and the next useful detail.',points:['Explain one feature at a time.','Keep the main slide easy to scan.','Return to the same place in the story.']},review:{title:'Feedback with context.',label:'REVIEW',color:'lilac',body:'Use this panel for a close-up of a product interaction, a short customer scenario or an annotated screenshot.',points:['Name the action the viewer is seeing.','Use real, permitted product materials.','Avoid promising capabilities that do not exist.']},library:{title:'Your next starting point.',label:'LIBRARY',color:'sage',body:'A reusable detail shell lets you add depth without turning the main presentation into a wall of text.',points:['Swap the example artwork for your interface.','Keep the explanation concise.','Use the same visual language throughout.']}};
$$('[data-feature]').forEach(b=>b.addEventListener('click',()=>{const f=features[b.dataset.feature];$('#feature-title').textContent=f.title;const content=make('div','feature-detail-content'),art=make('div','art '+f.color);art.append(make('i'));const copy=make('div');copy.append(make('p','eyebrow',f.label),make('h3','',f.title),make('p','',f.body));const ul=make('ul');f.points.forEach(p=>ul.append(make('li','',p)));copy.append(ul);content.append(art,copy);$('#feature-body').replaceChildren(content);openDialog('#feature-detail');}));
function screen(index){$$('[data-phone]').forEach(p=>p.classList.toggle('is-selected',Number(p.dataset.phone)===index));setPressed($$('[data-screen]'),$('[data-screen="'+index+'"]'));}
$$('[data-screen]').forEach(b=>b.addEventListener('click',()=>screen(Number(b.dataset.screen))));
function updateScenario(){const n=Number($('#project-range').value);$('#project-count').textContent=n;$('#asset-count').textContent=n*4;$('#review-count').textContent=n*8;const path=$('.chart-stroke'),point=path.getPointAtLength((n-1)/19*path.getTotalLength());$('#chart-point').setAttribute('cx',String(point.x));$('#chart-point').setAttribute('cy',String(point.y));}
$('#project-range').addEventListener('input',updateScenario);
const spots={overview:['The whole workspace gives the audience context before you zoom in.','01 / THE OVERVIEW'],projects:['Focus on the creative directions. Replace this mockup with a permitted product screenshot.','02 / CREATIVE DIRECTIONS'],tasks:['End the close-up with a clear next action. Motion should help the explanation.','03 / WHAT HAPPENS NEXT']};
$$('[data-spot]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.spot;$('.spotlight-frame').dataset.focus=id;$('#spot-description').textContent=spots[id][0];$('.spot-label').textContent=spots[id][1];setPressed($$('[data-spot]'),b);}));
function selectFan(index){fanIndex=index;const compact=window.matchMedia('(max-width:600px)').matches;const spread=compact?30:105,angle=compact?3:17;$$('[data-fan]').forEach((c,i)=>{const offset=i-index;const active=i===index;c.style.transform=active?'translateY(-12px) scale(1.03)':`translateX(${offset*spread}px) rotate(${offset*angle}deg) scale(.86)`;c.style.opacity=active?'1':'.65';c.classList.toggle('is-selected',active);c.setAttribute('aria-pressed',String(active));});setPressed($$('[data-fan-select]'),$('[data-fan-select="'+index+'"]'));}
$$('[data-fan]').forEach(b=>b.addEventListener('click',()=>selectFan(Number(b.dataset.fan))));$$('[data-fan-select]').forEach(b=>b.addEventListener('click',()=>selectFan(Number(b.dataset.fanSelect))));
$$('[data-transition-pick]').forEach(b=>b.addEventListener('click',()=>{transitionChoice=b.dataset.transitionPick;setPressed($$('[data-transition-pick]'),b);const card=$('#transition-card');card.className='';void card.offsetWidth;card.classList.add('preview-'+transitionChoice);$('#use-transition').textContent='Use '+transitionChoice+' across this deck';}));
$('#use-transition').addEventListener('click',()=>{transitionOverride=transitionChoice;$('#use-transition').textContent=transitionChoice.charAt(0).toUpperCase()+transitionChoice.slice(1)+' applied ✓';announce('The deck now uses '+transitionChoice+' transitions.');});$('#reset-transition').addEventListener('click',()=>{transitionOverride=null;$('#use-transition').textContent='Use '+transitionChoice+' across this deck';announce('Curated transitions restored.');});
function scheduleWalk(){clearTimeout(walkTimer);if(!walkPlaying)return;walkTimer=setTimeout(()=>{if(!walkPlaying||document.hidden||slides[current].id!=='walkthrough'){stopWalk();return;}if(walkStep<2){showWalk(walkStep+1);scheduleWalk();}else stopWalk();},1900);}
$('#walk-play').addEventListener('click',()=>{setPlaying(false);if(walkPlaying){stopWalk();return;}if(motionOff){showWalk((walkStep+1)%3);$('#walk-play').textContent='Show next state';return;}if(walkStep===2)showWalk(0);walkPlaying=true;$('#walk-play').textContent='Pause walkthrough';scheduleWalk();});$('#walk-reset').addEventListener('click',()=>{stopWalk();showWalk(0);});
window.addEventListener('resize',()=>selectFan(fanIndex));
$('#brief-mode').addEventListener('change',()=>{$('#favourite-fields').hidden=$('#brief-mode').value!=='choose';});
function createPrompt(){
 const product=$('#brief-product').value.trim(),outcome=$('#brief-outcome').value.trim(),materials=$('#brief-materials').value.trim();
 const favourites=$$('input[name=favourite]:checked').map(c=>{const i=Number(c.value)-1;return `${c.value}. ${slides[i].dataset.name}`;});
 const route=$('#brief-mode').value==='recommend'?'Recommend transitions and effects that support the story. Explain your choices briefly.':favourites.length?'Use these favourite patterns from the starter: '+favourites.join('; ')+'.':'Help me choose favourite patterns from the starter before adapting the deck.';
 return ['Use $slide-deck-examples to help me make my own HTML product presentation.','Product and audience: '+(product||'Help me define this.'),'Desired takeaway and next action: '+(outcome||'Help me define this.'),route,'Brand, materials and length: '+(materials||'Ask for the important missing details; use clearly labelled placeholders until I supply real materials.'),'Work in a new private project folder and preserve the original showcase. Use my supplied product facts and permitted assets. Do not carry fictional metrics or features into real claims.','Build the narrative first, then adapt the relevant slide shells. Keep keyboard navigation, readable mobile layouts and reduced-motion support. Preview the deck and check every interaction.','Deliver the editable source and a single offline HTML file with its assets embedded. If an asset cannot be embedded, explain the limitation and provide a complete local folder instead. Do not publish or connect accounts unless I ask.'].join('\n\n');
}
$('#brief-form').addEventListener('submit',e=>{e.preventDefault();$('#generated-prompt').value=createPrompt();$('#brief-form').hidden=true;$('#prompt-output').hidden=false;$('#generated-prompt').focus();});
$('#edit-brief').addEventListener('click',()=>{$('#brief-form').hidden=false;$('#prompt-output').hidden=true;$('#brief-product').focus();});
$('#copy-prompt').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#generated-prompt').value);$('#copy-status').textContent='Copied. Paste it into your AI assistant with the starter files.';}catch{$('#generated-prompt').focus();$('#generated-prompt').select();$('#copy-status').textContent='Your browser blocked automatic copying. The prompt is selected; use your usual Copy shortcut.';}});
$('#download-prompt').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([$('#generated-prompt').value+'\n'],{type:'text/plain;charset=utf-8'}));const a=make('a');a.href=u;a.download='my-presentation-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);});
// Lighting and focus examples. Entry timers are cancelled when the audience moves on.
let lampTimer=null,lampStep=0,connectorFrame=0;
const lampCopy=[
 ['01 / DISCOVER','Give the idea a stage.','The surrounding cards fall into shadow. A soft overhead beam draws your eye to the first idea.'],
 ['02 / SHAPE','Make the detail matter.','Lift one card, light its edge, then place the explanation beside it. The audience always knows where to look.'],
 ['03 / SHARE','End with a clear action.','Move the same lighting treatment to the final card. Reuse this sequence to tell a three-part product story.']
];
function showLamp(step){
 clearTimeout(lampTimer);lampStep=step;$('.lamp-stage').dataset.focus=String(step);
 $$('[data-lit]').forEach(c=>c.classList.toggle('is-lit',Number(c.dataset.lit)===step));
 setPressed($$('[data-lamp]'),$('[data-lamp="'+step+'"]'));
 const c=lampCopy[step];$('#lamp-label').textContent=c[0];$('#lamp-title').textContent=c[1];$('#lamp-copy').textContent=c[2];
 const note=$('.lamp-annotation');note.classList.remove('is-visible');void note.offsetWidth;note.classList.add('is-visible');
}
function replayLamp(){
 clearTimeout(lampTimer);$('.lamp-stage').dataset.focus='off';$$('[data-lit]').forEach(c=>c.classList.remove('is-lit'));$('.lamp-annotation').classList.remove('is-visible');
 if(motionOff)showLamp(lampStep);else lampTimer=setTimeout(()=>{if(slides[current].id==='lamp')showLamp(lampStep);},900);
}
$$('[data-lamp]').forEach(b=>b.addEventListener('click',()=>{setPlaying(false);showLamp(Number(b.dataset.lamp));}));
$('#lamp-replay').addEventListener('click',replayLamp);
function setLightPaused(paused){
 const value=paused||motionOff;$('.light-stage').classList.toggle('is-paused',value);
 $('#light-play').textContent=value?'Play light':'Pause light';$('#light-play').setAttribute('aria-pressed',String(!value));
}
function replayLight(){const stage=$('.light-stage');stage.classList.remove('is-running');void stage.offsetWidth;stage.classList.add('is-running');setLightPaused(false);}
$('#light-play').addEventListener('click',()=>{if(motionOff){announce('Enable motion to play the light effect.');return;}setLightPaused(!$('.light-stage').classList.contains('is-paused'));});
$('#light-replay').addEventListener('click',replayLight);
$('#light-intensity').addEventListener('input',e=>{$('.light-stage').style.setProperty('--glow',Number(e.target.value)/100);$('#light-output').textContent=e.target.value+'%';});
const focusCopy=[
 ['The overview, illuminated.','Start with the whole interface, then bring the useful numbers into focus. A quiet glow separates the selected area from the rest.','Choose one message for each stop. Let the audience orient themselves before zooming.'],
 ['Move closer to the work.','The interface zooms toward the creative cards. A connected callout explains the detail without covering it.','Use this to introduce a feature, compare options or show a product interaction.'],
 ['Make the next action clear.','Finish on the action you want the audience to remember. The light and the annotation move with the target.','Replace the fictional screen with your own interface and map the focus targets to it.']
];
function drawConnector(){
 if(slides[current].id!=='focus-tour')return;
 const stage=$('.focus-stage'),pin=$('.focus-target.is-focus .target-pin');if(!pin)return;
 const r=stage.getBoundingClientRect(),p=pin.getBoundingClientRect(),v=$('.focus-viewport').getBoundingClientRect(),n=$('.focus-callout').getBoundingClientRect();
 const x=Math.max(v.left+8,Math.min(v.right-8,p.left+p.width/2))-r.left,y=Math.max(v.top+8,Math.min(v.bottom-8,p.top+p.height/2))-r.top;
 const mobile=n.top>=v.bottom-5,ex=(mobile?n.left+n.width*.5:n.left)-r.left,ey=(mobile?n.top:n.top+Math.min(n.height*.45,100))-r.top;
 $('#callout-path').setAttribute('d',mobile?`M ${x} ${y} C ${x} ${ey-25}, ${ex} ${ey-25}, ${ex} ${ey}`:`M ${x} ${y} C ${ex-40} ${y}, ${ex-40} ${ey}, ${ex} ${ey}`);
 $('#callout-dot').setAttribute('cx',x);$('#callout-dot').setAttribute('cy',y);
}
function trackConnector(){cancelAnimationFrame(connectorFrame);const until=performance.now()+1100;function frame(){drawConnector();if(performance.now()<until&&slides[current].id==='focus-tour')connectorFrame=requestAnimationFrame(frame);}frame();}
function showFocus(step){
 const stage=$('.focus-stage');stage.dataset.step=String(step);stage.classList.remove('annotating');
 $$('[data-zone]').forEach(c=>c.classList.toggle('is-focus',Number(c.dataset.zone)===step));
 setPressed($$('[data-focus-step]'),$('[data-focus-step="'+step+'"]'));
 const c=focusCopy[step];$('#focus-index').textContent='0'+(step+1)+' / FOCUS POINT';$('#focus-title').textContent=c[0];$('#focus-copy').textContent=c[1];$('#focus-tip').textContent=c[2];
 void stage.offsetWidth;stage.classList.add('annotating');trackConnector();
}
$$('[data-focus-step]').forEach(b=>b.addEventListener('click',()=>{setPlaying(false);showFocus(Number(b.dataset.focusStep));}));
$('#focus-replay').addEventListener('click',()=>showFocus(Number($('.focus-stage').dataset.step)));
new ResizeObserver(drawConnector).observe($('.focus-stage'));
$('.focus-viewport').addEventListener('scroll',drawConnector);

updateScenario();setMotion(motionOff);showSequence(0);screen(0);selectFan(1);showWalk(0);go(hashIndex(),false,false);
