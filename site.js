const sales='sales@velmont.example';
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
if($('.hero')){
 const slides=[
 ['hero','OEM & ODM Manufacturer','Stainless Steel','Flatware','Custom cutlery for global brands, wholesalers<br class="wide"> and hospitality suppliers.','products','Explore Products','Mirror polished stainless steel cutlery'],
 ['1','Surface finishes','Satin Gold','Collection','A soft brushed finish for private label sets<br class="wide"> and hotel dining rooms.','products','View Collection','Gold dinner set'],
 ['factory','Inside our factory','Precision','Polishing','See how we shape, smooth and polish<br class="wide"> each piece of stainless steel.','factory','Our Factory','Spoon polishing']
 ];
 let i=0;
 all('.controls button').forEach((b,k)=>b.onclick=()=>{
 i=(i+(k?1:2))%3;
 const [file,label,title,word,copy,url,action,alt]=slides[i];
 $('.hero').classList.toggle('other',i!==0);
 $('.back').src='assets/'+file+'.jpg';$('.back').alt=alt;
 $('.story .label').textContent=label;$('h1').innerHTML=title+'<br><em>'+word+'</em>';
 $('.story p').innerHTML=copy;$('.story a').href=url+'.html'+(i===1?'#model1':'');
 $('.story a').firstChild.nodeValue=action;
 $('.controls span').textContent='0'+(i+1);$('.controls i').style.setProperty('--progress',(i+1)*100/3+'%');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.back').animate([{opacity:.4},{opacity:1}],{duration:400});
 })
}
if($('.filters')){
 all('.filters button').forEach(b=>b.onclick=()=>{
 all('.filters button').forEach(t=>t.setAttribute('aria-pressed',b===t));
 all('.grid a').forEach(a=>a.hidden=!!b.dataset.kind&&b.dataset.kind!==a.dataset.kind)
 });
 function show(){
 const current=document.getElementById(location.hash.slice(1));
 all('dialog[open]').forEach(d=>{if(d!==current)d.close()});
 if(current instanceof HTMLDialogElement&&!current.open)current.showModal();
 }
 all('dialog').forEach(d=>{
 d.querySelector('button').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d)d.close()};
 d.onclose=()=>{if(location.hash==='#'+d.id)history.replaceState(null,'',location.href.split('#')[0])};
 });
 addEventListener('hashchange',show);addEventListener('pageshow',show);
}
if($('form')){
 const form=$('form'),product=$('select'),draft=$('#draft'),area=$('#draft textarea'),statusLine=$('[role=status]');
 $('.email').textContent=sales;
 product.value=new URLSearchParams(location.search).get('model')||'';
 if(product.selectedIndex<0)product.selectedIndex=0;
 form.oninput=()=>draft.hidden=true;
 form.onsubmit=e=>{
 e.preventDefault();
 const data=Object.fromEntries(new FormData(form)),item=product.selectedOptions[0].text;
 const body=`Dear Velmont team,

Please quote for ${item}.
Quantity: ${data.qty}
Destination: ${data.port}
${data.details}

Please include the minimum order, lead time and sample cost.

Best regards,
${data.buyer}
${data.email}`;
 area.value=body;
 $('#draft a').href='mailto:'+sales+'?subject='+encodeURIComponent('Quotation request – '+item)+'&body='+encodeURIComponent(body);
 statusLine.textContent='Review the draft and send it from your email app.';
 draft.hidden=false;draft.scrollIntoView({block:'nearest'});
 };
 $('#draft button').onclick=async()=>{
 try{await navigator.clipboard.writeText(area.value);statusLine.textContent='Draft copied.'}
 catch{area.select();statusLine.textContent=document.execCommand('copy')?'Draft copied.':'Select Copy to copy the highlighted draft.'}
 };
}
