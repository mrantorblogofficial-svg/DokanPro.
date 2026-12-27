'use strict';
/* ---------- Text: [Bengali, English] ---------- */
const T={tag:['স্মার্ট দোকান। সহজ ব্যবসা।','Smart Shop. Simple Business.'],
home:['হোম','Home'],products:['পণ্য','Products'],sell:['বিক্রি','Sell'],customers:['কাস্টমার','Customers'],more:['হিসাব','Accounts'],
todaySales:['আজকের বিক্রি','Today’s sales'],todayProfit:['আজকের লাভ','Today’s profit'],stockValue:['মোট স্টকের মূল্য','Total stock value'],totalProducts:['মোট পণ্য','Total products'],low:['কম স্টক','Low stock'],totalDue:['মোট বাকি','Total customer due'],recent:['সাম্প্রতিক লেনদেন','Recent transactions'],overview:['গত ৭ দিনের বিক্রি','Sales, last 7 days'],
add:['যোগ করুন','Add'],edit:['সম্পাদনা','Edit'],del:['মুছুন','Delete'],save:['সংরক্ষণ','Save'],cancel:['বাতিল','Cancel'],close:['বন্ধ করুন','Close'],print:['প্রিন্ট','Print'],search:['নাম বা ক্যাটাগরি খুঁজুন','Search name or category'],empty:['এখনও কিছু নেই','Nothing here yet'],saved:['সংরক্ষিত হয়েছে','Saved'],sure:['আপনি কি নিশ্চিত?','Are you sure?'],
addProduct:['নতুন পণ্য যোগ করুন','Add product'],pname:['পণ্যের নাম','Product name'],cat:['ক্যাটাগরি','Category'],buy:['ক্রয়মূল্য (৳)','Purchase price (৳)'],sellp:['বিক্রয়মূল্য (৳)','Selling price (৳)'],qty:['পরিমাণ','Quantity'],stock:['স্টক','Stock'],lowAt:['কম স্টক সতর্কতার সীমা','Low stock alert at'],
pick:['পণ্য বাছাই করুন','Select product'],addCart:['তালিকায় যোগ করুন','Add to bill'],total:['মোট','Total'],paid:['জমা (ফাঁকা রাখলে পুরো টাকা)','Paid (blank = full amount)'],paidS:['জমা','Paid'],due:['বাকি','Due'],cust:['কাস্টমার','Customer'],walkin:['নগদ ক্রেতা','Walk-in customer'],complete:['বিক্রি সম্পন্ন করুন','Complete sale'],history:['বিক্রির ইতিহাস','Sales history'],invoice:['রসিদ','Invoice'],price:['দর','Price'],
addCust:['নতুন কাস্টমার যোগ করুন','Add customer'],name:['নাম','Name'],phone:['মোবাইল নম্বর','Phone number'],opening:['আগের বাকি (৳)','Previous due (৳)'],balance:['বর্তমান বাকি','Balance due'],collect:['টাকা জমা নিন','Collect payment'],amount:['টাকার পরিমাণ (৳)','Amount (৳)'],payment:['বাকি আদায়','Payment received'],purchases:['কেনার ইতিহাস','Purchase history'],
finance:['আয়-ব্যয়','Finance'],reports:['রিপোর্ট','Reports'],data:['ডেটা','Data'],income:['অন্যান্য আয়','Other income'],expense:['খরচ','Expense'],purchase:['মাল কেনা','Stock purchase'],note:['বিবরণ','Description'],date:['তারিখ','Date'],type:['ধরন','Type'],cash:['ব্যবসার মোট ব্যালেন্স','Total business balance'],cashNote:['বিক্রির জমা + বাকি আদায় + আয় − খরচ − মাল কেনা','Sales receipts + collections + income − expenses − stock purchases'],today:['আজ','Today'],month:['এই মাস','This month'],
day:['দৈনিক','Daily'],week:['সাপ্তাহিক','Weekly'],mon:['মাসিক','Monthly'],salesT:['মোট বিক্রি','Total sales'],cost:['বিক্রীত পণ্যের ক্রয়মূল্য','Cost of goods sold'],gross:['মোট লাভ','Gross profit'],net:['নিট লাভ / ক্ষতি','Net profit / loss'],retail:['বিক্রয়মূল্যে স্টক','Stock at selling price'],
export:['ব্যাকআপ ডাউনলোড','Export backup'],import:['ব্যাকআপ থেকে ফেরত আনুন','Import backup'],wipe:['সব ডেটা মুছুন','Delete all data'],dataNote:['ডেটা শুধু এই ব্রাউজারে থাকে। নিয়মিত ব্যাকআপ রাখুন।','Data stays in this browser only. Back it up regularly.'],
eReq:['সব ঘর পূরণ করুন','Fill in all required fields'],eNum:['সঠিক সংখ্যা দিন','Enter a valid number'],eStock:['স্টকে এত পণ্য নেই','Not enough stock'],eCart:['অন্তত একটি পণ্য যোগ করুন','Add at least one product'],ePaid:['জমা মোট টাকার বেশি হতে পারবে না','Paid cannot exceed the total'],eDueC:['বাকিতে বিক্রি করতে কাস্টমার বাছাই করুন','Select a customer to sell on credit'],eAmt:['বাকির চেয়ে বেশি নেওয়া যাবে না','Amount is more than the due'],eBal:['বাকি থাকলে বা হিসাব অমিল হলে মোছা যাবে না','Cannot delete: it would leave the balance wrong'],eDup:['এই নাম্বার আগে থেকেই আছে','This phone number already exists'],ePhone:['সঠিক মোবাইল নম্বর দিন','Enter a valid phone number'],eFile:['ফাইলটি সঠিক ব্যাকআপ নয়','This file is not a valid backup'],eSave:['সংরক্ষণ করা যায়নি, স্টোরেজ পূর্ণ বা বন্ধ','Could not save: storage is full or blocked'],eCorrupt:['পুরনো ডেটা নষ্ট ছিল; আলাদা করে রাখা হয়েছে','Saved data was damaged; a copy was set aside']};

/* ---------- State and helpers ---------- */
const KEY='dokanpro_data',UI='dokanpro_ui';
const $=s=>document.querySelector(s);
const t=k=>T[k][ui.lang==='bn'?0:1];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const r2=n=>Math.round((n+Number.EPSILON)*100)/100;
const r3=n=>Math.round(n*1000)/1000;
const sum=(a,f)=>r2(a.reduce((s,x)=>s+f(x),0));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const loc=()=>ui.lang==='bn'?'bn-BD':'en-IN';
const nf=n=>n.toLocaleString(loc(),{maximumFractionDigits:3});
const money=n=>(n<0?'−':'')+'৳'+Math.abs(r2(n)).toLocaleString(loc(),{maximumFractionDigits:2});
const day=ms=>{const d=new Date(ms),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`};
const today=()=>day(Date.now());
const shift=(key,n)=>{const d=new Date(key+'T12:00');d.setDate(d.getDate()+n);return day(d)};
const when=ms=>new Date(ms).toLocaleDateString(loc(),{day:'numeric',month:'short',year:'numeric'});
/* Accepts Bengali or English digits; NaN when invalid */
const num=s=>{s=String(s).trim().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));return /^\d+(\.\d+)?$/.test(s)&&+s<=1e9?+s:NaN};

let ui={lang:'bn',theme:'light'},db,page='home',tab='finance',rtab='day',rdate=today(),query='',cart=[],draft={cust:'',paid:''},printable='';
const empty=()=>({products:[],customers:[],sales:[],payments:[],txns:[]});

/* ---------- Storage ---------- */
function validate(d){
  const bad=()=>{throw new Error('invalid data')};
  const obj=x=>x&&typeof x==='object'?x:bad();
  const str=v=>typeof v==='string'&&v.length<=200?v:bad();
  const n=v=>Number.isFinite(v)&&v>=0&&v<=1e15?v:bad();
  const id=v=>typeof v==='string'&&/^\w{1,40}$/.test(v)?v:bad();
  const list=(a,f)=>{if(!Array.isArray(a))bad();const out=a.map(x=>f(obj(x)));if(out[0]&&out[0].id&&new Set(out.map(x=>x.id)).size!==out.length)bad();return out};
  obj(d);
  return {
    products:list(d.products,p=>({id:id(p.id),name:str(p.name),cat:str(p.cat),buy:n(p.buy),sell:n(p.sell),qty:n(p.qty),low:n(p.low)})),
    customers:list(d.customers,c=>({id:id(c.id),name:str(c.name),phone:str(c.phone),open:n(c.open)})),
    sales:list(d.sales,s=>({id:id(s.id),no:n(s.no),at:n(s.at),cust:str(s.cust),custName:str(s.custName),total:n(s.total),paid:n(s.paid),due:n(s.due),items:list(s.items,i=>({pid:str(i.pid),name:str(i.name),qty:n(i.qty),price:n(i.price),cost:n(i.cost)}))})),
    payments:list(d.payments,p=>({id:id(p.id),at:n(p.at),cust:id(p.cust),amt:n(p.amt)})),
    txns:list(d.txns,x=>({id:id(x.id),at:n(x.at),type:['income','expense','purchase'].includes(x.type)?x.type:bad(),note:str(x.note),amt:n(x.amt)}))
  };
}
function load(){
  try{const u=JSON.parse(localStorage.getItem(UI));if(u)ui={lang:u.lang==='en'?'en':'bn',theme:u.theme==='dark'?'dark':'light'}}catch(e){}
  db=empty();
  let raw=null;
  try{raw=localStorage.getItem(KEY);if(raw)db=validate(JSON.parse(raw))}
  catch(e){try{if(raw)localStorage.setItem(KEY+'_damaged',raw)}catch(_){}setTimeout(()=>toast(t('eCorrupt')),100)}
}
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(db));localStorage.setItem(UI,JSON.stringify(ui))}
  catch(e){toast(t('eSave'));return false}
  return true;
}

/* ---------- Calculations ---------- */
const dueOf=c=>r2(c.open+sum(db.sales.filter(s=>s.cust===c.id),s=>s.due)-sum(db.payments.filter(p=>p.cust===c.id),p=>p.amt));
const lows=()=>db.products.filter(p=>p.qty<=p.low);
const inCart=id=>sum(cart.filter(i=>i.pid===id),i=>i.qty);
function stats(from,to){
  const within=x=>day(x.at)>=from&&day(x.at)<=to;
  const list=db.sales.filter(within),tx=db.txns.filter(within);
  const sales=sum(list,s=>s.total),cost=sum(list,s=>sum(s.items,i=>i.cost*i.qty));
  const income=sum(tx.filter(x=>x.type==='income'),x=>x.amt),expense=sum(tx.filter(x=>x.type==='expense'),x=>x.amt);
  return {list,sales,cost,gross:r2(sales-cost),income,expense,net:r2(sales-cost+income-expense)};
}
const cash=()=>r2(sum(db.sales,s=>s.paid)+sum(db.payments,p=>p.amt)+sum(db.txns,x=>x.type==='income'?x.amt:-x.amt));
const range=()=>rtab==='day'?[rdate,rdate]:rtab==='week'?[shift(rdate,-6),rdate]:[rdate.slice(0,8)+'01',rdate.slice(0,8)+'31'];

/* ---------- Reusable UI ---------- */
let timer;
function toast(msg){const el=$('#toast');el.textContent=msg;el.className='show';clearTimeout(timer);timer=setTimeout(()=>el.className='',2500)}
function modal(html){const d=$('#dlg');d.innerHTML=html;if(!d.open)d.showModal()}
const btn=(a,label,id='',cls='btn')=>`<button type="button" class="${cls}" data-a="${a}" data-id="${id}">${label}</button>`;
const item=(title,sub,end='',extra='')=>`<div class="item"><div><strong>${title}</strong><div class="sub">${sub}</div></div><div class="end">${end}${extra}</div></div>`;
const list=rows=>`<div class="list">${rows.join('')||`<div class="empty">${t('empty')}</div>`}</div>`;
const card=(label,value,cls='',go='')=>`<${go?`button data-a="go" data-id="${go}"`:'div'} class="card"><small>${label}</small><b class="${cls}">${value}</b></${go?'button':'div'}>`;
const tone=n=>n<0?'bad':'good';
const seg=(a,keys,on)=>`<div class="seg">${keys.map(k=>btn(a,t(k),k,k===on?'on':'')).join('')}</div>`;
const opts=(arr,sel)=>arr.map(([v,l])=>`<option value="${v}" ${v===sel?'selected':''}>${l}</option>`).join('');

/* fields: [name, label, value, kind or options]. onSave returns an error key, or nothing. */
function form(title,fields,onSave){
  modal(`<h2>${title}</h2><form novalidate>${fields.map(([n,l,v='',k='text'])=>`<label>${l}${Array.isArray(k)?`<select name="${n}">${opts(k,v)}</select>`:`<input name="${n}" value="${esc(v)}" type="${k==='num'?'text':k}" ${k==='num'?'inputmode="decimal"':'maxlength="80"'}>`}</label>`).join('')}<p class="err" role="alert"></p><div class="row">${btn('close',t('cancel'),'','btn ghost')}<button class="btn">${t('save')}</button></div></form>`);
  $('#dlg form').onsubmit=e=>{
    e.preventDefault();
    const v=Object.fromEntries(new FormData(e.target));
    for(const k in v)v[k]=v[k].trim();
    const err=onSave(v);
    if(err){$('#dlg .err').textContent=t(err);return}
    if(save()){$('#dlg').close();toast(t('saved'))}
    render();
  };
}

/* ---------- Pages ---------- */
function activity(){
  const who=id=>esc((db.customers.find(c=>c.id===id)||{}).name||'');
  return [...db.sales.map(s=>[s.at,`${t('invoice')} #${nf(s.no)}`,esc(s.custName)||t('walkin'),s.total,'good']),
    ...db.payments.map(p=>[p.at,t('payment'),who(p.cust),p.amt,'good']),
    ...db.txns.map(x=>[x.at,t(x.type),esc(x.note),x.amt,x.type==='income'?'good':'bad'])]
    .sort((a,b)=>b[0]-a[0]).slice(0,6).map(([at,a,b,amt,c])=>item(a,`${b} <br>${when(at)}`,`<b class="${c}">${money(amt)}</b>`));
}
function productRows(){
  const q=query.toLowerCase();
  return list(db.products.filter(p=>(p.name+' '+p.cat).toLowerCase().includes(q)).map(p=>item(esc(p.name),
    `${esc(p.cat)}<br>${t('buy')}: ${money(p.buy)}<br>${t('sellp')}: ${money(p.sell)}<br><b class="${p.qty<=p.low?'bad':'good'}">${t('stock')}: ${nf(p.qty)}${p.qty<=p.low?' ⚠ '+t('low'):''}</b>`,
    btn('product',t('edit'),p.id,'mini'),'<br><br>'+btn('delProduct',t('del'),p.id,'mini bad'))));
}
const pages={
  home(){
    const s=stats(today(),today()),days=[...Array(7)].map((_,i)=>shift(today(),i-6)),vals=days.map(d=>stats(d,d).sales),max=Math.max(...vals,1);
    return `<section class="memo">${t('todaySales')}<strong>${money(s.sales)}</strong><div class="split"><span>${t('todayProfit')}</span><b>${money(s.net)}</b></div></section>
    <div class="grid">${card(t('stockValue'),money(sum(db.products,p=>p.qty*p.buy)),'','products')}${card(t('totalProducts'),nf(db.products.length),'','products')}${card(t('low'),nf(lows().length),lows().length?'bad':'','products')}${card(t('totalDue'),money(sum(db.customers,dueOf)),'bad','customers')}</div>
    ${lows().length?`<h3>${t('low')}</h3>`+list(lows().map(p=>item(esc(p.name),esc(p.cat),`<b class="bad">${nf(p.qty)}</b>`))):''}
    <h3>${t('overview')}</h3><div class="card chart">${days.map((d,i)=>`<div title="${money(vals[i])}">${vals[i]?money(Math.round(vals[i])):''}<i style="height:${vals[i]/max*75}%"></i>${new Date(d+'T12:00').toLocaleDateString(loc(),{weekday:'short'})}</div>`).join('')}</div>
    <h3>${t('recent')}</h3>${list(activity())}`;
  },
  products:()=>`<h2>${t('products')}</h2><div class="row">${btn('product',t('addProduct'))}</div><input id="q" type="search" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(query)}"><div id="rows" style="margin-top:10px">${productRows()}</div>`,
  sell(){
    const total=sum(cart,i=>r2(i.qty*i.price));
    return `<h2>${t('sell')}</h2><div class="card"><label>${t('pick')}<select id="pid">${opts(db.products.filter(p=>p.qty>0).map(p=>[p.id,`${esc(p.name)} — ${money(p.sell)} (${nf(p.qty)})`]))}</select></label><label>${t('qty')}<input id="qty" inputmode="decimal" value="1"></label><div class="row">${btn('addCart',t('addCart'))}</div></div>
    <h3>${t('total')}: ${money(total)}</h3>${list(cart.map((i,n)=>item(esc(i.name),`${nf(i.qty)} × ${money(i.price)}`,`<b>${money(i.qty*i.price)}</b> `,btn('rmCart','✕',n,'mini'))))}
    <label>${t('cust')}<select id="cust">${opts([['',t('walkin')],...db.customers.map(c=>[c.id,esc(c.name)])],draft.cust)}</select></label><label>${t('paid')}<input id="paid" inputmode="decimal" value="${esc(draft.paid)}"></label><div class="row">${btn('checkout',t('complete'))}</div>
    <h3>${t('history')}</h3>${list([...db.sales].reverse().map(s=>item(`#${nf(s.no)} ${esc(s.custName)||t('walkin')}`,`${when(s.at)}${s.due?` <span class="bad">${t('due')} ${money(s.due)}</span>`:''}`,`<b>${money(s.total)}</b><br>`,btn('invoice',t('invoice'),s.id,'mini')+' '+btn('delSale',t('del'),s.id,'mini bad'))))}`;
  },
  customers:()=>`<h2>${t('customers')}</h2><div class="row">${btn('customer',t('addCust'))}</div>${list(db.customers.map(c=>item(esc(c.name),esc(c.phone),`<b class="${dueOf(c)?'bad':'good'}">${t('due')} ${money(dueOf(c))}</b><br>`,btn('detail',t('purchases'),c.id,'mini'))))}`,
  more:()=>seg('tab',['finance','reports','data'],tab)+subpages[tab]()
};
function plCards(s){return `<div class="grid">${['salesT','cost','gross','income','expense','net'].map((k,i)=>{const v=[s.sales,s.cost,s.gross,s.income,s.expense,s.net][i];return card(t(k),money(v),k==='net'?tone(v):'')}).join('')}</div>`}
const subpages={
  finance(){
    const m=today().slice(0,8);
    return `<section class="memo">${t('cash')}<strong>${money(cash())}</strong><small>${t('cashNote')}</small></section><div class="row">${['income','expense','purchase'].map(k=>btn('txn','+ '+t(k),k)).join('')}</div><h3>${t('today')}</h3>${plCards(stats(today(),today()))}<h3>${t('month')}</h3>${plCards(stats(m+'01',m+'31'))}<h3>${t('finance')}</h3>${list([...db.txns].sort((a,b)=>b.at-a.at).map(x=>item(t(x.type),`${esc(x.note)}<br>${when(x.at)}`,`<b class="${x.type==='income'?'good':'bad'}">${money(x.amt)}</b><br>`,btn('delTxn',t('del'),x.id,'mini'))))}`;
  },
  reports(){
    const head=seg('rtab',['day','week','mon','stock'],rtab);
    if(rtab==='stock'){
      printable=`<h2>DokanPro — ${t('stock')} (${when(Date.now())})</h2><table><tr><th>${t('pname')}</th><th>${t('qty')}</th><th>${t('buy')}</th><th>${t('total')}</th></tr>${db.products.map(p=>`<tr><td>${esc(p.name)}${p.qty<=p.low?' ⚠':''}</td><td>${nf(p.qty)}</td><td>${money(p.buy)}</td><td>${money(p.qty*p.buy)}</td></tr>`).join('')}</table><p><b>${t('stockValue')}: ${money(sum(db.products,p=>p.qty*p.buy))}</b></p><p>${t('retail')}: ${money(sum(db.products,p=>p.qty*p.sell))}</p>`;
      return head+`<div class="card">${printable}</div><div class="row">${btn('print',t('print'))}</div>`;
    }
    const [a,b]=range(),s=stats(a,b),title=rtab==='mon'?a.slice(0,7):a===b?a:`${a} – ${b}`;
    const rows=`<table><tr><th>${t('invoice')}</th><th>${t('total')}</th><th>${t('paidS')}</th><th>${t('due')}</th></tr>${s.list.map(x=>`<tr><td>#${nf(x.no)} ${when(x.at)}</td><td>${money(x.total)}</td><td>${money(x.paid)}</td><td>${money(x.due)}</td></tr>`).join('')}</table>`;
    printable=`<h2>DokanPro — ${t(rtab)}: ${title}</h2>${plCards(s)}${rows}`;
    return head+`<label>${t('date')}<input id="rdate" type="date" value="${rdate}"></label><div>${printable}</div><div class="row">${btn('print',t('print'))}</div>`;
  },
  data:()=>`<h2>${t('data')}</h2><p class="sub">${t('dataNote')}</p><div class="row">${btn('export',t('export'))}</div><label>${t('import')}<input id="file" type="file" accept=".json,application/json"></label><div class="row">${btn('wipe',t('wipe'),'','btn ghost bad')}</div>`
};

const icons={home:'M3 11l9-8 9 8M5 10v10h14V10',products:'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',sell:'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',customers:'M9 11a4 4 0 100-8 4 4 0 000 8M2 21c0-4 3-6 7-6s7 2 7 6M17 4a4 4 0 010 7M18 15c3 1 4 3 4 6',more:'M4 20V10M10 20V4M16 20v-7M22 20H2'};
function render(){
  const root=document.documentElement;root.lang=ui.lang;root.dataset.theme=ui.theme;
  $('#tag').textContent=t('tag');$('#langBtn').textContent=ui.lang==='bn'?'EN':'বাং';$('#themeBtn').textContent=ui.theme==='dark'?'☀':'☾';
  $('#view').innerHTML=pages[page]();
  $('#nav').innerHTML=Object.keys(icons).map(k=>`<button data-a="go" data-id="${k}" class="${k===page?'on':''}"><svg viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>${t(k)}</button>`).join('');
}

/* ---------- Actions ---------- */
function invoice(s){
  printable=`<h2>DokanPro</h2><p>${t('invoice')} #${nf(s.no)} | ${when(s.at)}<br>${t('cust')}: ${esc(s.custName)||t('walkin')}</p><table><tr><th>${t('pname')}</th><th>${t('qty')}</th><th>${t('price')}</th><th>${t('total')}</th></tr>${s.items.map(i=>`<tr><td>${esc(i.name)}</td><td>${nf(i.qty)}</td><td>${money(i.price)}</td><td>${money(i.qty*i.price)}</td></tr>`).join('')}</table><p><b>${t('total')}: ${money(s.total)}</b><br>${t('paidS')}: ${money(s.paid)}<br>${t('due')}: ${money(s.due)}</p>`;
  modal(printable+`<div class="row">${btn('close',t('close'),'','btn ghost')}${btn('print',t('print'))}</div>`);
}
const find=(key,id)=>db[key].find(x=>x.id===id);
function remove(key,id){if(!confirm(t('sure')))return;db[key]=db[key].filter(x=>x.id!==id);save();render()}
const actions={
  go(id){page=id;render();scrollTo(0,0)},
  tab(id){tab=id;render()},
  rtab(id){rtab=id;render()},
  lang(){ui.lang=ui.lang==='bn'?'en':'bn';save();render()},
  theme(){ui.theme=ui.theme==='dark'?'light':'dark';save();render()},
  close(){$('#dlg').close()},
  print(){$('#print').innerHTML=printable;window.print()},
  product(id){
    const p=find('products',id)||{};
    form(p.id?t('edit'):t('addProduct'),[['name',t('pname'),p.name],['cat',t('cat'),p.cat],['buy',t('buy'),p.buy,'num'],['sell',t('sellp'),p.sell,'num'],['qty',t('stock'),p.qty,'num'],['low',t('lowAt'),p.low??5,'num']],v=>{
      if(!v.name||!v.cat)return'eReq';
      const n={buy:num(v.buy),sell:num(v.sell),qty:num(v.qty),low:num(v.low)};
      if(Object.values(n).some(Number.isNaN))return'eNum';
      const data={name:v.name,cat:v.cat,buy:r2(n.buy),sell:r2(n.sell),qty:r3(n.qty),low:r3(n.low)};
      if(p.id)Object.assign(p,data);else db.products.push({id:uid(),...data});
      cart=[];
    });
  },
  delProduct(id){cart=[];remove('products',id)},
  addCart(){
    const p=find('products',$('#pid').value),q=r3(num($('#qty').value));
    if(!p)return toast(t('eCart'));
    if(!(q>0))return toast(t('eNum'));
    if(q>r3(p.qty-inCart(p.id)))return toast(t('eStock'));
    const old=cart.find(i=>i.pid===p.id);
    if(old)old.qty=r3(old.qty+q);else cart.push({pid:p.id,name:p.name,qty:q,price:p.sell,cost:p.buy});
    render();
  },
  rmCart(n){cart.splice(+n,1);render()},
  checkout(){
    if(!cart.length)return toast(t('eCart'));
    const total=sum(cart,i=>r2(i.qty*i.price)),paid=draft.paid.trim()===''?total:r2(num(draft.paid));
    if(Number.isNaN(paid))return toast(t('eNum'));
    if(paid>total)return toast(t('ePaid'));
    const c=find('customers',draft.cust);
    if(paid<total&&!c)return toast(t('eDueC'));
    if(cart.some(i=>{const p=find('products',i.pid);return !p||p.qty<i.qty}))return toast(t('eStock'));
    const s={id:uid(),no:Math.max(0,...db.sales.map(x=>x.no))+1,at:Date.now(),cust:c?c.id:'',custName:c?c.name:'',items:cart,total,paid,due:r2(total-paid)};
    cart.forEach(i=>{const p=find('products',i.pid);p.qty=r3(p.qty-i.qty)});
    db.sales.push(s);cart=[];draft={cust:'',paid:''};
    save();render();invoice(s);
  },
  invoice(id){invoice(find('sales',id))},
  delSale(id){
    const s=find('sales',id),c=find('customers',s.cust);
    if(c&&dueOf(c)<s.due)return toast(t('eBal'));
    if(!confirm(t('sure')))return;
    s.items.forEach(i=>{const p=find('products',i.pid);if(p)p.qty=r3(p.qty+i.qty)});
    db.sales=db.sales.filter(x=>x!==s);cart=[];save();render();
  },
  customer(id){
    const c=find('customers',id)||{};
    form(c.id?t('edit'):t('addCust'),[['name',t('name'),c.name],['phone',t('phone'),c.phone,'tel'],['open',t('opening'),c.open??0,'num']],v=>{
      if(!v.name||!v.phone)return'eReq';
      const phone=v.phone.replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\s-]/g,''),open=r2(num(v.open));
      if(!/^\+?\d{6,15}$/.test(phone))return'ePhone';
      if(db.customers.some(x=>x!==c&&x.phone===phone))return'eDup';
      if(Number.isNaN(open))return'eNum';
      if(c.id&&dueOf(c)-c.open+open<0)return'eBal';
      if(c.id)Object.assign(c,{name:v.name,phone,open});else db.customers.push({id:uid(),name:v.name,phone,open});
    });
  },
  detail(id){
    const c=find('customers',id),due=dueOf(c);
    modal(`<h2>${esc(c.name)}</h2><p>${esc(c.phone)}</p><div class="card"><small>${t('balance')}</small><b class="${due?'bad':'good'}">${money(due)}</b></div><div class="row">${due>0?btn('collect',t('collect'),id):''}${btn('customer',t('edit'),id,'btn ghost')}${btn('delCustomer',t('del'),id,'btn ghost bad')}</div><h3>${t('purchases')}</h3>${list(db.sales.filter(s=>s.cust===id).reverse().map(s=>item(`#${nf(s.no)} ${money(s.total)}`,`${s.items.map(i=>`${esc(i.name)} × ${nf(i.qty)}`).join(', ')}<br>${when(s.at)}`,`${t('due')} ${money(s.due)}`)))}<h3>${t('payment')}</h3>${list(db.payments.filter(p=>p.cust===id).reverse().map(p=>item(money(p.amt),when(p.at))))}<div class="row">${btn('close',t('close'),'','btn ghost')}</div>`);
  },
  collect(id){
    const c=find('customers',id);
    form(t('collect'),[['amt',t('amount'),dueOf(c),'num']],v=>{
      const amt=r2(num(v.amt));
      if(!(amt>0))return'eNum';
      if(amt>dueOf(c))return'eAmt';
      db.payments.push({id:uid(),at:Date.now(),cust:id,amt});
    });
  },
  delCustomer(id){
    if(dueOf(find('customers',id))!==0)return toast(t('eBal'));
    $('#dlg').close();if(draft.cust===id)draft.cust='';remove('customers',id);
  },
  txn(type){
    form(t(type),[['note',t('note')],['amt',t('amount'),'','num'],['date',t('date'),today(),'date']],v=>{
      const amt=r2(num(v.amt));
      if(!v.note||!v.date||v.date>today())return'eReq';
      if(!(amt>0))return'eNum';
      db.txns.push({id:uid(),at:v.date===today()?Date.now():new Date(v.date+'T12:00').getTime(),type,note:v.note,amt});
    });
  },
  delTxn(id){remove('txns',id)},
  export(){
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
    a.download=`dokanpro-backup-${today()}.json`;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  },
  wipe(){if(!confirm(t('sure')))return;db=empty();cart=[];draft={cust:'',paid:''};save();render()}
};
async function importFile(file){
  try{
    if(file.size>5e6)throw new Error('too large');
    const next=validate(JSON.parse(await file.text()));
    if(!confirm(t('sure')))return render();
    db=next;cart=[];draft={cust:'',paid:''};
    if(save())toast(t('saved'));
  }catch(e){toast(t('eFile'))}
  render();
}

/* ---------- Events and start ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)actions[b.dataset.a](b.dataset.id)});
document.addEventListener('input',e=>{
  const {id,value}=e.target;
  if(id==='q'){query=value;$('#rows').innerHTML=productRows()}
  if(id==='cust'||id==='paid')draft[id]=value;
});
document.addEventListener('change',e=>{
  if(e.target.id==='rdate'&&e.target.value){rdate=e.target.value;render()}
  if(e.target.id==='file'&&e.target.files[0])importFile(e.target.files[0]);
});
addEventListener('storage',()=>{load();cart=[];render()});
load();render();
/* PWA features need http(s); the app itself also runs from a file */
if(location.protocol.startsWith('http')){
  document.head.insertAdjacentHTML('beforeend','<link rel="manifest" href="manifest.json">');
  if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
