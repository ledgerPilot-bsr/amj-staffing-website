(function(){
  var tabs={worker:document.getElementById('tab-worker'),employer:document.getElementById('tab-employer')};
  var forms={worker:document.getElementById('form-worker'),employer:document.getElementById('form-employer')};
  function show(which){
    ['worker','employer'].forEach(function(k){
      var on=k===which;
      tabs[k].setAttribute('aria-selected',on?'true':'false');
      forms[k].hidden=!on;
    });
  }
  tabs.worker.addEventListener('click',function(){show('worker')});
  tabs.employer.addEventListener('click',function(){show('employer')});
  document.querySelectorAll('[data-tab]').forEach(function(a){
    a.addEventListener('click',function(){show(a.getAttribute('data-tab'))});
  });
  document.getElementById('yr').textContent=new Date().getFullYear();

  // mobile menu
  var toggle=document.querySelector('.nav-toggle');
  var links=document.querySelector('.links');
  if(toggle&&links){
    toggle.addEventListener('click',function(){
      var open=links.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
      toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){links.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');});
    });
  }
})();
