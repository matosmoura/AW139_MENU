(function(){
  function make(sel){
    var wrap=document.createElement('div');wrap.className='cs-wrap';
    var btn=document.createElement('button');btn.type='button';btn.className='cs-btn';
    var list=document.createElement('div');list.className='cs-list';
    sel.setAttribute('data-cs','1');sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);wrap.appendChild(btn);wrap.appendChild(list);
    var last=-2,lastTxt='',fitW=0,sig='';
    function opts(){return Array.prototype.slice.call(sel.options)}
    function fit(){
      var w=btn.clientWidth,sg=opts().map(function(o){return o.textContent}).join('|');if(!w||(w===fitW&&sg===sig))return;fitW=w;sig=sg;
      var avail=w-8-28,c=document.createElement('canvas').getContext('2d'),f=14,widest=0,os=opts();
      while(f>9){
        c.font='600 '+f+'px -apple-system,Helvetica,Arial,sans-serif';widest=0;
        os.forEach(function(o){if(o.value!=='')widest=Math.max(widest,c.measureText(o.textContent).width)});
        if(widest<=avail)break;f-=.5;
      }
      btn.style.fontSize=f+'px';list.style.fontSize=f+'px';
    }
    function sync(){
      var idx=sel.selectedIndex,os=opts(),t=idx>=0&&os[idx]?os[idx].textContent:'';
      if(idx===last&&t===lastTxt&&fitW===btn.clientWidth&&sig===opts().map(function(o){return o.textContent}).join('|'))return;
      last=idx;lastTxt=t;btn.textContent=t;btn.classList.toggle('state-empty',!sel.value);fit();
    }
    function build(){
      list.textContent='';var grp=null;
      opts().forEach(function(o){
        if(o.parentNode&&o.parentNode.tagName==='OPTGROUP'&&o.parentNode!==grp){
          grp=o.parentNode;var h=document.createElement('div');h.className='cs-grp';h.textContent=grp.label;list.appendChild(h);
        }
        var it=document.createElement('div');it.className='cs-item'+(o.value===sel.value?' sel':'');it.textContent=o.textContent;
        it.addEventListener('click',function(ev){
          ev.stopPropagation();ev.preventDefault();
          sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}));
          list.classList.remove('open');sync();
        });
        list.appendChild(it);
      });
    }
    btn.addEventListener('click',function(ev){
      ev.stopPropagation();ev.preventDefault();
      var open=!list.classList.contains('open');
      Array.prototype.forEach.call(document.querySelectorAll('.cs-list.open'),function(l){l.classList.remove('open')});
      if(open){fit();build();list.classList.add('open');var s=list.querySelector('.sel');if(s)list.scrollTop=Math.max(0,s.offsetTop-80)}
    });
    document.addEventListener('click',function(){list.classList.remove('open')});
    sel.addEventListener('change',sync);
    sync();
    var iv=setInterval(function(){if(!btn.isConnected){clearInterval(iv);return}sync()},200);
  }
  function scan(){Array.prototype.forEach.call(document.querySelectorAll('select'),function(s){if(!s.hasAttribute('data-cs')&&!s.closest('.coord'))make(s)})}
  scan();var si=setInterval(function(){if(!document.querySelector('.pl')){clearInterval(si);return}scan()},200);
})();
