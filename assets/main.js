
(function(){
  var s=document.querySelector('.hero .slides');if(!s)return;
  var n=s.children.length,i=0,dots=document.querySelectorAll('.hero .nums i');
  function go(k){i=(k+n)%n;s.style.transform='translateX(-'+(i*100)+'%)';dots.forEach(function(d,j){d.className=j==i?'on':'';});}
  dots.forEach(function(d,j){d.onclick=function(){go(j);};});
  setInterval(function(){go(i+1);},5000);
})();
function accGo(el){document.querySelectorAll('.acc li').forEach(function(l){l.className=l===el?'on':'';});}
function toggleNav(){document.querySelector('nav.main').classList.toggle('open');}
function partFilter(){
  var q=(document.getElementById('pq').value||'').toLowerCase();
  var g=document.querySelector('.filter-bar button.on').dataset.g;
  document.querySelectorAll('.part-card').forEach(function(c){
    var ok=c.dataset.name.indexOf(q)>=0&&(g==='all'||c.dataset.g===g);
    c.style.display=ok?'':'none';
  });
}
function setG(btn){document.querySelectorAll('.filter-bar button').forEach(function(b){b.className='';});btn.className='on';partFilter();}
function noContact(e){e.preventDefault();alert(document.documentElement.lang==='zh-CN'?'联系方式即将公布，敬请期待。':'Contact details will be available soon.');return false;}
