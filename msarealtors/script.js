
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Math.round(n));

function calculate(){const size=Math.max(0,Number(document.querySelector('#size').value)||0),rate=Number(document.querySelector('#rate').value),pct=Number(document.querySelector('#loan').value),years=Number(document.querySelector('#years').value),annual=Math.max(0,Number(document.querySelector('#interest').value)||0);
const cost=size*rate,principal=cost*pct/100,r=annual/1200,n=years*12;
const emi=principal===0?0:r===0?principal/n:principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
document.querySelector('#plotCost').textContent=money(cost);
document.querySelector('#loanAmount').textContent=money(principal);
document.querySelector('#downPayment').textContent=money(cost-principal);
document.querySelector('#emi').textContent=money(emi)}
['size','rate','loan','years','interest'].forEach(id=>document.getElementById(id).addEventListener('input',calculate));
calculate();
const menu=document.querySelector('#menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
function toast(msg){const t=document.querySelector('#toast');
t.textContent=msg;t.classList.add('show');
setTimeout(()=>t.classList.remove('show'),3000)}
document.querySelectorAll('.enquire').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#project').value=b.dataset.project;
document.querySelector('#visit').scrollIntoView({behavior:'smooth'});
toast('Project selected. Complete the form to send your enquiry.')}));
document.querySelector('#visitForm').addEventListener('submit',e=>{e.preventDefault();const mobile=document.querySelector('#mobile').value.trim();if(!/^[6-9]\d{9}$/.test(mobile)){toast('Please enter a valid 10-digit Indian mobile number.');
    return}const d=id=>document.querySelector('#'+id).value;const msg=`Hello, I would like to book a site visit.%0AName: ${encodeURIComponent(d('name'))}%0AMobile: ${encodeURIComponent(mobile)}%0AProject: ${encodeURIComponent(d('project'))}%0APlot size: ${encodeURIComponent(d('plot'))}%0ADate: ${encodeURIComponent(d('date')||'Flexible')}%0ABank loan: ${encodeURIComponent(d('bank'))}%0AMessage: ${encodeURIComponent(d('message'))}`;
    window.open('https://wa.me/919573670633?text='+msg,'_blank','noopener')});
document.querySelector('#whatsapp').addEventListener('click',()=>window.open('https://wa.me/919573670633','_blank','noopener'));
