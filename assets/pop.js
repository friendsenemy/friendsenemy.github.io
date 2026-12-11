(function(){try{var p=new URLSearchParams(location.search),k='pp_src',d=null,lp=null,r0=null;
try{lp=sessionStorage.getItem('pp_landing');if(!lp){lp=location.pathname;sessionStorage.setItem('pp_landing',lp);}}catch(e){lp=location.pathname;}
if(p.get('utm_source')){d={s:p.get('utm_source')||'',m:p.get('utm_medium')||'',c:p.get('utm_campaign')||''};try{sessionStorage.setItem(k,JSON.stringify(d));}catch(e){}}
else{try{d=JSON.parse(sessionStorage.getItem(k)||'null');}catch(e){}}
/* Remember where the visit first came from, so a lead who reads several pages keeps its source. */
var r=document.referrer||'',ext=r&&r.indexOf(location.host)<0?r.slice(0,200):'';
try{r0=sessionStorage.getItem('pp_ref');if(r0===null){r0=ext;sessionStorage.setItem('pp_ref',r0);}}catch(e){r0=ext;}
if(r0===null)r0=ext;
var host='';try{host=r0?new URL(r0).hostname.replace(/^www\./,''):'';}catch(e){}
var AI=/chatgpt|openai|perplexity|gemini\.google|copilot|claude\.ai|meta\.ai|grok|(^|\.)x\.ai$|you\.com|phind/i;
var paid=d&&/^(cpc|paid|ads?|ppc)$/i.test(d.m),src='',tag='';
if(paid){src='ad: '+d.s+(d.c?' / '+d.c:'');tag='[Ad: '+d.s+(d.c?' / '+d.c:'')+'] ';}
else if((d&&AI.test(d.s))||AI.test(host)){src='ai: '+((d&&AI.test(d.s))?d.s:host);tag='[From AI search] ';}
else if(/(^|\.)google\./i.test(host)){src='google';tag='[From Google] ';}
else if(/(^|\.)bing\.com$/i.test(host)){src='bing';tag='[From Bing] ';}
else if(/duckduckgo|yahoo|ecosia|brave/i.test(host)){src='search: '+host;tag='[From search] ';}
else if(/facebook|instagram|fb\.|t\.co$|twitter|linkedin|tiktok|youtube|nextdoor|reddit/i.test(host)){src='social: '+host;tag='[From social] ';}
else if(host){src='site: '+host;}
else if(d&&d.s){src='link: '+d.s;}
else{src='direct or unknown';}
document.querySelectorAll('form[action*="formspree.io"]').forEach(function(f){function h(n,v){if(!v||f.querySelector('[name="'+n+'"]'))return;var i=document.createElement('input');i.type='hidden';i.name=n;i.value=v;f.appendChild(i);}
if(d){h('utm_source',d.s);h('utm_medium',d.m);h('utm_campaign',d.c);}h('lead_source',src);h('lead_referrer',r0);h('lead_landing',lp);h('lead_page',location.pathname);
var sj=f.querySelector('input[name="_subject"]');if(tag&&sj&&sj.value.indexOf(tag)!==0)sj.value=tag+sj.value;});}catch(e){}})();
(function(){document.querySelectorAll('form[action*="formspree.io"]:not([data-own-submit])').forEach(function(f){f.addEventListener('submit',function(){try{if(typeof gtag==='function'){var sp=f.querySelector('[name=source_page]');gtag('event','generate_lead',{form_id:sp?sp.value:'form',transport_type:'beacon'});}(window.ppLeadConversionHooks||[]).forEach(function(fn){try{fn({form:'other'});}catch(e){}});}catch(e){}var b=f.querySelector('button[type=submit],button:not([type]),input[type=submit]');var s=f.querySelector('.pp-status');if(b){b.setAttribute('aria-disabled','true');b.dataset.label=b.textContent;b.textContent='Sending…';}
if(s)s.textContent='Sending your message…';});f.addEventListener('invalid',function(e){var s=f.querySelector('.pp-status');if(s&&e.target&&e.target.labels&&e.target.labels[0])s.textContent='Please fill in: '+e.target.labels[0].textContent.replace(/\(optional\)/i,'').trim();},true);});var fl=document.querySelectorAll('.pp-float,.pop-float,.floating-cta');if(!fl.length)return;var target=document.getElementById('pop-ask')||document.querySelector('.inline-lead-form,.pop-ask,#contact,form[action*="formspree.io"]');fl.forEach(function(a){if(target&&target.id)a.setAttribute('href','#'+target.id);a.removeAttribute('onclick');a.addEventListener('click',function(e){if(!target)return;e.preventDefault();target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});var first=target.querySelector('input:not([type=hidden]),textarea');if(first)setTimeout(function(){first.focus({preventScroll:true});},350);});});if(!('IntersectionObserver'in window))return;var forms=document.querySelectorAll('form[action*="formspree.io"]');var visible=new Set();function update(){var early=window.scrollY<window.innerHeight*0.9;fl.forEach(function(a){a.classList.toggle('pp-float-hidden',early||visible.size>0);});}
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?visible.add(e.target):visible.delete(e.target);});update();},{threshold:0.15});forms.forEach(function(f){io.observe(f);});window.addEventListener('scroll',update,{passive:true});update();})();
/* The "best way to reach you" box must hold a real phone number or email, not a word like "Phone". */
(function(){try{document.querySelectorAll('input[name="contact_info"]').forEach(function(i){var msg='Please type your phone number with area code, or your email address.';function chk(){var v=(i.value||'').trim();var ok=/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(v)||v.replace(/\D/g,'').length>=10;i.setCustomValidity(!v||ok?'':msg);}
i.placeholder='Your phone number or email address';i.setAttribute('aria-label','Your phone number or email address');i.addEventListener('input',chk);i.addEventListener('invalid',function(){var f=i.form,s=f&&f.querySelector('.pp-status');if(s&&i.validity.customError)s.textContent=msg;});chk();});}catch(e){}})();
