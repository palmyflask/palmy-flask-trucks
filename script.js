// Truck brand filter
document.querySelectorAll('.filter-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    document.querySelectorAll('.filter-btn').forEach(function(b){ b.classList.remove('active'); });
    btn.classList.add('active');
    var f = btn.getAttribute('data-filter');
    document.querySelectorAll('#truckGrid .card').forEach(function(card){
      card.classList.toggle('hidden', f !== 'all' && card.getAttribute('data-brand') !== f);
    });
  });
});

// Fitment finder
var fitData = {
  f150:      { level:['22×10 forged','33″ all-terrain','No trimming. Keeps factory ride and full tow rating.'], '4':['24×12 forged','35″ all-terrain','Minor trimming at full lock on some trims.'], '6':['24×12 forged','37″ mud-terrain','The sweet spot — full stance, still daily-drivable.'], '8':['26×14 forged','40″ mud-terrain','Show stance. Plan on gears and a speedo recal.'] },
  superduty: { level:['22×10 forged','35″ all-terrain','Clears with room to spare on F-250/F-350.'], '4':['24×12 forged','37″ all-terrain','Strong work/show balance.'], '6':['24×14 forged','38″ mud-terrain','Big-truck stance, keeps gooseneck use.'], '8':['26×14 forged','40″ mud-terrain','Full show build — dually fitments available.'] },
  sierra:    { level:['22×10 forged','33″ all-terrain','Clean leveled Denali / AT4 look.'], '4':['24×12 forged','35″ all-terrain','Fills the square GM wheel wells perfectly.'], '6':['24×12 forged','37″ mud-terrain','Our most-ordered Sierra setup.'], '8':['26×14 forged','40″ mud-terrain','Show build — watch overall height for garages.'] },
  silverado: { level:['22×10 forged','33″ all-terrain','Clean leveled look, zero rub.'], '4':['24×12 forged','35″ all-terrain','Great street stance.'], '6':['24×12 forged','37″ mud-terrain','The classic Silverado show setup.'], '8':['26×14 forged','40″ mud-terrain','Full show build.'] },
  ram1500:   { level:['22×10 forged','33″ all-terrain','Air suspension trucks: links included to keep ride height honest.'], '4':['24×12 forged','35″ all-terrain','Coil-spring friendly lift.'], '6':['24×12 forged','37″ mud-terrain','Big stance, still rides like a Ram.'], '8':['26×14 forged','40″ mud-terrain','Show build — recal and gears recommended.'] },
  ramhd:     { level:['22×10 forged','35″ all-terrain','Cummins-ready load ratings.'], '4':['24×12 forged','37″ all-terrain','Work and show in one.'], '6':['24×14 forged','38″ mud-terrain','Serious stance, serious truck.'], '8':['26×14 forged','40″ mud-terrain','Dually fitments available.'] },
  tundra:    { level:['22×10 forged','33″ all-terrain','Keeps the hybrid Tundra efficient and clean.'], '4':['24×12 forged','35″ all-terrain','TRD Pro favorite.'], '6':['24×12 forged','37″ mud-terrain','Max stance for the Tundra platform.'], '8':['24×14 forged','38″ mud-terrain','Show build — availability confirmed per truck.'] },
  tacoma:    { level:['17×9 forged-style','33″ all-terrain','The trail-ready leveled Taco.'], '4':['17×9 / 18×9','33″–34″ all-terrain','Cab-mount clearance checked per truck.'], '6':['18×9','35″ mud-terrain','Big for a midsize — gears strongly recommended.'], '8':['20×10','35″ mud-terrain','Show-leaning build for a midsize.'] }
};
var finishSel = 'Polished';
function updateFit(){
  var brand = document.getElementById('fitBrand').value;
  var lift = document.getElementById('fitLift').value;
  var brandName = document.getElementById('fitBrand').options[document.getElementById('fitBrand').selectedIndex].text;
  var liftName = document.getElementById('fitLift').options[document.getElementById('fitLift').selectedIndex].text;
  var d = fitData[brand][lift];
  document.getElementById('fitResult').innerHTML = '<b>' + brandName + ' — ' + liftName + '</b><p><strong style="color:#fff">' + d[0] + ' in ' + finishSel + '</strong> on <strong style="color:#fff">' + d[1] + '</strong>. ' + d[2] + '</p>';
}
document.getElementById('fitBrand').addEventListener('change', updateFit);
document.getElementById('fitLift').addEventListener('change', updateFit);
document.querySelectorAll('.finish').forEach(function(f){
  f.addEventListener('click', function(){
    document.querySelectorAll('.finish').forEach(function(x){ x.classList.remove('active'); });
    f.classList.add('active'); finishSel = f.getAttribute('data-finish'); updateFit();
  });
});
updateFit();

// Build configurator
function money(n){ return '$' + n.toLocaleString('en-US'); }
function updateBuilder(){
  var t = document.getElementById('bTruck'), l = document.getElementById('bLift'), w = document.getElementById('bWheel'), e = document.getElementById('bExtra');
  var base = parseInt(t.options[t.selectedIndex].getAttribute('data-base'), 10);
  var total = base + parseInt(l.options[l.selectedIndex].getAttribute('data-add'),10) + parseInt(w.options[w.selectedIndex].getAttribute('data-add'),10) + parseInt(e.options[e.selectedIndex].getAttribute('data-add'),10);
  var hi = Math.round(total * 1.2 / 100) * 100;
  document.getElementById('sumTitle').textContent = t.value + ' — ' + l.value;
  document.getElementById('sumDetail').textContent = w.value + ' • ' + e.value;
  document.getElementById('sumPrice').textContent = 'Package ballpark: ' + money(total) + ' – ' + money(hi);
}
['bTruck','bLift','bWheel','bExtra'].forEach(function(id){ document.getElementById(id).addEventListener('change', updateBuilder); });
updateBuilder();

// Quote form — builds a ready-to-send request (no fake submission)
document.getElementById('quoteForm').addEventListener('submit', function(ev){
  ev.preventDefault();
  var name = document.getElementById('qName').value.trim() || '—';
  var truck = document.getElementById('qTruck').value.trim() || '—';
  var want = document.getElementById('qWant').value;
  var notes = document.getElementById('qNotes').value.trim() || '—';
  var text = 'QUOTE REQUEST — Palmy Flask Trucks\nName: ' + name + '\nTruck: ' + truck + '\nWanted: ' + want + '\nNotes: ' + notes;
  var out = document.getElementById('quoteOut');
  out.style.display = 'block';
  out.innerHTML = '<strong>Your request is ready:</strong><br>' + text.replace(/\n/g,'<br>') + '<br><br><a class="link" href="mailto:?subject=' + encodeURIComponent('Truck Quote Request — ' + truck) + '&body=' + encodeURIComponent(text) + '">Send it by email →</a>';
  out.scrollIntoView({ behavior:'smooth', block:'nearest' });
});

// Chat bot — answers from the trucks, wheels, pricing and services on this page
(function(){
  var fab = document.getElementById('chatFab');
  var panel = document.getElementById('chatPanel');
  var msgs = document.getElementById('chatMsgs');
  var form = document.getElementById('chatForm');
  var input = document.getElementById('chatInput');
  var greeted = false;

  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function addMsg(html, who){
    var d = document.createElement('div');
    d.className = 'msg ' + who;
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }
  function botReply(html){
    var t = addMsg('Typing…', 'bot typing');
    setTimeout(function(){ t.remove(); addMsg(html, 'bot'); }, 450);
  }
  function openChat(){
    panel.classList.add('open');
    fab.setAttribute('aria-expanded','true');
    if(!greeted){
      greeted = true;
      botReply('Hey! Welcome to <strong>Palmy Flask Trucks</strong> in Gulf Breeze, FL. Ask me about our trucks, forged wheels, lift options, or prices — or tap a topic below.');
    }
    input.focus();
  }
  function closeChat(){
    panel.classList.remove('open');
    fab.setAttribute('aria-expanded','false');
    fab.focus();
  }
  fab.addEventListener('click', function(){ panel.classList.contains('open') ? closeChat() : openChat(); });
  document.getElementById('chatClose').addEventListener('click', closeChat);
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && panel.classList.contains('open')) closeChat(); });

  var QUOTE = 'You can get an exact number with the <a href="#quote">quote form</a> at the bottom of the page — tell us the truck, lift, and wheels and we price the full package with nothing buried. Or try the <a href="#builder">Build Your Truck</a> tool for a ballpark first.';

  function answer(q){
    var s = ' ' + q.toLowerCase() + ' ';
    var has = function(){ for(var i=0;i<arguments.length;i++){ if(s.indexOf(arguments[i]) !== -1) return true; } return false; };

    if(has('get a quote','quote form','request a quote')) return 'Getting a quote is easy — and free. ' + QUOTE;
    if(has('quote','estimate','how much','cost','price','pricing','ballpark')){
      if(has('f-150','f150','f 150')) return 'Ford F-150 builds start around <strong>$58k + the truck</strong> (Lariat street builds from $56k). A typical lift + forged wheel package on its own runs about <strong>$9,400–$11,300</strong> ballpark. ' + QUOTE;
      if(has('sierra')) return 'GMC Sierra 1500 builds start around <strong>$62k + the truck</strong>. ' + QUOTE;
      if(has('silverado','high country')) return 'Chevy Silverado 1500 builds start around <strong>$60k + the truck</strong> (High Country from $64k). ' + QUOTE;
      if(has('ram')) return 'Ram 1500 builds start around <strong>$59k + the truck</strong>. ' + QUOTE;
      if(has('f-250','f250','super duty')) return 'Ford F-250 Super Duty builds start around <strong>$78k + the truck</strong> — Power Stroke diesel, up to 22,900 lbs towing when properly equipped. ' + QUOTE;
      if(has('tundra')) return 'Toyota Tundra builds start around <strong>$61k + the truck</strong>. ' + QUOTE;
      if(has('tacoma')) return 'Toyota Tacoma builds start around <strong>$44k + the truck</strong>. ' + QUOTE;
      if(has('wheel')) return 'Forged wheel pricing depends on size and finish — a 22×12 set is the starting point in our packages, with 24×12 adding about $900, 24×14 about $1,600, 26×14 about $2,800, and 28×16 about $4,600 over the base package. ' + QUOTE;
      if(has('lift','level')) return 'Lift pricing is built into our packages: a leveling kit is included in the base, a 4-inch lift adds about $1,800, a 6-inch about $2,900, and an 8-inch show lift about $5,200. ' + QUOTE;
      return 'Builds start from <strong>$44k (Tacoma)</strong> to <strong>$78k (F-250 Super Duty)</strong>, plus the truck — F-150 from $58k, Sierra from $62k, Silverado from $60k, Ram 1500 from $59k, Tundra from $61k. Those are starting points, not quotes. ' + QUOTE;
    }
    if(has('wheel','american force','forged','rim','finish','polished')){
      return 'We sell and install genuine forged wheels including <strong>American Force</strong> and comparable American-made forged brands — 6061-T6 forged aluminum, custom-drilled for your truck. Sizes run <strong>20″–30″</strong>, widths up to 16″, in 5, 6, and 8-lug (half-ton to dually). Finishes: polished, gloss black, black &amp; milled, brushed, and custom color. Try the <a href="#wheels">Fitment Finder</a> to see what fits your truck and lift. Forged wheels are built to order, so plan on several weeks of lead time.';
    }
    if(has('lift','level','stance','suspension')){
      return 'We do leveling kits (1.5″–2.5″) all the way up to <strong>12″ show lifts</strong> — 4″ and 6″ lifts are the most popular. Every install includes alignment, speedometer calibration, and headlight aim. Big tires and lifts can change towing feel, so we spec the setup around how you actually use the truck. Check the <a href="#wheels">Fitment Finder</a> for wheel/tire combos per lift.';
    }
    if(has('tow','haul','payload')){
      return 'Max towing when properly equipped: F-150 up to <strong>13,500 lbs</strong>, Sierra 1500 up to <strong>13,200</strong>, Silverado 1500 up to <strong>13,300</strong>, Ram 1500 up to <strong>11,580</strong>, Tundra up to <strong>12,000</strong>, Tacoma up to <strong>6,500</strong>, and the F-250 Super Duty up to <strong>22,900 lbs</strong>. Your exact truck\u2019s rating depends on cab, bed, engine, and axle — we confirm real numbers before any build.';
    }
    if(has('f-150','f150','f 150','ford')) return 'The <strong>Ford F-150</strong> is our show-build specialty — 400 hp 5.0L V8 available, up to 13,500 lbs towing, also in EcoBoost, PowerBoost hybrid, Raptor, and Lightning. Builds from <strong>$58k + truck</strong>. The F-250 Super Duty (500 hp diesel, 1,200 lb-ft) starts at $78k + truck. See them in <a href="#trucks">Featured Trucks</a>.';
    if(has('sierra','gmc','denali','at4')) return 'The <strong>GMC Sierra 1500</strong> — 420 hp 6.2L V8 or Duramax diesel, up to 13,200 lbs towing, Denali and AT4 trims. Our most-ordered setup is a 6″ lift on 24×12 forged wheels with 37″ tires. Builds from <strong>$62k + truck</strong>.';
    if(has('silverado','chevy','chevrolet','high country')) return 'The <strong>Chevy Silverado 1500</strong> — 420 hp 6.2L V8, up to 13,300 lbs towing. We do everything from a clean leveled look to a full chrome show build on 26″ forged wheels. Builds from <strong>$60k + truck</strong> (High Country from $64k).';
    if(has('ram','cummins','hurricane')) return 'The <strong>Ram 1500</strong> — up to 540 hp with the twin-turbo Hurricane HO, 11,580 lbs max towing, and the smoothest ride in the class. We lift coil-spring and air-suspension Rams without ruining the ride. Builds from <strong>$59k + truck</strong>. Ram 2500/3500 HD fitments available too.';
    if(has('tundra')) return 'The <strong>Toyota Tundra</strong> — 437 hp i-FORCE MAX hybrid, 583 lb-ft, up to 12,000 lbs towing. TRD Pro builds, trail lifts, and blacked-out wheel packages. Builds from <strong>$61k + truck</strong>.';
    if(has('tacoma')) return 'The <strong>Toyota Tacoma</strong> — 326 hp i-FORCE MAX, up to 6,500 lbs towing. We build full overland setups: lift, armor, roof rack, snorkel, and lighting. Builds from <strong>$44k + truck</strong>.';
    if(has('truck','inventory','stock','buy','sell','available','brands','nissan','jeep','toyota')){
      return 'We sell and build <strong>Ford, GMC, Chevrolet, Ram, Toyota, Nissan, and Jeep</strong> trucks — stock or already built. Featured builds: F-150 (from $58k), Sierra 1500 ($62k), Silverado 1500 ($60k), Ram 1500 ($59k), F-250 Super Duty ($78k), Tundra ($61k), and Tacoma ($44k), all plus the truck. Browse <a href="#trucks">Featured Trucks</a> and filter by brand. Looking for something specific? Tell us the year, trim, and budget in the <a href="#quote">quote form</a> and we\u2019ll hunt it down.';
    }
    if(has('service','accessories','steps','bumper','lighting','exhaust','bed cover','install','do you do','offer')){
      return 'Four services under one roof: <strong>truck sales</strong> (sourcing, financing help, trade-ins), <strong>lifts &amp; levels</strong> (leveling kits to 12″ lifts), <strong>wheels &amp; tires</strong> (forged 20″–30″, 33″–40″ tires, mounted and balanced), and <strong>accessories</strong> — steps, bumpers, lighting, bed covers, exhaust, intakes, and color-matched powder coat, all installed in-house.';
    }
    if(has('how long','take','timeline','process','steps','work')){
      return 'A build works in 4 steps: <strong>1)</strong> pick the truck (yours or one we source), <strong>2)</strong> pick the stance — lift, wheel size, finish, tire — priced as one package in writing, <strong>3)</strong> we build it (forged wheels are built to order, so several weeks for wheels, then 1–3 days in the shop), <strong>4)</strong> you drive it — final torque check, road test, and a re-torque/alignment check after break-in miles included.';
    }
    if(has('financ','trade','payment')){
      return 'Yes — we can walk you through financing options for the truck and package the build into one number where possible, and we take trade-ins. Ask in the <a href="#quote">quote form</a> and we\u2019ll lay out the options with real figures.';
    }
    if(has('where','located','location','address','gulf breeze','pensacola','florida')){
      return 'We\u2019re in <strong>Gulf Breeze, Florida</strong> (Santa Rosa County), serving Pensacola, Navarre, Fort Walton Beach, and the whole Panhandle.';
    }
    if(has('youtube','video','channel','watch')) return 'Catch long-form truck videos on <a href="https://www.youtube.com/@TruckHour" target="_blank" rel="noopener">Truck Hour</a> and builds on <a href="https://youtube.com/@gabefarrellproductions" target="_blank" rel="noopener">Gabe Farrell Productions</a> — both on YouTube.';
    if(has('hello','hey','hi ','hi!','howdy')) return 'Hey! Good to see you. Ask me about a specific truck (F-150, Sierra, Silverado, Ram, Tundra, Tacoma), forged wheels and fitment, lift options, or prices — or tap a topic below.';
    if(has('thank')) return 'Anytime! If you want exact numbers on a build, the <a href="#quote">quote form</a> is the fastest way — we price the full package with nothing buried.';
    return 'I can help with our <strong>trucks</strong> (Ford, GMC, Chevy, Ram, Toyota), <strong>forged wheels</strong> like American Force, <strong>lifts</strong>, <strong>pricing</strong>, and <strong>services</strong>. Try asking "How much is an F-150 build?" or "What wheel fits a 6-inch lift?" — or for anything else, drop it in the <a href="#quote">quote form</a> and the team will get you an exact answer.';
  }

  function send(text){
    var q = (text || input.value).trim();
    if(!q) return;
    addMsg(esc(q), 'user');
    input.value = '';
    botReply(answer(q));
  }
  form.addEventListener('submit', function(e){ e.preventDefault(); send(); });
  document.getElementById('chatChips').addEventListener('click', function(e){
    if(e.target.classList.contains('chip')) send(e.target.textContent);
  });
})();
