'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','فتح القائمة');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة');});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const topic=document.querySelector('#topic');
document.querySelectorAll('[data-product]').forEach(a=>a.addEventListener('click',()=>{topic.value=a.dataset.product;}));
const form=document.querySelector('#project-form');
const output=document.querySelector('#request-output');
const message=document.querySelector('#message');
const status=document.querySelector('#status');
const emailLink=document.querySelector('#send-email');
const emailAddress='blink.software.solutions@outlook.com';
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);message.value='مرحباً Blink،\n\nالاسم / المؤسسة: '+data.get('name')+'\nنوع الطلب: '+data.get('topic')+'\nالتفاصيل: '+data.get('details')+'\n\nأرغب في معرفة المزيد حول إمكانية التعاون. شكراً.';const subject='طلب مشروع / استفسار — '+data.get('topic');emailLink.href='mailto:'+emailAddress+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message.value);output.hidden=false;status.textContent='';message.focus();message.select();});
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);status.textContent='تم نسخ الرسالة.';}catch{message.focus();message.select();status.textContent='حدّدنا الرسالة لتتمكن من نسخها يدوياً.';}});
form.addEventListener('input',e=>{if(e.target!==message){output.hidden=true;status.textContent='';}});
document.querySelector('#year').textContent=String(new Date().getFullYear());
