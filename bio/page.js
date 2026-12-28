(function(){
  var d=document,root=d.documentElement,$=function(i){return d.getElementById(i)};
  // Рисунки в плитках проигрываются один раз при появлении
  var art=d.querySelectorAll('.hack,.dba,.bab,.course,.crack,.arch,.vid');
  if('IntersectionObserver' in window){
    root.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.45});
    art.forEach(function(t){io.observe(t)});
    // Кнопка «Написать» видна, пока на экране нет ни карточки, ни финального блока
    var seen={me:true,cta:false},dock=$('dock');
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){seen[e.target.id]=e.isIntersecting});dock.classList.toggle('show',!seen.me&&!seen.cta)});
    io2.observe($('me'));io2.observe($('cta'));
  }
  // Баннер: шесть экранов по кругу, как сторис
  (function(){
    var c=$('cover'),sc=c.querySelectorAll('.sc'),sg=$('segs').children,n=sc.length,cur=0,user=false,off=false,hold=false;
    var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Лента логотипов берёт картинки из раздела «Работал с»
    var reel=$('reel'),im=[].slice.call(d.querySelectorAll('#logos li:not(.d) img'),0,12);
    [0,1].forEach(function(k){var col=d.createElement('div');[0,1].forEach(function(){im.forEach(function(x,i){if(i%2===k){var w=d.createElement('span'),g=new Image();g.src=x.src;g.alt='';w.appendChild(g);col.appendChild(w)}})});reel.appendChild(col)});
    function halt(){c.classList.toggle('halt',user||off||hold)}
    function show(i){
      cur=(i+n)%n;
      for(var k=0;k<n;k++){sc[k].classList.toggle('on',k===cur);sg[k].className=k<cur?'done':'';}
      void c.offsetWidth;
      sg[cur].className=calm?'done':'now';
      c.classList.toggle('docked',cur>0);c.classList.add('live');
    }
    $('segs').addEventListener('animationend',function(e){if(!calm && e.animationName==='seg')show(cur+1)});
    var pz=$('pz'),t0=0;
    {pz.hidden=calm;pz.addEventListener('click',function(){user=!user;pz.setAttribute('aria-label',user?'Продолжить показ':'Остановить показ');halt()})}
    [['prev',-1],['next',1]].forEach(function(a){
      var b=$(a[0]);b.hidden=false;
      b.addEventListener('pointerdown',function(){t0=Date.now();hold=true;halt()});
      ['pointerup','pointercancel','pointerleave'].forEach(function(ev){b.addEventListener(ev,function(){hold=false;halt()})});
      b.addEventListener('click',function(e){if(e.detail&&Date.now()-t0>350)return;show(cur+a[1])});
      b.addEventListener('contextmenu',function(e){e.preventDefault()});
    });
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){off=!e[0].isIntersecting;halt()}).observe(c);
    if(calm)show(1);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',function(e){
      calm=e.matches;pz.hidden=calm;show(cur);halt();
    });
  })();
  // Подробности кейса
  var dlg=$('dlg'),body=$('dlg-b');
  d.querySelectorAll('[data-d]').forEach(function(b){
    b.setAttribute('aria-haspopup','dialog');
    b.addEventListener('click',function(){
      body.replaceChildren($('s-'+b.dataset.d).content.cloneNode(true));
      var demo=body.querySelector('[data-demo]');
      if(demo)startDemo(demo);
      dlg.showModal();$('dlg-x').focus({preventScroll:true});dlg.scrollTop=0;root.style.overflow='hidden';
    });
  });
  dlg.addEventListener('close',function(){if(dlg.open)return;root.style.overflow='';body.replaceChildren()});
  $('dlg-x').addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  // Все партнёры
  var more=$('more');
  more.addEventListener('click',function(){
    var all=$('logos').classList.toggle('all');
    more.setAttribute('aria-expanded',all);more.textContent=all?'Свернуть':'Показать все 29';
  });
})();

// Each dialog owns its state. Only prepared local examples are used.
function startDemo(host) {
  const type = host.dataset.demo;
  const button = (key, label) => '<button type="button" data-action="'+key+'">'+label+'</button>';
  const again = button('reset','Повторить');
  let drink, size, count, prompt;
  const exercises = {
    report: ['Сделай отчёт','Собери отчёт за неделю по заметкам. Раздели результаты, риски и планы. Для каждого риска укажи ответственного. Отметь, где не хватает данных.'],
    meeting: ['Подведи итоги встречи','По записи встречи составь таблицу решений. Для каждого укажи задачу, исполнителя и срок. Если срок не обсуждали, оставь поле пустым.']
  };
  function show(title, content, controls, focus=true) {
    host.innerHTML = '<div class="sample" tabindex="-1" role="group" aria-label="Демо"><small>Демо · '+title+'</small>'+content+'</div><div class="choices">'+controls+'</div>';
    if (focus) host.firstElementChild.focus({preventScroll:true});
  }
  function film(n) {
    const captions = ['Берём отчёт','Сводим числа','Сверяем итог'];
    const clips = captions.map((text,i)=>'<span><i>'+(n===0?['00:00','02:18','05:42'][i]:'0'+(i+1))+'</i>'+(n===2?text:'')+'</span>').join('');
    show(['Запись вебинара','Три клипа без пауз','Клипы с субтитрами'][n],
      '<div class="film cut'+n+'">'+clips+'</div><div class="wave"></div>'+
      ['В записи две длинные паузы. Уберём их и разделим выступление на три фрагмента.','Монтаж готов. Добавим текст для просмотра без звука.','Готово. Теперь каждый фрагмент можно смотреть без звука.'][n],
      [button('cut','Нарезать'),button('caption','Добавить субтитры'),again][n],n!==0);
  }
  function receipt(approved) {
    show(approved?'CRM · Заявка согласована':'Черновик заявки',
      '«Нужно '+count+' буклетов. Сколько это стоит?»<strong>Печать · '+count+' шт.</strong>Цена за штуку 120 ₸<hr>'+ count+' × 120 = <b>'+ (count*120).toLocaleString('ru-RU')+' ₸</b>'+
      (approved?'<strong>✓ Передано в работу</strong>':''),
      approved?again:button('approve','Согласовать')+button('reset','Изменить тираж'));
  }
  function coffee(stage) {
    show(['Ваш заказ','Экран бариста','Заказ готов'][stage],
      '<strong>'+drink+' · '+size+' мл</strong>'+['Проверьте напиток и объём.','Заказ № 24 принят. Теперь вы за стойкой.','№ 24 можно забирать.'][stage],
      [button('order','Заказать')+button('reset','Изменить'),button('ready','Отметить готовым'),again][stage]);
  }
  function reset() {
    if(type==='studio') film(0);
    if(type==='og') show('Урок по ИИ','<strong>С чем нужна помощь?</strong>Начнём с короткого запроса.',button('report','Отчёт')+button('meeting','Встреча'),false);
    if(type==='flow') show('Входящее сообщение','<strong>«Сколько будет стоить печать?»</strong>Выберите тираж для расчёта.',button('50','50 шт.')+button('100','100 шт.'),false);
    if(type==='mola') show('Меню кофейни','<strong>Какой кофе приготовить?</strong>Выберите напиток.',button('latte','Латте')+button('capp','Капучино'),false);
  }
  host.onclick = event => {
    const key = event.target.closest('button')?.dataset.action;
    switch(key) {
      case 'reset': reset(); host.firstElementChild.focus({preventScroll:true}); break;
      case 'cut': film(1); break;
      case 'caption': film(2); break;
      case '50': case '100': count=Number(key); receipt(false); break;
      case 'approve': receipt(true); break;
      case 'report': case 'meeting':
        prompt=exercises[key];
        show('Первый запрос','<strong>«'+prompt[0]+'»</strong>Уточните источник, формат и ограничения.',button('refine','Уточнить запрос')); break;
      case 'refine':
        show('Уточнённый запрос','<strong>Вместо «'+prompt[0]+'»</strong>'+prompt[1],
          '<a href="https://t.me/elazart_bot?start=open_courses_start" target="_blank" rel="noopener">Открыть OG в Telegram</a>'+again); break;
      case 'latte': case 'capp':
        drink=key==='latte'?'Латте':'Капучино';
        show('Размер стакана','<strong>'+drink+'</strong>Выберите объём.',button('250','250 мл')+button('350','350 мл')); break;
      case '250': case '350': size=key; coffee(0); break;
      case 'order': coffee(1); break;
      case 'ready': coffee(2); break;
    }
  };
  reset();
}

function motion() {
  if (!('IntersectionObserver' in window)) return;
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  const cover=document.getElementById('cover');
  const active=new Set();
  let frame=0;
  function paint(){
    frame=0;
    if(calm.matches || document.hidden) return;
    for(const el of active) {
      const rect=el.getBoundingClientRect();
      const depth=el===cover ? Math.max(0,-rect.top)*.16 :
        (innerHeight/2-rect.top-rect.height/2)*.025;
      el.style.setProperty('--lift',Math.max(-12,Math.min(depth,el===cover?42:12))+'px');
    }
  }
  function schedule(){ if(!frame && active.size && !calm.matches) frame=requestAnimationFrame(paint); }
  const io=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries) {
      target.classList.toggle('away',!isIntersecting);
      if(isIntersecting){
        target.classList.add('entered');
        if(target===cover || target.querySelector('.ph,.p1')) active.add(target);
      } else active.delete(target);
    }
    schedule();
  });
  document.querySelectorAll('.tile,.cover,ol.card .row').forEach(el=>io.observe(el));
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  document.addEventListener('visibilitychange',()=>{
    document.body.classList.toggle('asleep',document.hidden);
    schedule();
  });
  document.addEventListener('pointermove',e=>{
    if(calm.matches) return;
    const card=e.target.closest('.tile,.cover');
    if(!card) return;
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--px',(e.clientX-rect.left)+'px');
    card.style.setProperty('--py',(e.clientY-rect.top)+'px');
  },{passive:true});
}
motion();
