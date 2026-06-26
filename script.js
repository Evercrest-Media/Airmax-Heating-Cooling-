// ---- header scroll state ----
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function(){
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  });

  // ---- mobile nav toggle ----
  var navToggle = document.querySelector('.nav-toggle');
  var navPanel = document.querySelector('.nav-links');
  navToggle.addEventListener('click', function(){
    var isOpen = navPanel.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
  document.querySelectorAll('.nav-links a').forEach(function(a){
    a.addEventListener('click', function(){ navPanel.classList.remove('is-open'); });
  });

  // ---- reveal on scroll ----
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-visible'); });
  }

  // ---- live open/closed status (America/Toronto time) ----
  function getTorontoNow(){
    var now = new Date();
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Toronto',
      weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
    }).formatToParts(now);
    var map = {};
    parts.forEach(function(p){ map[p.type] = p.value; });
    var hour = parseInt(map.hour, 10);
    if(hour === 24){ hour = 0; }
    return { weekday: map.weekday, hour: hour, minute: parseInt(map.minute, 10) };
  }

  function updateOpenStatus(){
    var t = getTorontoNow();
    var minutesNow = t.hour * 60 + t.minute;
    var isOpen, message;

    if(t.weekday === 'Sun'){
      var openMin = 9 * 60, closeMin = 17 * 60;
      isOpen = minutesNow >= openMin && minutesNow < closeMin;
      if(isOpen){
        message = 'Open now · until 5:00 PM';
      } else if(minutesNow < openMin){
        message = 'Opens today at 9:00 AM';
      } else {
        message = 'Opens Monday · 24 hours';
      }
    } else {
      isOpen = true;
      message = 'Open now · 24 hours';
    }

    document.querySelectorAll('[data-status-text]').forEach(function(el){ el.textContent = message; });
    document.querySelectorAll('[data-status-dot]').forEach(function(el){ el.classList.toggle('is-closed', !isOpen); });
    document.querySelectorAll('.hours-row').forEach(function(row){
      row.classList.toggle('is-today', row.getAttribute('data-day') === t.weekday);
    });
  }
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);

  // ---- contact form (no backend — friendly confirmation) ----
  var form = document.getElementById('quote-form');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    document.getElementById('quote-confirm').hidden = false;
    form.reset();
  });

  // ---- footer year ----
  document.querySelectorAll('[data-year]').forEach(function(el){
    el.textContent = new Date().getFullYear();
  });
