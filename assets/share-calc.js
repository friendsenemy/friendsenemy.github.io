/* Share calculator. Renders into every <div data-share-calc data-source="unique-source-page">.
   One copy of the pricing math for the whole site: change the numbers in CFG and every page follows.
   Load with defer BEFORE /assets/pop.js so the lead form gets the lead-source fields. */
(function(){
  var CFG={valueFactor:0.5,lowPct:0.04,highPct:0.25,highPctHard:0.15,minOffer:500};
  var hosts=document.querySelectorAll('[data-share-calc]');
  if(!hosts.length)return;

  var css='.sc{background:var(--pp-paper,#fff);color:var(--pp-text,#2B3445);border:1px solid var(--pp-rule,#D5DBE3);border-radius:10px;padding:24px;font:400 1rem/1.55 var(--pp-sans,system-ui,sans-serif);text-align:left}'
  +'.sc *{box-sizing:border-box}'
  +'.sc .sc-p,.sc li,.sc label,.sc span{color:var(--pp-text,#2B3445)}.sc .sc-p,.sc li{font-size:1rem;line-height:1.55;margin:0 0 8px}.sc .sc-tot span{color:var(--pp-ink,#14213A)}.sc strong{color:var(--pp-ink,#14213A)}'
  +'.sc .sc-title{font-family:var(--pp-display,Georgia,serif);font-size:1.375rem;line-height:1.25;color:var(--pp-ink,#14213A);margin:0 0 6px;font-weight:600}'
  +'.sc .sc-sub{color:var(--pp-muted,#566173);font-size:.95rem;margin:0 0 8px}'
  +'.sc .sc-step{font-size:.8rem;font-weight:700;color:var(--pp-brass,#7A5C14);letter-spacing:.04em;text-transform:uppercase;margin:20px 0 4px}'
  +'.sc .sc-lab{display:block;font-weight:600;color:var(--pp-ink,#14213A);margin:12px 0 6px;font-size:1rem}'
  +'.sc .sc-hint{display:block;font-weight:400;font-size:.88rem;color:var(--pp-muted,#566173);margin-top:2px}'
  +'.sc .sc-money{position:relative}'
  +'.sc .sc-money>span{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--pp-muted,#566173)}'
  +'.sc .sc-in,.sc .sc-form input{width:100%;min-height:48px;padding:11px 14px;border:1px solid #AEB7C4;border-radius:var(--pp-r,6px);font:400 1rem/1.4 var(--pp-sans,system-ui,sans-serif);background:#fff;color:var(--pp-ink,#14213A);margin:0}'
  +'.sc .sc-money .sc-in{padding-left:28px}'
  +'.sc .sc-in:focus-visible{outline:3px solid var(--pp-ink,#14213A);outline-offset:1px;border-color:var(--pp-ink,#14213A)}'
  +'.sc .sc-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 16px}'
  +'.sc .sc-check{display:flex;gap:10px;align-items:flex-start;margin:10px 0;font-weight:400;color:var(--pp-text,#2B3445);cursor:pointer}'
  +'.sc .sc-check input{width:20px;height:20px;margin:3px 0 0;flex:none;accent-color:var(--pp-ink,#14213A)}'
  +'.sc .sc-result{margin-top:24px;border-top:2px solid var(--pp-gold,#C9A44C);padding-top:18px}'
  +'.sc .sc-cap{font-size:.9rem;color:var(--pp-muted,#566173);margin:0}'
  +'.sc .sc-big{font-family:var(--pp-display,Georgia,serif);font-size:2rem;font-weight:700;color:var(--pp-ink,#14213A);line-height:1.15;margin:2px 0 6px}'
  +'.sc .sc-scale{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:10px 0 12px}.sc .sc-scale>div{border-top:3px solid var(--pp-rule,#D5DBE3);padding-top:8px}.sc .sc-scale>div:last-child{border-top-color:var(--pp-gold,#C9A44C)}.sc .sc-scale b{display:block;font-size:1.1rem;color:var(--pp-ink,#14213A)}.sc .sc-scale span{display:block;font-size:.88rem;color:var(--pp-muted,#566173)}'
  +'.sc .sc-rows{margin:16px 0 6px;font-variant-numeric:tabular-nums}'
  +'.sc .sc-row{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-bottom:1px solid var(--pp-rule,#D5DBE3)}'
  +'.sc .sc-row strong{white-space:nowrap;color:var(--pp-ink,#14213A);font-weight:600}'
  +'.sc .sc-row small{display:block;color:var(--pp-muted,#566173);font-size:.85rem}'
  +'.sc .sc-row.sc-tot{border-bottom:0;font-weight:700;color:var(--pp-ink,#14213A)}'
  +'.sc .sc-row.sc-tot strong{font-weight:800}'
  +'.sc .sc-box{background:var(--pp-paper-2,#F3F5F8);border-radius:8px;padding:14px 16px;margin:16px 0}'
  +'.sc .sc-box .sc-p:last-child{margin:0}'
  +'.sc .sc-why{margin:8px 0 10px;padding-left:20px}.sc .sc-why li{margin:0 0 6px}'
  +'.sc .sc-box.sc-line{background:none;border:1px solid var(--pp-rule,#D5DBE3)}'
  +'.sc .sc-askh{margin:18px 0 8px;font-weight:700;color:var(--pp-ink,#14213A)}'
  +'.sc .sc-form input{margin:6px 0}'
  +'.sc .sc-form button{width:100%;margin-top:10px;cursor:pointer;padding:12px 16px}'
  +'.sc .sc-fine{font-size:.85rem;color:var(--pp-muted,#566173);margin:10px 0 0}'
  +'.sc .pp-status{min-height:1.2em;margin:8px 0 0;font-size:.95rem;color:var(--pp-brass,#7A5C14)}'
  +'.sc a{color:var(--pp-brass,#7A5C14)}'
  +'.sc [hidden]{display:none!important}'
  +'.pp-calc-cta{background:var(--pp-paper-2,#F3F5F8);border:1px solid var(--pp-rule,#D5DBE3);border-top:3px solid var(--pp-gold,#C9A44C);border-radius:8px;padding:16px 18px;margin:24px 0;color:var(--pp-text,#2B3445);text-align:left}'
  +'.pp-calc-cta p{margin:0}'
  +'.pp-calc-cta a{color:var(--pp-brass,#7A5C14);font-weight:700}'
  +'@media(max-width:560px){.sc{padding:18px}.sc .sc-grid,.sc .sc-scale{grid-template-columns:1fr}.sc .sc-big{font-size:1.6rem}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var usd=function(n){return '$'+Math.round(n).toLocaleString('en-US');};
  var r100=function(n){return Math.round(n/100)*100;};
  var FR={'0.5':'1/2','0.3333333':'1/3','0.25':'1/4','0.2':'1/5','0.1666667':'1/6'};

  function money(id,label,hint,ph){
    return '<label class="sc-lab" for="'+id+'">'+label+'<span class="sc-hint">'+hint+'</span></label>'
      +'<div class="sc-money"><span aria-hidden="true">$</span><input class="sc-in" type="text" inputmode="numeric" id="'+id+'" placeholder="'+ph+'" autocomplete="off"></div>';
  }

  hosts.forEach(function(host,n){
    var p='sc'+n+'-', src=host.getAttribute('data-source')||'share-calculator';
    var title=host.getAttribute('data-title')||'See what a buyer would pay for your share';
    host.innerHTML='<div class="sc">'
      +'<div class="sc-title">'+title+'</div>'
      +'<div class="sc-sub">Works for a house, land or a rental. Put in your own numbers; the answer appears as you type. We don’t see anything unless you choose to send it.</div>'
      +'<div class="sc-step">Step 1: the property</div>'
      +money(p+'val','What is the whole property worth?','For a house, the Zillow “Zestimate” works. For land or a rental, your best guess of what it would sell for as it sits.','300,000')
      +'<div class="sc-step">Step 2: what is owed on it</div>'
      +'<div class="sc-grid"><div>'+money(p+'mtg','Mortgage balance','All loans on the property. 0 if none.','0')+'</div>'
      +'<div>'+money(p+'tax','Back property taxes','Unpaid years plus interest. 0 if current.','0')+'</div></div>'
      +money(p+'lien','Liens and judgments','Water bills, code fines, IRS or state tax liens, court judgments, HOA. 0 if none you know of.','0')
      +'<div class="sc-step">Step 3: your share</div>'
      +'<label class="sc-lab" for="'+p+'share">How much of the property do you own?<span class="sc-hint">Two owners is usually one half each. Four heirs is usually one quarter each.</span></label>'
      +'<select class="sc-in" id="'+p+'share"><option value="0.5">One half (1/2)</option><option value="0.3333333">One third (1/3)</option><option value="0.25">One quarter (1/4)</option><option value="0.2">One fifth (1/5)</option><option value="0.1666667">One sixth (1/6)</option><option value="other">Something else</option></select>'
      +'<div id="'+p+'otherw" hidden><label class="sc-lab" for="'+p+'other">Your share as a percent</label><input class="sc-in" type="text" inputmode="decimal" id="'+p+'other" placeholder="12.5" autocomplete="off"></div>'
      +'<div class="sc-step">Step 4: anything that makes it harder</div>'
      +'<label class="sc-check"><input type="checkbox" id="'+p+'occ"><span>Someone lives there or uses it (another owner, a relative or a tenant)</span></label>'
      +'<label class="sc-check"><input type="checkbox" id="'+p+'court"><span>A court case is open (partition, foreclosure, probate dispute, divorce)</span></label>'
      +'<label class="sc-check"><input type="checkbox" id="'+p+'miss"><span>An owner has died with no estate opened, or an owner can’t be found</span></label>'
      +'<div class="sc-result" id="'+p+'result" hidden aria-live="polite">'
        +'<div class="sc-cap">Our offer for your share would fall between</div>'
        +'<div class="sc-big" id="'+p+'range"></div>'
        +'<div class="sc-scale"><div><b id="'+p+'slo"></b><span>The low end: someone lives there, a court case is open, the title is messy, or the other owners won\u2019t cooperate.</span></div><div><b id="'+p+'shi"></b><span>The high end: clean title, nobody living there, and owners who will talk.</span></div></div>'
        +'<div class="sc-cap" id="'+p+'note"></div>'
        +'<div class="sc-rows">'
          +'<div class="sc-row"><span>Half of the property’s value<small>What a property with a problem like this realistically brings from an investor</small></span><strong id="'+p+'rhalf"></strong></div>'
          +'<div class="sc-row"><span>Minus what is owed (mortgage, taxes, liens)</span><strong id="'+p+'rdebt"></strong></div>'
          +'<div class="sc-row"><span>What is left for all the owners</span><strong id="'+p+'req"></strong></div>'
          +'<div class="sc-row"><span>Your share of that (<span id="'+p+'rpct"></span>)</span><strong id="'+p+'rmine"></strong></div>'
          +'<div class="sc-row sc-tot"><span>What a buyer of one share pays for it</span><strong id="'+p+'roffer"></strong></div>'
        +'</div>'
        +'<div class="sc-box"><div class="sc-p"><strong>Why the number is this low.</strong> It isn\u2019t a judgment of what the property means to you or your family. It is what a share is worth to an outside buyer, and here is what that buyer is taking on:</div>'
        +'<ul class="sc-why">'
        +'<li><strong>We would own a share, not a property.</strong> We can\u2019t move in, rent it out, fix it up or sell it unless every other owner agrees.</li>'
        +'<li><strong>Getting paid back usually means court.</strong> A partition case often costs $10,000 to $60,000 or more in attorney fees and takes 9 to 18 months, longer if someone fights it.</li>'
        +'<li><strong>We carry the costs while we wait.</strong> Our part of the taxes, insurance and upkeep keeps coming due the whole time.</li>'
        +'<li><strong>A forced sale brings less.</strong> Properties sold through a dispute sell below a normal market sale, and every loan and lien is paid first.</li>'
        +'<li><strong>No bank lends on a share.</strong> We pay cash, and we can\u2019t borrow against what we bought.</li>'
        +'<li><strong>It can go wrong.</strong> An unknown heir, an old lien or a co-owner\u2019s claim for what they paid can shrink or wipe out the share.</li>'
        +'<li><strong>We pay the costs of buying.</strong> Title search, heir research and all closing costs are on us.</li>'
        +'</ul>'
        +'<div class="sc-p"><strong>What you get for taking the lower number: cash now, and you are done.</strong></div>'
        +'<ul class="sc-why">'
        +'<li><strong>Money up front.</strong> You are paid at closing, often within 2 to 4 weeks, in place of waiting a year or more to see what a court leaves you.</li>'
        +'<li><strong>No court, no lawyers, no bills.</strong> You don\u2019t file anything, pay an attorney or sit through hearings. We pay all the closing costs.</li>'
        +'<li><strong>The fight becomes ours.</strong> After closing, we are the ones who deal with the other owners, the taxes and the title problems.</li>'
        +'<li><strong>A known amount.</strong> A court case can end with less than you hoped after fees, or with nothing. This is a set number you can count on.</li>'
        +'</ul>'
        +'<div class="sc-p">This is an estimate from your numbers, not an offer. A real offer comes after we check the deed, the loans and the liens in the land records.</div></div>'
        +'<div class="sc-box sc-line"><div class="sc-p"><strong>You would likely get more another way.</strong> If every owner agrees to sell the whole property, your part of the money could be about <strong id="'+p+'rjoint"></strong> before selling costs. A buyout by your co-owner or a court-ordered sale usually pays more than selling a share, too. Selling only your share is the fastest way out, and the lowest paying.</div>'
        +'<div class="sc-p">We also buy whole properties when all the owners are willing. That pays each owner far more than a share sale.</div></div>'
        +'<div id="'+p+'ask">'
          +'<div class="sc-askh">Does that range work for you? Ask for a firm offer.</div>'
          +'<form class="sc-form" action="https://formspree.io/f/xjgpnqlj" method="POST">'
            +'<input type="hidden" name="_subject" value="Share Calculator Lead">'
            +'<input type="hidden" name="source_page" value="'+src+'">'
            +'<input type="hidden" name="_next" value="https://pagesofpurposellc.com/thank-you.html">'
            +'<input type="hidden" name="estimate_shown" id="'+p+'est">'
            +'<input type="hidden" name="calculator_numbers" id="'+p+'sum">'
            +'<input aria-label="Your name" type="text" name="name" placeholder="Your name" required autocomplete="name">'
            +'<input aria-label="Phone or email" type="text" name="contact_info" placeholder="Best way to reach you (email or phone)" required autocomplete="email">'
            +'<input aria-label="Property address (optional)" type="text" name="property_address" placeholder="Property address (optional)" autocomplete="street-address">'
            +'<button type="submit">Send my numbers and ask for an offer</button>'
            +'<div class="pp-status" role="status" aria-live="polite"></div>'
            +'<div class="sc-fine">Your numbers and the range above are sent with this form, so we don’t have to ask again. No obligation.</div>'
          +'</form>'
        +'</div>'
        +'<div id="'+p+'none" hidden><div class="sc-p"><strong>By these numbers there isn’t enough left after the debts for us to buy a share.</strong> If all the owners would sell the whole property together, or the debts are lower than you entered, the picture may be different.</div></div>'
      +'</div>'
    +'</div>';

    var $=function(id){return document.getElementById(p+id);};
    var num=function(id){var v=($(id).value||'').replace(/[^0-9.]/g,'');return v?parseFloat(v)||0:0;};
    ['val','mtg','tax','lien'].forEach(function(id){$(id).addEventListener('blur',function(){var v=num(id);if(v)this.value=Math.round(v).toLocaleString('en-US');});});
    var shown=false;

    function calc(){
      var sel=$('share').value;
      $('otherw').hidden=sel!=='other';
      var share=sel==='other'?Math.min(Math.max(num('other'),0),100)/100:parseFloat(sel);
      var val=num('val');
      if(!val||!share){$('result').hidden=true;return;}
      var debts=num('mtg')+num('tax')+num('lien');
      var half=val*CFG.valueFactor, equity=half-debts, mine=equity*share;
      var hard=$('occ').checked||$('court').checked||$('miss').checked;
      var hi=hard?CFG.highPctHard:CFG.highPct;
      var low=r100(mine*CFG.lowPct), high=r100(mine*hi);
      var pct=sel==='other'?(Math.round(share*1000)/10)+'%':FR[sel];
      $('rhalf').textContent=usd(half);
      $('rdebt').textContent='− '+usd(debts);
      $('req').textContent=equity>0?usd(equity):'$0';
      $('rpct').textContent=pct;
      $('rmine').textContent=mine>0?usd(mine):'$0';
      var joint=(val-debts)*share;
      $('rjoint').textContent=joint>0?usd(r100(joint)):'very little, because the debts are close to the value';
      var ok=high>=CFG.minOffer;
      if(ok){
        var t=usd(low)+' to '+usd(high);
        $('range').textContent=t;$('roffer').textContent=t;$('est').value=t;
        $('slo').textContent=usd(low);$('shi').textContent=usd(high);$('note').textContent=(hard?'Because of what you ticked in step 4, the top of the range is lower than usual. ':'')+'If the land records match the numbers you entered, our offer should fall inside this range. If we find a debt you didn\u2019t list, it will be lower.';
      }else{
        $('range').textContent='Probably no offer';$('roffer').textContent='$0';$('est').value='none';$('note').textContent='';
      }
      $('ask').hidden=!ok;$('none').hidden=ok;
      $('sum').value='Value '+usd(val)+'; mortgage '+usd(num('mtg'))+'; back taxes '+usd(num('tax'))+'; liens '+usd(num('lien'))+'; share '+pct+'; occupied '+($('occ').checked?'yes':'no')+'; court case '+($('court').checked?'yes':'no')+'; no estate or missing owner '+($('miss').checked?'yes':'no');
      $('result').hidden=false;
      if(!shown){shown=true;try{if(typeof gtag==='function')gtag('event','share_calc_result',{form_id:src});}catch(e){}}
    }
    host.addEventListener('input',calc);
    host.addEventListener('change',calc);
  });
})();
