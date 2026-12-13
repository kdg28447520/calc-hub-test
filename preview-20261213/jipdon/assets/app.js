const $=id=>document.getElementById(id);
const num=id=>{const el=$(id);return el?parseFloat(String(el.value).replace(/,/g,''))||0:0};
const won=n=>Math.round(n).toLocaleString('ko-KR')+'원';
const manwon=n=>{const m=n/10000;return (Math.round(m*10)/10).toLocaleString('ko-KR')+'만원'};
function copyText(text,btn){navigator.clipboard.writeText(text).then(()=>{const old=btn.textContent;btn.textContent='복사했어요';setTimeout(()=>btn.textContent=old,1600)}).catch(()=>{prompt('아래 내용을 복사하세요',text)})}
function acquisitionTax(price,area,kind){
  let rate,eduRate,farmRate;
  if(kind==='heavy8'){rate=.08;eduRate=.004;farmRate=area>85?.006:0}
  else if(kind==='heavy12'){rate=.12;eduRate=.004;farmRate=area>85?.01:0}
  else{
    if(price<=600000000)rate=.01;
    else if(price<=900000000)rate=Math.round(((price/100000000)*(2/3)-3)/100*10000)/10000;
    else rate=.03;
    eduRate=rate*.1;farmRate=area>85?.002:0;
  }
  const tax=price*rate,edu=price*eduRate,farm=price*farmRate;
  return{rate,eduRate,farmRate,tax,edu,farm,total:tax+edu+farm};
}
function brokerage(type,amount){
  const sale=[[50000000,.006,2500000/10],[200000000,.005,800000],[900000000,.004,Infinity],[1200000000,.005,Infinity],[1500000000,.006,Infinity],[Infinity,.007,Infinity]];
  const rent=[[50000000,.005,200000],[100000000,.004,300000],[600000000,.003,Infinity],[1200000000,.004,Infinity],[1500000000,.005,Infinity],[Infinity,.006,Infinity]];
  const table=type==='sale'?sale:rent;
  for(const[limit,rate,cap]of table){if(amount<limit||limit===Infinity)return{rate,cap,fee:Math.min(amount*rate,cap)}}
}
function monthlyDealAmount(deposit,monthly){
  let amount=deposit+monthly*100;let mult=100;
  if(amount<50000000){amount=deposit+monthly*70;mult=70}
  return{amount,mult};
}
function segInit(id,cb){
  const box=$(id);if(!box)return;
  box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    box.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');cb(b.dataset.v);
  }));
}
function bind(ids,fn){ids.forEach(id=>{const el=$(id);if(el){el.addEventListener('input',fn);el.addEventListener('change',fn)}});fn()}
