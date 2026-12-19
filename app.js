const checks=[...document.querySelectorAll('.task input')];
checks.forEach((box,i)=>{const key='120unlock-check-'+i;box.checked=localStorage.getItem(key)==='1';box.addEventListener('change',()=>localStorage.setItem(key,box.checked?'1':'0'))});
document.getElementById('reset').addEventListener('click',()=>{checks.forEach((box,i)=>{box.checked=false;localStorage.removeItem('120unlock-check-'+i)})});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}