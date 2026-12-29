function product(){
 screen('',`<section class="product">
 
 <button aria-label="Quay lại danh sách tiết kiệm" class="topback" onclick="navigateBackNy(exploreNy)">${back}</button>
 ${skyNy}${mascotNy}<h1>${swapNy('Sống trọn mơ ước, tiếp bước mục tiêu','Cam kết để hoàn thành mục tiêu')}</h1>
 <p>${swapNy('Ước mơ lớn khởi đầu từ nỗ lực nhỏ. Gửi góp Như Ý sẽ giúp bạn thực hiện hóa mục tiêu từ những khoản tiền tích lũy mỗi ngày.','Cam kết góp từ '+ultraMinText+' mỗi tháng để tiến gần hơn đến mục tiêu và hưởng lãi suất lên đến 8,0%/năm.')}</p>
 <div class="nyActions"> <button class="modeNy" role="switch" aria-checked="${ultra}" onclick="switchUltra()">${flame}<span>Như Ý Ultra · Lãi đến 8,0%/năm<small>Cam kết góp từ ${ultraMinText}/tháng trong 24 tháng</small></span><i></i></button>${btn('Bắt đầu ngay','begin()')}</div></section>
 ${compareNy()}
 <section class="info"><h2>Ưu điểm nổi trội</h2>${features.map(([a,b],i)=>`<div class="feature"><i>${icons[i]}</i><div><h3>${swapNy(a,ultraFeatures[i][0])}</h3><p>${swapNy(b,ultraFeatures[i][1])}</p></div></div>`).join('')}</section>
 <section class="info more"><h2 id="faqHeading">Tìm hiểu thêm</h2>
 <div class="faqSegments" role="radiogroup" aria-labelledby="faqHeading" onchange="document.getElementById('faqItems').innerHTML=faqItems(document.getElementById('faqUltra').checked)">
 <label><input id="faqBase" name="faqMode" type="radio" ${ultra?'':'checked'}>Như Ý</label>
 <label><input id="faqUltra" name="faqMode" type="radio" ${ultra?'checked':''}>Như Ý Ultra</label>
 </div>
 <div id="faqItems" aria-live="polite">${faqItems(ultra)}</div></section>`,'')
 syncStatusNy()
}
const categories=['Một kỳ nghỉ','Một món đồ','Mục tiêu học tập','Quỹ dự phòng','Dịp đặc biệt','Mục tiêu khác']
const goalIcons=[
 ['#edf8f3',`<path fill="#36c55d" stroke="none" d="M25 30l5-1 8 2-10 3z"/>
 <path fill="#fff" d="M10 30l4-1 5 7 31-8.4q4-1 6 2.6c5-.8 7 5.8 2 7.7L28 46Q16 49 12 38Z"/>
 <path fill="#36c55d" stroke="none" d="M28 41l10-3-6 15-6 1z"/><path stroke="#36c55d" stroke-width="2" d="M47 32l7-2"/>`],
 ['#fdf6f1',`<path d="M25 24c1-10 14-10 15 0"/><rect x="19" y="22" width="21" height="27" rx="1.5" fill="#d44a48" stroke="none"/>
 <path fill="white" d="M26 23h22l1 25H25Z"/><path d="M30 25c1-11 15-11 16 0"/>
 <rect x="34" y="40" width="18" height="12" rx="1.5" fill="#d44a48" stroke="none"/><path d="M34 44h18" stroke="white" stroke-width="2"/>`],
 ['#eff8fe',`<path fill="#17aafa" stroke="none" d="M21 30v12q14 13 29 0V30Z"/>
 <path fill="#fff" d="M18 30l17.5-10L53 30 35 40Z"/><path d="M35 30l10 5v16"/>
 <path d="M45 51l-2 8q2 2 4 0Z" stroke="none" fill="#17aafa"/><circle cx="45" cy="52" r="2.5" stroke="none" fill="#17aafa"/>`],
 ['#faf8fe',`<g stroke="none" fill="#e3dcfc"><path d="M35 8l4 4-4 4-4-4z"/><circle cx="23" cy="19" r="3"/><circle cx="47" cy="19" r="3"/></g>
 <path stroke="#313035" d="M35 22v30a3.6 3.6 0 0 0 7.2 0"/><path fill="#fff" stroke="#313035" d="M15 40C19 18 51 18 55 40Z"/>
 <path stroke="none" fill="#987ed6" d="M22 39Q24 26 35 24Q30 28 29 39ZM48 39Q46 26 35 24Q40 28 41 39Z"/>
 <path fill="#313035" stroke="none" d="M15 40Q35 36 55 40v1H15Z"/>`],
 ['#fff8ef',`<path fill="white" d="M29 27L19 49q-1 3 2 2l24-9Z"/><path fill="#f8ba62" stroke="none" d="M26 36l10 9-8 3-5-5Z"/>
 <ellipse cx="37" cy="34" rx="11" ry="2.2" transform="rotate(45 37 34)" fill="black"/><g stroke="#f9d599"><path d="M36 31q4-5 0-8M39 34l5-5m-2 6q4-4 6 0"/><circle cx="40" cy="18" r="2.2" fill="#f9d599"/><circle cx="53" cy="31" r="2" fill="#f9d599"/><path d="M31 19h.5m22 21h.5" stroke-width="3"/></g><path fill="#f7b650" stroke="none" d="M49 17h6v6h-6z"/>`],
 ['#f3fefe',`<path d="M19 54V25h26l-7 9 7 9H19" fill="#4ab8b8"/><path d="M47 31h5m-3-4h5" stroke="#4ab8b8" stroke-width="2"/>`]
].map(([bg,art])=>`<svg aria-hidden="true" viewBox="0 0 70 70"><circle cx="35" cy="35" r="35" fill="${bg}"/><g fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`)

function landscape(g=a,muted=false){
 const japan=g.cat===0&&/nhật/i.test(g.name)&&!muted
 const palm=`<path fill="none" stroke="#165f64" stroke-width="4" d="M0 1Q-14 28-17 102"/><path fill="#157578" d="M0 1Q-24-21-34 5Q-21-1-1 5Q-25 6-23 28Q-12 11 0 7Q17 18 13 35Q29 15 7 4Q26 5 35 22Q35-4 5 0Q21-13 34-8Q20-27 3-5Q6-18-7-22Z"/>`
 const coast=`<path fill="#d6f4f8" d="M0 93Q30 61 56 70Q85 21 130 69Q171-11 226 64Q271 55 287 94Q309 45 335 87L375 82V150H0Z"/>
 <path fill="#7fd9df" d="M0 113H375V180H0Z"/><path fill="#fff" d="M0 143Q110 132 254 145T375 142V187H0Z"/>
 <path fill="#f8d7b5" d="M0 134Q117 145 320 148Q229 154 300 180H0Z"/>
 <g transform="translate(39 57)">${palm}</g><g transform="translate(67 88) scale(.74)">${palm}</g><g transform="translate(331 92) rotate(-54)">${palm}</g>
 <ellipse cx="128" cy="164" rx="32" ry="3" fill="#cd9978"/><path stroke="#5f4847" stroke-width="2" d="M134 101l-6 63"/>
 <path fill="#ed5a58" d="M105 120q29-34 57 7Z"/><path fill="white" d="M121 122q12-29 25 3Z"/>
 <path fill="#fff" d="M115 45q7-11 18-6 19-17 38 2l26 4ZM268 60q14-14 21-7 15-14 29 3l12 4Z"/>`
 const pagoda=Array.from({length:4},(_,i)=>`<g transform="translate(0 ${i*35})"><path fill="#9c3439" d="M257 54h68v35h-68z"/><path stroke="#ef9e86" stroke-width="4" d="M262 62h58m-58 9h58m-58 9h58"/><path stroke="#792637" stroke-width="5" d="M272 55v30m39-30v30"/><path fill="#2b5455" d="M228 57q47 1 64-22 19 22 63 22l-10 6H238Z"/><path fill="#7f2424" d="M237 62h109v5H237z"/></g>`).join('')
 const fuji=`<circle cx="180" cy="87" r="45" fill="#ef9991"/><path fill="#496880" d="M0 119Q88 119 173 74L290 119V160H0Z"/><path fill="#fff" d="M120 97l53-25 50 23-34-2-21-6-19 10Z"/><path fill="#f9d7cb" d="M0 111q51 41 127 29 97-13 164 26L375 120V180H0Z"/><g transform="translate(0 -4)"><path stroke="#934649" stroke-width="3" d="M292 0v50"/><path stroke="#934649" stroke-width="9" stroke-dasharray="2 3" d="M292 1v42"/>${pagoda}</g><path stroke="#986866" fill="none" stroke-width="3" d="M84 172l4-41m-3 26 10-21"/><path fill="#ffe9e4" d="M60 138q-7-14 11-13 0-15 12-9 13-12 20 5 24-1 17 16Z"/><path stroke="#39535c" fill="none" d="M58 35l9 4 3-10m-30 20 6 3 2-7"/>`
 return `<div class="scene ${muted?'pale':''}"><svg aria-hidden="true" viewBox="0 0 375 180"><path fill="#e0f7fb" d="M0 0h375v180H0z"/>${japan?fuji:coast}</svg>${g.cat?goalIcons[g.cat]:''}</div>`
}

const kbIcon={
 'Xóa':svg('<path d="M9 5h11q2 0 2 2v10q0 2-2 2H9l-7-7zM11 9l6 6m0-6-6 6"/>',24),
 'Shift':svg('<path d="M2 13 12 3l10 10h-5v8H7v-8Z"/>'),
 'Xong':svg('<path d="m5 12 5 5L20 6"/>',24),
 'Biểu tượng':svg('<circle cx="12" cy="12" r="9"/><path d="M9 10v.6m6-.6v.6M8 14q4 5 8 0"/>'),
 'Ngôn ngữ':svg('<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.8" ry="10"/><path d="M2 12h20M4 6q8 4 16 0M4 18q8-4 16 0"/>',28),
 'Đọc chính tả':svg('<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-3 0h6"/>',28),
 'Dấu cách':''
}
function iosKey(label,extra='',caption=''){
 return `<button type="button" class="key ${extra}" aria-label="${esc(label)}" onclick="keyNy(this.getAttribute('aria-label'))">${kbIcon[label]??esc(label)}${caption?'<small>'+caption+'</small>':''}</button>`
}
function drawKeys(kind='abc',cap=false){
 const abc=kind==='abc',emoji=kind==='emoji'
 const rows=abc?['qwertyuiop','asdfghjkl','zxcvbnm']:emoji?['🌴✈🏖🏠🚗🌻🎓💰','😊😄😁😍🥳🤩😘😎','🎯🎁🎉🔥💛🌊']:kind==='123'?['1234567890','-/:;()₫&@“','.,?!’']:['[]{}#%^*+=','_\\|~<>€£¥•','.,?!’']
 const shift=abc?iosKey('Shift','edge '+(cap?'upper':'')):emoji?'':iosKey(kind==='123'?'#+=':'123','edge')
 return rows.map((r,i)=>'<div class="keys">'+(i===2?shift:'')+Array.from(cap?r.toUpperCase():r).map(k=>iosKey(k)).join('')+(i===2?iosKey('Xóa','edge'):'')+'</div>').join('')+
 '<div class="keys base">'+iosKey(abc?'123':'ABC')+iosKey('Biểu tượng')+iosKey('Dấu cách','space')+iosKey('Xong','done')+'</div>'
}
function digitKeysNy(decimal=false){
 const letters=['','','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ']
 return '<div class="digits">'+[1,2,3,4,5,6,7,8,9].map(k=>iosKey(String(k),'digit',letters[k])).join('')+iosKey(decimal?',':'000','bare')+iosKey('0','digit')+iosKey('Xóa','bare')+'</div>'
}
function dial(field,n,amounts){
 const alpha=field==='name'
 const keys=alpha?drawKeys('abc',!a.name):digitKeysNy()
 const quick=alpha?suggestions[a.cat].map(s=>btn(s,'pickWord(this)','word')).join(''):(amounts|| (field==='monthly'?[5,10,15]:n===2?a.ultra?[120,240,360]:[10,50,100]:a.ultra?[5,10,20]:[1,2,5])).map(v=>btn(money(v*M),'putNy('+v+'*M)','shortcut')).join('')
 return `<div class="pad ${alpha?'alpha':''}" data-field="${field}" data-next="${n+1}">
 <div class="accessory"><div class="words">${quick}</div>${iosKey('Xong','done accept')}</div>
 <div class="glass" onmousedown="event.preventDefault()"><div class="keyset">${keys}</div>${alpha?'<div class="kbFoot" aria-hidden="true">'+kbIcon['Ngôn ngữ']+kbIcon['Đọc chính tả']+'</div>':''}</div></div>`
}
function pickWord(b){putNy((a.cat?'':'Du lịch ')+b.textContent);$('.keyset').innerHTML=drawKeys()}
function putNy(v){
 const e=$('#nyInput');e.value=v;e.dispatchEvent(new Event('input'));e.focus({preventScroll:true})
}
function keyNy(k){
 if($('#calcPad'))return typeMonthlyNy(k)
 const e=$('#nyInput'),alpha=$('.pad').dataset.field==='name'
 if(k==='Xong')return $('.pad').dataset.field==='anAmount'?finishAnAmount():finishNy()
 if(['123','ABC','#+=','Biểu tượng','Shift'].includes(k)){
 $('.keyset').innerHTML=drawKeys(k==='Biểu tượng'?'emoji':k==='Shift'?'abc':k.toLowerCase(),k==='Shift'&&!$('.upper'));return
 }
 if(!alpha){
 const digits=e.value.replace(/\D/g,'')
 putNy(k==='Xóa'?digits.slice(0,-1):(digits+k).slice(0,12));return
 }
 const start=e.selectionStart,end=e.selectionEnd
 const remove=k==='Xóa',point=remove&&start===end?start-(Array.from(e.value.slice(0,start)).pop()||'').length:start
 const add=remove?'':k==='Dấu cách'?' ':k
 if(e.value.length-(end-point)+add.length>36)return
 e.setRangeText(add,point,end,'end');e.dispatchEvent(new Event('input'));e.focus({preventScroll:true})
 if($('.upper')||!e.value)$('.keyset').innerHTML=drawKeys('abc',!e.value)
}

function validateUltraTarget(submit=false){
 const input=$('#nyInput'),warn=$('#warn')
 const invalid=(submit||input.value!=='') && a.target<ultraMinTarget
 const message=invalid?'Với Như Ý Ultra, mục tiêu tối thiểu là '+money(ultraMinTarget)+'.':''
 if(warn.textContent!==message)warn.textContent=message
 input.setAttribute('aria-invalid',String(invalid))
 return !invalid
}
function openingMinimum(){return a.ultra?ultraMinMonthly:100000}
function finishNy(){
 const field=$('.pad').dataset.field,v=a[field]
 if(field==='target'&&a.ultra&&!validateUltraTarget(true))return
 if(field==='monthly'&&v<ultraMinMonthly){
  $('#warn').textContent='Với Như Ý Ultra, bạn cần góp từ '+ultraMinText+'/tháng.'
  return
 }
 const minimum=field==='paid'?openingMinimum():100000
 if(field==='name'?!v.trim():v<minimum||field==='paid'&&v>Math.min(a.target,100*M)){
 $('#warn').textContent=field==='name'?'Hãy nhập tên mục tiêu.':field==='target'?'Nhập từ VND 100,000.':'Nhập từ '+money(minimum)+' đến '+money(Math.min(a.target,100*M))+'.';return
 }
 if(a.ultra&&field==='paid')syncUltraPlan()
 if(a.ultra&&field==='monthly'&&reviewEdit)syncUltraPlan()
 if(a.ultra&&!reviewEdit&&(field==='monthly'||field==='target'))a.paid=0
 if(reviewEdit){
  if(field==='target'&&v<a.paid){
   $('#warn').textContent='Mục tiêu phải từ '+money(a.paid)+' để không thấp hơn khoản gửi đầu tiên.'
   return
  }
  return finishReviewField(true)
 }
 legacy(+ $('.pad').dataset.next)
}
function termCardNy(t,tiered,action){
 const date=end(t)
 return btn(`<span><strong>${t}</strong> tháng<small>${tiered?`<b>Các khoản gửi:</b>${ultraRatePoints()}`:'Tối đa '+fmt(baseRate(t))+'%/năm · Minh họa'}</small></span><time>Đến<br>${date.getDate()} tháng ${date.getMonth()+1}<br>${date.getFullYear()}</time>`,action,'termNy')
}
function ultraRatePoints(full=false){
 const first=full?'Các khoản gửi trong 6 tháng đầu':'Trong 6 tháng đầu'
 const later=full?'Các khoản gửi từ tháng thứ 7':'Từ tháng thứ 7'
 return `<span class="ratePoint">${first}: <b>${ultraPercent(ultraEarly)}/năm</b></span><span class="ratePoint">${later}: <b>Thả nổi +${fmt(ultraMargin)}%/năm</b></span>`
}
function chooseEditCategory(){
 const options=categories.map((label,i)=>btn(goalIcons[i]+label,'selectEditCategory('+i+')','category')).join('')
 sheet('Tôi muốn tiết kiệm cho ...','<div class="editCategories">'+options+'</div>')
}
function selectEditCategory(category){
 a.cat=category
 legacy(1)
}
function entryNy(n){
 const field=n===2&&a.ultra?a.basis:({1:'name',2:'target',4:'paid'})[n],alpha=n===1
 const heading=field==='monthly'?'Mỗi tháng, tôi có thể góp':a.ultra&&n===2?'Tôi muốn tích luỹ được':reviewEdit?.plan?(n===2?'Tôi cần tiết kiệm':'Để bắt đầu, tôi sẽ gửi'):alpha?'Mục tiêu của tôi là':n===2?'Để thực hiện mục tiêu, tôi sẽ tiết&nbsp;kiệm':'Để khởi động kế hoạch, tôi sẽ gửi&nbsp;trước'
 const categoryEdit=alpha&&reviewEdit?btn(categories[a.cat],'chooseEditCategory()','goalCategoryEdit'):''
 oldScreen(`${categoryEdit}<h1>${heading}</h1><div class="blueInput">${alpha?'':'VND '}<input id="nyInput" maxlength="${alpha?36:16}" aria-label="${alpha?'Tên mục tiêu':'Số tiền đồng'}" inputmode="${alpha?'text':'numeric'}" placeholder="${alpha?a.cat?categories[a.cat]:'Du lịch ...':field==='monthly'?'Số tiền mỗi tháng':n===2?'Số tiền cần đạt':'0'}"></div>${n===4&&!a.ultra?'<p>Số tiền tối thiểu là VND '+vndNumber(openingMinimum())+'</p>':''}<div role="alert" id="warn" class="error"></div><div class="entryEnd">${alpha?landscape(a,true):n===4?'<b>Từ tài khoản</b><div class="sourceNy">'+icons[1]+' •• 3016 <span>VND 100,000,000</span></div>':''}</div>`,dial(field,n),a.ultra&&n===2?'go(6)':reviewEdit?'returnToReview(false)':'legacy('+(n-1)+')')
 const e=$('#nyInput')
 const ultraTarget=a.ultra&&field==='target'
 const monthlyHint=a.ultra&&field==='monthly'
 if(monthlyHint){
  $('#warn').insertAdjacentHTML('afterend','<div id="ultraMonthlyHint" role="status"></div>')
  e.setAttribute('aria-describedby','warn ultraMonthlyHint')
 }
 if(ultraTarget)e.setAttribute('aria-describedby','warn')
 e.oninput=()=>{
  a[field]=alpha?e.value:val(e)
  if(!alpha)e.value=a[field]?vndNumber(a[field]):ultraTarget&&/\d/.test(e.value)?'0':''
  if(ultraTarget)validateUltraTarget()
  else $('#warn').textContent=field==='monthly'&&e.value&&a.monthly<ultraMinMonthly?'Với Như Ý Ultra, bạn cần góp từ '+ultraMinText+'/tháng.':''
  if(monthlyHint){
   const hint=$('#ultraMonthlyHint')
   const show=a.monthly>ultraMinMonthly
   hint.classList.toggle('planFeedback',show)
   hint.textContent=show?'Tháng nào thu nhập giảm, bạn chỉ cần góp '+ultraMinText+' để giữ lãi suất Ultra.':''
  }
  document.querySelectorAll('.word').forEach(b=>b.classList.toggle('chosen',a.name===(a.cat?'':'Du lịch ')+b.textContent))
 }
 e.onkeydown=event=>{if(event.key==='Enter'&&!event.isComposing)finishNy()}
 e.value=a[field]||'';e.oninput()
 e.enterKeyHint='done';e.focus({preventScroll:true})
}


const tickNy='<div class="doneNy">'+svg('<path d="M3 13l6 6L21 6"/>',46)+'</div>'
function scheduleIntro(art){return art+tickNy+'<div class="center"><h1>Đạt mục tiêu dễ dàng hơn với lịch gửi tiền tự động</h1><p>Chẳng cần suy nghĩ nhớ quên, bạn vẫn sẽ đạt được mục tiêu khi đã có lịch gửi tiền tự động. Đừng lo, bạn có thể dừng hoặc đổi lịch bất cứ lúc nào.</p></div>'}
function calendarNy(d,isAn=false){
 const y=d.getFullYear(),m=d.getMonth(),next=end(1)
 const min=isAn?new Date(next.getFullYear(),next.getMonth(),1):end(0,1)
 const max=isAn?new Date(next.getFullYear(),next.getMonth()+1,0):end(a.term,-30)
 const selected=isAn?anDraft.pending:a.start
 const shift=i=>'calendarNy(new Date('+y+','+(m+i)+',1),'+isAn+')'
 const start=new Date(y,m,1),last=new Date(y,m+1,0)
 let html='<div class="pair">'+btn('←',shift(-1),'',iso(start)<=iso(min))+'<b>Tháng '+(m+1)+' '+y+'</b>'+btn('→',shift(1),'',iso(last)>=iso(max))+'</div><div class="days">'+['Th 2','Th 3','Th 4','Th 5','Th 6','Th 7','CN'].map(t=>'<small>'+t+'</small>').join('')+'<i></i>'.repeat((start.getDay()+6)%7)
 for(let i=1;i<=last.getDate();i++){
 const date=iso(new Date(y,m,i))
 html+=btn(i,(isAn?'anDraft.pending':'a.start')+"='"+date+"';"+shift(0),date===selected?'chosen':'',date<iso(min)||date>iso(max))
 }
 $('.calendar').innerHTML=html+'</div>'
 $('footer button').disabled=!$('.days .chosen')
}


const suggestions=[['Nhật Bản','Châu Âu','Hàn Quốc','Mỹ','Phú Quốc','Đà Lạt'],['Laptop','Điện thoại'],['Học phí','Ngoại ngữ'],['Quỹ khẩn cấp'],['Sinh nhật','Đám cưới'],[]]
const saved=[]
let a
let reviewEdit=null
function chooseReviewField(){
 reviewEdit={original:a,scroll:main.scrollTop,plan:true}
 a={...a}
 showPlanEdit()
}
function planAmounts(){
 // Ultra shows the minimum during the commitment period, after the opening deposit.
 if(a.ultra){
  const {monthly}=ultraPlanAt(a.term)
  return [Math.ceil(monthly/30),monthly]
 }
 const days=Math.max(1,dayNy(a.term)-dayNy(0)-30)
 const daily=Math.ceil((a.target-a.paid)/days)
 return [daily,daily*30]
}
function changePlanTarget(delta){
 if(a.basis==='monthly'){
  a.monthly=Math.max(ultraMinMonthly,a.monthly+delta)
  syncUltraPlan()
 }else a.target=Math.max(a.ultra?ultraMinTarget:100000,a.paid,a.target+delta)
 updatePlanAmounts()
}
function updatePlanAmounts(){
 const [day,month]=planAmounts()
 $('#planDay').textContent=money(day)
 $('#planMonth').textContent=vndNumber(month)
 const monthly=a.basis==='monthly'
 $('#planTarget').textContent=money(monthly?a.monthly:a.target)
 if(monthly)$('#planSum').textContent=money(a.target)
 $('.planStep').disabled=monthly?a.monthly<=ultraMinMonthly:a.target<=Math.max(a.ultra?ultraMinTarget:100000,a.paid)
 $('.planStep:last-child').disabled=(monthly?a.monthly:a.target)+M>999999999999
}
function explainPlan(){
 const note=a.ultra?'Trong 24 tháng đầu, mức góp mỗi tháng tối thiểu là '+ultraMinText+'. Gợi ý theo ngày được tính bằng mức góp tháng chia cho 30, làm tròn lên.':'Vui lòng lưu ý bạn sẽ không thể gửi tiền trong 30 ngày cuối kỳ.'
 sheet('Số tiền gợi ý được tính như thế nào?',`<div class="planHelp">${svg('<rect x="2" y="2" width="13" height="20" rx="1"/><path d="M5 6h7v3H5zM5 13h.1m3 0h.1m3 0h.1M5 17h.1m3 0h.1m3 0h.1M17 16l5-6m-5 0h.1m5 6h.1"/>',48)}
 <h2>Số tiền gợi ý được tính như thế nào?</h2><p>Đây là số tiền bạn cần tích luỹ để đạt mục tiêu, chưa bao gồm tiền lãi. ${note}</p>
 ${btn('OK, tôi hiểu rồi','hide()')}</div>`)
}
function showPlanEdit(){
 reviewEdit.field=null
 $('#phone').dataset.old=5
 const value=(step,label,body)=>btn(label+body,'openPlanField('+step+')','planValue')
 oldScreen(`<h1>${a.ultra?'Theo kế hoạch, mỗi ngày bạn cần tiết kiệm khoảng':'Để đạt mục tiêu, bạn sẽ cần tiết kiệm tối thiểu'}</h1>
 <div class="planDaily"><strong id="planDay"></strong>/ngày</div>
 <div class="planMonth">Tương đương với VND <span id="planMonth"></span>/tháng</div>
 <div>${btn('Số tiền được tính như thế nào?','explainPlan()','linkNy')}</div>
 ${a.ultra?freezeIntro():''}
 <div class="planFields">
 <div>${value(2,a.basis==='monthly'?'Số tiền góp mỗi tháng':'Số tiền cần đạt','<b id="planTarget"></b>')}
 <button class="planStep" aria-label="Giảm VND 1,000,000" onclick="changePlanTarget(-M)">${svg('<path d="M6 12h12"/>',18)}</button>
 <button class="planStep" aria-label="Tăng VND 1,000,000" onclick="changePlanTarget(M)">${svg('<path d="M6 12h12M12 6v12"/>',18)}</button></div>
 ${a.basis==='monthly'?'<div class="pair">Số tiền cần đạt<b id="planSum"></b></div>':''}
 <div>${value(4,'Khoản tiền gửi đầu tiên','<b>'+money(a.paid)+'</b>')}</div>
 <div>${value(3,'Thời gian','<b>'+a.term+' tháng</b><small>Đến '+endDate(a.term)+'</small>')}</div></div>`,
 btn('Lưu thay đổi','returnToReview(true)'),'returnToReview(false)')
 updatePlanAmounts()
}
function openPlanField(step){
 reviewEdit.field={...a}
 legacy(step)
}
function finishReviewField(save){
 if(!reviewEdit.plan)return returnToReview(save)
 if(!save)a=reviewEdit.field
 navigateBackNy(showPlanEdit)
}
function editReview(step){
 reviewEdit={original:a,scroll:main.scrollTop}
 a={...a}
 legacy(step)
}
function returnToReview(save){
 const {original,scroll}=reviewEdit
 if(!save)a=original
 reviewEdit=null
 navigateBackNy(()=>legacy(5))
 main.scrollTop=scroll
}
function chooseTerm(months){
 a.term=months
 if(a.ultra){
  a.paid=ultraPlanAt(months).paid
  syncUltraPlan()
 }
 if(reviewEdit)return finishReviewField(true)
 legacy(4)
}
function startOptions(handler,note){
 const options=[
  ['target','Số tiền mục tiêu',svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',24)],
  ['monthly','Tiền góp mỗi tháng',icons[1]]
 ]
 return `<section class="startUltra"><h1>Bắt đầu với:</h1>
 ${options.map(([mode,title,icon])=>btn(`<i>${icon}</i><span><b>${title}</b></span>${svg('<path d="m9 6 6 6-6 6"/>',18)}`,`${handler}('${mode}')`,'startOption')).join('')}
 <p>${note}</p></section>`
}
function ultraPlanAt(t,first=a.paid){
 const byMonth=a.basis==='monthly'
 const paid=first||Math.min(100*M,byMonth?a.monthly:Math.ceil(a.target/t))
 const monthly=byMonth?a.monthly:Math.max(ultraMinMonthly,Math.ceil((a.target-paid)/(t-1)))
 return {paid,monthly,total:paid+monthly*(t-1)}
}
function syncUltraPlan(){
 if(a.basis==='monthly')a.target=ultraPlanAt(a.term).total
}
function begin(seedMonthly=0,seedTerm=0){
 reviewEdit=null
 a={ultra,maturity:0,cat:ultra?5:0,name:ultra?'Như Ý Ultra':'',target:0,paid:0,term:0,freq:2,repeat:0,start:'',active:false}
 if(ultra){
  a.basis='monthly'
  a.monthly=seedMonthly
  a.target=seedMonthly*seedTerm
 }
 legacy(ultra?2:0)
}
function oldScreen(body,actions,prev,label=''){
 page=7
 if(reviewEdit){
  screen('',body,actions,reviewEdit.field?'finishReviewField(false)':'returnToReview(false)')
  $('header button').innerHTML=closeIcon
  $('header button').setAttribute('aria-label','Đóng')
  $('header button:last-child').replaceWith(document.createElement('span'))
  if(reviewEdit.field)main.firstElementChild.classList.add('editFieldNy')
  return
 }
 screen(a.ultra&&!label?'<span class="ultraNav">Như Ý Ultra</span>':label,body,actions,prev)
 if(a.ultra&&$('#phone').dataset.old==='2'){
  $('header button:last-child').replaceWith(document.createElement('span'))
  return
 }
 $('header button:last-child').outerHTML=`<button aria-label="Đóng" onclick="navigateBackNy(()=>go(6))">${closeIcon}</button>`
}
const nyTerms=[3,4,5,6,7,8,9,10,11,12,15,18,24,36,48,60]
const nyAdjusted=4.55
const baseRate=t=>t<6?4.55:t<12?6.05:t===12?6.25:5.35
const formatDayNy=day=>new Date(day*86400000).toLocaleDateString('vi-VN',{timeZone:'UTC',day:'2-digit',month:'2-digit',year:'numeric'})
const dayNy=i=>{const d=end(i);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
function forecastNy(payments,boost,laterRate=null){
 const last=dayNy(payments.length)
 let principal=0,interest=0
 payments.forEach((deposit,i)=>{
  const from=dayNy(i),days=last-from
  principal+=deposit
  const rate=boost ? (i<6?ultraEarly:laterRate) : (payments.length>=6 && days<180 ? nyAdjusted : baseRate(payments.length))
  if(rate!==null)interest+=deposit*rate*days/36500
 })
 return {principal,interest:Math.round(interest)}
}
const maxNyRate=Math.max(...nyTerms.map(baseRate))
// Embedded viewers (including Teams srcdoc) must not change the host's history.
const usePageHistory=window===window.top && /^https?:$/.test(location.protocol)
let returnNy
function previewNy(){
 returnNy={scroll:main.scrollTop,faqUltra:$('#faqUltra').checked}
 if(usePageHistory)history.pushState({calculator:true},'','#tinh-lai')
 renderCalculatorNy()
}
function backFromCalculator(){
 if(page!==8)return
 navigateBackNy(()=>go(6))
 if(returnNy && returnNy.faqUltra!==ultra){
  $(returnNy.faqUltra?'#faqUltra':'#faqBase').checked=true
  $('#faqItems').innerHTML=faqItems(returnNy.faqUltra)
 }
 main.scrollTop=returnNy?.scroll||0
 syncStatusNy()
}
if(usePageHistory)addEventListener('popstate',()=>history.state?.calculator?renderCalculatorNy():backFromCalculator())
function openMonthlyNy(el){
 if($('#calcPad'))return
 $('footer').innerHTML=`<div id="calcPad" class="pad" onpointerdown="event.preventDefault()">
 <div class="accessory"><div class="words"></div>${iosKey('Xong','done accept')}</div>
 <div class="glass">${digitKeysNy(el.id==='calcRate')}</div></div>`
 if(el.id==='calcRate')el.scrollIntoView({block:'center'})
 else el.scrollIntoView({block:'nearest'})
}
function typeMonthlyNy(key){
 const el=document.activeElement
 if(key==='Xong')return el.blur()
 if(el.id==='calcRate'){
  let start=el.selectionStart,end=el.selectionEnd
  if(key==='Xóa'&&start===end)start=Math.max(0,start-1)
  el.setRangeText(key==='Xóa'?'':key,start,end,'end')
  updateNy()
  return
 }
 const digits=el.value.replace(/\D/g,'')
 const offset=pos=>el.value.slice(0,pos).replace(/\D/g,'').length
 let from=offset(el.selectionStart),to=offset(el.selectionEnd)
 if(key==='Xóa' && from===to)from=Math.max(0,from-1)
 const add=key==='Xóa'?'':key
 const next=digits.slice(0,from)+add+digits.slice(to)
 if(next.length>12)return
 el.value=next
 el.setSelectionRange(from+add.length,from+add.length)
 editMonthlyNy(el)
}
function editMonthlyNy(el){
 const digits=el.value.slice(0,el.selectionStart).replace(/\D/g,'').length
 el.value=el.value.match(/\d/)?vndNumber(val(el)):''
 let pos=0,count=0
 while(pos<el.value.length && count<digits)if(/\d/.test(el.value[pos++]))count++
 el.setSelectionRange(pos,pos)
 updateNy()
}
