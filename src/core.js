// Keep the 440 × 956 design viewport when fitting a smaller desktop preview.
function fitPhone(){
 const viewport=document.getElementById('device')
 const topSpace=parseFloat(getComputedStyle(document.body).paddingTop)
 viewport.style.zoom=innerWidth<=440?'1':Math.min(1,(innerWidth-24)/468,(innerHeight-topSpace-30)/984)
}
addEventListener('resize',fitPhone)
fitPhone()
const $=s=>document.querySelector(s),main=$('main'),modal=$('#modal'),fmt=n=>n.toLocaleString('vi-VN'),M=1000000
const vndNumber=new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format
const money=n=>'VND '+vndNumber(n)
const ultraMinMonthly=5*M
const ultraMinTarget=24*ultraMinMonthly
const ultraMinText=money(ultraMinMonthly)
const svg=(body,size=22)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>'
const back=svg('<path d="M20 12H4m7-7-7 7 7 7"/>'),help=svg('<circle cx="12" cy="12" r="9"/><path d="M9.4 9a2.7 2.7 0 1 1 4.6 2c-1 .9-2 1.2-2 2.5M12 17v.1"/>'),closeIcon=svg('<path d="M6 6l12 12M6 18 18 6"/>')
const pig=`<svg aria-hidden="true" viewBox="0 0 375 320" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sun" x2="0" y2="1"><stop stop-color="#ffe06b"/><stop offset=".38" stop-color="#ffe58b"/></linearGradient>
<g id="cash"><circle r="23" fill="#eeede8" stroke="#e7e3d9" stroke-width="2"/><path d="M7-7H-3C-12-7-12 0-3 0H2C11 0 11 8 2 8H-8M0-12V-8M0 8V12" stroke="#e1dfda" stroke-width="3.4" fill="none" stroke-linecap="round"/></g></defs>
<path fill="url(#sun)" d="M0 0H116L144 110Q148 117 153 111L145 0H230L220 120Q221 129 229 123L268 0H375L270 173Q270 181 278 177L375 73V162L295 221Q290 230 299 229L375 192V243L188 288 0 243V192L76 229Q85 232 80 221L0 162V73L97 177Q105 181 104 173Z"/>
<path fill="#ffce45" d="M101 266l9-9 9 9-9 9z"/><path fill="#ffdf80" d="M264 206l8-8 8 8-8 8z"/>
<use href="#cash" transform="translate(241 275)"/><use href="#cash" transform="translate(110 232) scale(.6)"/><use href="#cash" transform="translate(242 146) scale(.4)"/>
<g stroke="#080807" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">
<path d="M109 298H270"/><path d="M138 233C122 240 120 220 130 223C140 227 123 236 123 219" fill="none" stroke-width="2.6"/>
<path fill="white" d="M135 249C135 220 165 205 193 208Q198 203 207 202L208 213Q218 219 224 230Q231 233 241 230Q242 241 237 255H228Q222 276 205 287V298H190V291H175V298H160V287Q135 274 135 249Z"/></g>
<circle cx="200" cy="235" r="7.5"/></svg>`
const badge=c=>'<i class="modeicon">'+icons[c?2:1]+'</i>'
let mode='',plan=10*M,term=24,first=10*M,goal=50*M,title='',page=0,months=[],auto=false,day=10,scenario=1
const commit=()=>mode==='c',name=()=>title||(commit()?'Tích lũy cam kết':'Tích lũy linh hoạt'),esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),val=e=>Number(e.value.replace(/[^0-9]/g,'')),pair=(a,b)=>`<div class="pair"><span>${a}</span><b>${b}</b></div>`
function btn(label,fn,cls='primary',disabled=false){return `<button class="${cls}" onclick="${esc(fn)}" ${disabled?'disabled':''}>${label}</button>`}
function amount(n,fn){return `<span class="vndField">VND <input aria-label="Số tiền đồng" class="money" inputmode="numeric" onfocus="this.select()" maxlength="16" value="${vndNumber(n)}" oninput="this.value=vndNumber(val(this));${fn}"></span>`}
function chips(items,active,fn){return '<div class="split">'+items.map(([s,v])=>btn(s,fn+'('+v+')','chip '+(v===active?'on':''))).join('')+'</div>'}
// Keep outgoing markup isolated from live IDs, form controls and SVG definitions.
let currentRouteNy, currentStepNy, slideLayerNy, navAnimationsNy=[]
function transitionNy(){
 const phone=$('#phone')
 const step=page===7?phone.dataset.old:undefined
 const edit=reviewEdit?.field?'field':reviewEdit?.plan?'plan':reviewEdit?'name':''
 const route=page===7?'goal/'+(step||0)+'/'+edit:String(page)
 const previous=currentRouteNy, oldStep=currentStepNy
 currentRouteNy=route
 currentStepNy=step
 if(!previous||route===previous)return
 navAnimationsNy.forEach(animation=>animation.cancel())
 navAnimationsNy=[]
 slideLayerNy?.remove()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!phone.animate)return
 const reverse=returningNy
 const layer=document.createElement('div')
 layer.inert=true
 layer.setAttribute('aria-hidden','true')
 layer.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:1'
 const root=layer.attachShadow({mode:'closed'})
 const copy=phone.cloneNode(true)
 if(oldStep===undefined)delete copy.dataset.old
 else copy.dataset.old=oldStep
 const styles=document.createElement('style')
 root.append(document.querySelector('link[rel=stylesheet]').cloneNode())
 styles.textContent=
  '#phone{width:100%;height:100%;border-radius:0;box-shadow:none} .status{visibility:hidden} *{animation:none!important;transition:none!important}'
 root.append(styles,copy)
 phone.append(layer)
 slideLayerNy=layer
 copy.querySelector('main').scrollTop=main.scrollTop
 const timing={duration:320,easing:'cubic-bezier(.25,.8,.3,1)'}
 const motion=layer.animate(reverse?
  [{transform:'translateX(0)'},{transform:'translateX(100%)'}]:
  [{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 100% 0 0)'}],timing)
 navAnimationsNy.push(motion)
 if(!reverse)for(const el of [$('header'),main,$('footer')]){
  navAnimationsNy.push(el.animate([{translate:'100% 0'},{translate:'0 0'}],timing))
 }
 motion.onfinish=()=>{
  layer.remove()
  if(slideLayerNy===layer){slideLayerNy=null;navAnimationsNy=[]}
 }
}
let returningNy=false
function navigateBackNy(action){
 returningNy=true
 try{action()}finally{returningNy=false}
}
function screen(label,content,buttons,prev='go(6)',yellow=false){
 for(const button of document.querySelectorAll('.previewTabs button')){
  button.setAttribute('aria-current',Number(button.dataset.page)===page?'page':'false')
 }
 hide();transitionNy();$('#phone').classList.toggle('hot',page===6&&ultra);if(page!==7)delete $('#phone').dataset.old;$('#phone').classList.toggle('intro',page===6||page===9);$('header').style.background=yellow?'var(--y)':'white'
 $('header').innerHTML=`<button aria-label="${'Quay lại'}" onclick="navigateBackNy(()=>{${prev}})">${back}</button>${label}<button aria-label="Hướng dẫn" onclick="menu()">${help}</button>`
 main.innerHTML='<div class="grow">'+content+'</div>';main.scrollTop=0;$('footer').innerHTML=buttons
}
function hide(){modal.innerHTML='';for(const el of [main,$('header'),$('footer')])el.inert=false}
function sheet(label,content){for(const el of [main,$('header'),$('footer')])el.inert=true;modal.innerHTML=`<div class="shade" onclick="if(event.target===this)hide()"><div class="sheet" role="dialog" aria-modal="true" aria-label="${label}"><div class="pair"><h2>${label}</h2><button class="round" aria-label="Đóng" onclick="hide()">${closeIcon}</button></div>${content}</div></div>`;$('.round').focus({preventScroll:true})}
document.onkeydown=e=>{if(e.key==='Escape')hide()}
function menu(){
 sheet('Bản thử Như Ý',btn('Bắt đầu lại','location.reload()'))
 modal.querySelector('.sheet > .pair').remove()
 modal.querySelector('.primary').focus({preventScroll:true})
}
let ultra=false
const flameShape='M60 3C50 27 70 37 79 22C104 49 68 55 69 70C70 81 84 83 94 72C97 100 76 121 49 121C7 121-11 75 23 43C29 61 50 56 42 38C34 21 43 10 60 3Z'
const fireIcon=id=>`<defs>
<linearGradient id="${id}Edge" x2=".15" y2="1"><stop stop-color="#ffaff8"/><stop offset=".42" stop-color="#ffa8fb"/><stop offset=".72" stop-color="#c597ff"/><stop offset="1" stop-color="#f6ffff"/></linearGradient>
<linearGradient id="${id}Blue" x2=".18" y2="1"><stop stop-color="#854fff"/><stop offset=".45" stop-color="#5560f6"/><stop offset=".73" stop-color="#9362ff"/><stop offset="1" stop-color="#72ecff"/></linearGradient>
</defs><path d="${flameShape}" fill="url(#${id}Edge)" stroke="#53259a" stroke-width="4" stroke-linejoin="round"/>
<path fill="url(#${id}Blue)" stroke="#e5b6ff" stroke-width="2" d="M51 15C48 39 69 43 78 32C90 49 57 59 64 75Q70 89 87 83C80 124 15 125 12 81Q12 67 23 54C34 70 56 59 48 37Q42 25 51 15Z"/>
<path fill="#a2bfff" d="M23 74L38 82L42 64L51 76L64 57L60 87L75 85Q65 108 42 103Q24 99 23 74Z"/>
<path fill="#84ffff" stroke="#d2ffff" stroke-width="2" d="M29 81L41 88L44 74L51 83L59 69L56 91L68 90C56 106 35 101 29 81Z"/>`
const flame='<svg aria-hidden="true" viewBox="-2 0 102 126">'+fireIcon('tinyNy')+'</svg>'
const ultraPill='<span class="pillNy">'+flame+'Như Ý Ultra</span>'
const skyNy=`<svg class="skyNy" viewBox="0 0 375 540" preserveAspectRatio="none" aria-hidden="true"><defs>
<radialGradient id="skyNy" cy=".68" r=".69"><stop stop-color="#ffe6ff"/><stop offset=".33" stop-color="#eb99ff"/><stop offset=".64" stop-color="#9659ed"/><stop offset="1" stop-color="#48328f"/></radialGradient>
<linearGradient id="cloudNy" x2="0" y2="1"><stop stop-color="#aa73f5"/><stop offset=".31" stop-color="#7250c6"/><stop offset="1" stop-color="#50319e"/></linearGradient>
<linearGradient id="pigNy" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#fff4ff"/><stop offset="1" stop-color="#e2bbff"/></linearGradient>
<path id="puffNy" d="M-10 232Q41 226 54 264Q88 242 117 280Q160 249 185 289Q223 265 253 287Q267 243 304 257Q322 219 388 218V550H-10Z"/>
</defs>
<rect width="375" height="540" fill="#48328f"/><rect width="375" height="320" fill="url(#skyNy)"/>
<g transform="translate(186 218)" fill="#ffd8ff" opacity=".155">${Array.from({length:13},(_,i)=>'<path transform="rotate('+i*27.69+')" d="M0 0L-38 -300H38Z"/>').join('')}</g>
<g opacity=".45" fill="#402694"><path d="M0 0H140L65 123L0 158ZM375 44L318 117L348 168L375 152ZM0 166L27 151L48 205L0 243ZM375 168L331 193L354 237H375Z"/></g>
<use href="#puffNy" fill="#e7a9ff" y="-6"/><use href="#puffNy" fill="url(#cloudNy)"/>
<path d="M0 271Q28 242 49 281Q80 258 96 305Q53 284 0 313ZM375 281Q334 235 309 283Q280 275 267 307Q312 284 375 307Z" fill="#7855ce" opacity=".65"/>
<g fill="#fff" opacity=".46"><path d="M30 409l3 7 7 3-7 3-3 7-3-7-7-3 7-3ZM318 443l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/></g></svg>`
const blaze=`<g class="starsNy">${[[40,140,5],[120,113,9],[156,152,4],[243,132,10],[343,195,5],[222,263,5],[89,240,6],[278,243,7],[184,128,4],[103,259,4],[330,145,4]].map(([x,y,r],i)=>`<g transform="translate(${x} ${y}) scale(${r/10})"><path class="sparkNy" style="animation-delay:-${i*.37}s" fill="white" d="M-9-9L0-5 9-9 5 0 9 9 0 5-9 9-5 0Z"/></g>`).join('')}</g>
<ellipse class="shadowNy" cx="185" cy="290" rx="79" ry="8" fill="#512d9e80"/>`
const mascotNy=pig.replace('<svg ','<svg class="mascotNy" ')
 .replace('<path fill="url(#sun)"','<g class="sunNy"><path fill="url(#sun)"')
 .replace('<g stroke="#080807"', '</g>'+blaze+'<g class="pigBodyNy"><g stroke="#080807"')
 .replace('<path d="M109 298','<path class="floorNy" d="M109 298')
 .replace('<path fill="white" d="M135', '<path fill="url(#pigNy)" d="M135')
 .replace('<circle cx="200"', '<circle class="eyeNy" cx="200"')
 .replace('</svg>','<g class="shadesNy"><path d="M159 226L226 226L230 239Q227 250 217 244L211 233L205 245Q189 255 181 231H159Z"/><path stroke="white" stroke-width="2" d="M196 230l-6 8m10-7-4 6m27-7-5 7"/></g></g></svg>')
const swapNy=(normal,boost)=>`<span class="swapNy"><span>${normal}</span><span>${boost}</span></span>`
function syncStatusNy(){
 const hero=main.querySelector('.product')
 if(!hero)return
 const past=hero.getBoundingClientRect().bottom<$('.status').getBoundingClientRect().bottom
 $('#phone').classList.toggle('scrolled',main.scrollTop>4)
 $('#phone').classList.toggle('pastHero',past)
}
main.addEventListener('scroll',syncStatusNy,{passive:true})
addEventListener('resize',syncStatusNy)
function switchUltra(next=!ultra){
 if(next===ultra)return
 ultra=next

 $('#phone').classList.toggle('hot',ultra)
 $('.product .modeNy').setAttribute('aria-checked',String(ultra))
 $(ultra?'#faqUltra':'#faqBase').checked=true
 $('#faqItems').innerHTML=faqItems(ultra)
}
function compareNy(){
 const comparisonTerm=24
 return `<section class="modeTable"><h2 id="modeTitle">So sánh hai chế độ tích lũy</h2>
 <button class="calcEntry" type="button" onclick="previewNy()">
 ${svg('<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h.1M16 17h.1"/>')}
 Công cụ tính lãi
 ${svg('<path d="M9 5l7 7-7 7"/>',18)}</button>
 <div class="compareGrid" role="group" aria-labelledby="modeTitle">
 ${[false,true].map(boost=>`<div class="modeComparison">
 <span class="choiceTitle">${boost?'Như Ý Ultra'+flame.replaceAll('tinyNy','compareNyFire'):'Như Ý'}</span>
 <span class="choiceRate">Đến ${boost?'8,0':fmt(baseRate(comparisonTerm))}%/năm</span>
 <small>${boost?'Khi góp đủ':'Tuỳ thuộc kỳ hạn'}</small>
 <span class="choiceBenefit"><em>${boost?'Góp có cam kết':'Góp linh hoạt'}</em></span>
 <span class="choicePay">${boost?'Góp từ '+ultraMinText+' mỗi tháng trong 24 tháng.':'Góp thêm tùy khả năng, bất cứ khi nào bạn muốn.'}</span>
 <span class="choiceTerm">Kỳ hạn từ ${boost?24:3} tháng</span>
 </div>`).join('')}
 </div>
 </section>`
}
const ultraFeatures=[['Lãi suất đến 8,0%/năm','Góp đủ mỗi tháng để giữ lãi suất của từng khoản đến khi đáo hạn.'],['Góp nhiều lần trong tháng','Gửi từ '+ultraMinText+' khi mở. Từ tháng thứ 2, bạn có thể chia nhỏ khoản góp.'],['3 lượt giữ chuỗi','Mỗi tháng góp thiếu dùng 1 lượt. Bù đủ tháng đó trong 3 tháng tiếp theo để nhận lại 1 lượt.']]

function go(n){page=n;product()}
const icons=[
'<path d="M1.5 12Q12 -2 22.5 12Q12 26 1.5 12Z"/><circle cx="12" cy="12" r="3.5"/>',
'<rect x="4" y="4" width="16" height="17" rx="1"/><path d="M4 9h16M8 2v4M16 2v4"/>',
'<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6"/><circle cx="9" cy="9" r="1.3"/><circle cx="15" cy="15" r="1.3"/>',
'<circle cx="12" cy="12" r="9.5"/><path d="M8 8l8 8M16 10v6h-6"/>',
'<path d="M4 8h5m4 0h7M4 16h10m4 0h2"/><circle cx="11" cy="8" r="2"/><circle cx="16" cy="16" r="2"/>',
'<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M5 19L19 5"/>'
].map(i=>svg(i,24).replace('1.8" stroke-linecap','1.4" stroke-linecap'))
const features=[
['Tự chọn số tiền góp','Góp nhiều hay ít tùy khả năng. Tháng nào cần ưu tiên chi tiêu, bạn có thể tạm dừng.'],
['Chủ động đặt lịch','Gửi thêm bất cứ khi nào bạn muốn hoặc đặt lịch tự động theo ngày, tuần hay tháng.'],
['Góp sớm, hưởng lãi lâu hơn','Tiền lãi phụ thuộc vào số tiền và thời gian thực gửi của từng khoản góp.']]
const faqs=[
['Cách gửi góp vào tài khoản',[
 'Với Tích Lũy Như Ý, bạn sẽ không cần tiết kiệm toàn bộ ngay từ đầu. Thay vào đó, bạn có thể gửi góp nhiều lần với số tiền tuỳ ý trong suốt thời gian thực hiện mục tiêu (trừ 30 ngày cuối).',
 'Để đảm bảo hoàn thành mục tiêu, bạn cũng có thể đặt lịch gửi tiền tự động theo ngày, tuần hoặc tháng. Hệ thống sẽ tự động gợi ý số tiền bạn cần để đạt mục tiêu đúng hạn.',
 'Bạn không cần bận tâm ghi nhớ thời gian, bởi chúng tôi sẽ tự động cập nhật tiến độ và thông báo cho bạn khi đến lịch.',
 'Lãi suất gửi góp sẽ được tính linh động theo từng thời điểm. Vui lòng tham khảo “Cách tính lãi suất tiền gửi” để biết thêm chi tiết.'
]],
['Cách thay đổi số tiền mục tiêu',[
 'Trong suốt quá trình tích luỹ, bạn vẫn có thể dễ dàng tăng giảm số tiền mục tiêu bất cứ lúc nào.',
 'Khi có nhu cầu, bạn chỉ cần truy cập chức năng “Quản lý” của mục tiêu và chọn “Thay đổi số tiền mục tiêu” để tăng giảm số tiền tuỳ ý.'
]],
['Cách tính lãi suất tiền gửi',()=>baseRules()]]
const ultraEarly=8,ultraMargin=1.8
const ultraRateAtOpening=reference=>Number.isFinite(reference)?reference+ultraMargin:null
const ultraFormula=`lãi suất tiết kiệm kỳ hạn 12 tháng tại ngày gửi cộng ${fmt(ultraMargin)} điểm phần trăm`
const ultraPercent=rate=>rate.toLocaleString("vi-VN",{minimumFractionDigits:1})+"%"
const ultraBasis='Mỗi lần góp, bạn mở một sổ mới. Mỗi sổ giữ mức lãi suất tại ngày gửi đến ngày đáo hạn chung của mục tiêu nếu bạn duy trì cam kết.'
const earlyLabel='Khoản gửi trong 6 tháng đầu',laterLabel='Khoản gửi từ tháng thứ 7'
const earlyTerms=`hưởng ${ultraPercent(ultraEarly)}/năm đến khi đáo hạn, kể cả phần góp vượt ${ultraMinText}.`
const laterTerms=`hưởng ${ultraFormula}. Từng khoản giữ mức này đến khi đáo hạn.`
const ultraInterestInfo=`<p>${ultraBasis}</p><p><strong>${earlyLabel}</strong> ${earlyTerms}</p><p><strong>${laterLabel}</strong> ${laterTerms}</p>`
const ultraFaqs=[
 [faqs[0][0],'Mở mục tiêu Như Ý Ultra và chọn “Gửi thêm ngay” để góp từng lần. Bạn cũng có thể vào “Quản lý” để đặt lịch gửi tự động theo ngày, tuần hoặc tháng.'],
 [faqs[1][0],'Mở mục tiêu Như Ý Ultra, vào “Quản lý” và chọn “Thay đổi số tiền mục tiêu”. Nhập số tiền mới và xác nhận. Cam kết góp tối thiểu '+ultraMinText+' mỗi tháng trong 24 tháng đầu vẫn giữ nguyên.'],
 [faqs[2][0],()=>ultraRateGuide()],
 ['Cần góp bao nhiêu mỗi tháng?','Lần gửi đầu tiên tối thiểu '+ultraMinText+'. Từ tháng thứ 2 đến tháng thứ 24, bạn có thể chia nhỏ khoản góp, miễn là đủ '+ultraMinText+' mỗi tháng. Phần vượt mức vẫn sinh lãi và không thay cho khoản góp tháng sau.'],
 ['3 lượt giữ chuỗi hoạt động thế nào?',()=>rules()],
 ['Góp thiếu thì bù thế nào?','Mở mục tiêu Ultra, chọn “Gửi thêm ngay” và góp bù trong 3 tháng tiếp theo. Tiền gửi thêm sẽ bù khoản thiếu cũ nhất trước, phần còn lại được tính cho tháng hiện tại.</p><div class="ultraNote"><b>Ví dụ</b>Tháng 3 bạn góp VND 2,000,000. Nếu tháng 4 chưa góp, bạn có thể gửi VND 8,000,000 để bù VND 3,000,000 tháng 3 và góp đủ '+ultraMinText+' tháng 4. Hạn bù cho tháng 3 là hết tháng 6.</div><p>Trong thời gian còn thiếu, toàn bộ lãi Ultra tạm khóa. Bù đủ đúng hạn sẽ khôi phục cả lãi của tháng thiếu trên số dư thực tế.'],
 ['Quá hạn góp bù thì sao?','Nếu hết 3 tháng tiếp theo mà bạn chưa bù đủ, toàn bộ khoản tiền gửi sẽ được tính lại theo lãi suất không kỳ hạn từ ngày mở. Bạn không thể khôi phục lãi suất Ultra cho mục tiêu này.']]
const faqIcons=[...icons.slice(3),icons[1],icons[0],svg('<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2"/>',24),svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',24)]
function faq(i,boost=false){
 const [question,answer]=(boost?ultraFaqs:faqs)[i]
 if(typeof answer==='function')return answer()
 if(Array.isArray(answer))return sheet(question,`<div class="rateGuide">${answer.map(text=>`<p>${text}</p>`).join('')}</div>`)
 sheet(question,'<p>'+answer+'</p>'+btn('Đã hiểu','hide()'))
}
function faqItems(boost){
 return (boost?ultraFaqs:faqs).map(([question],i)=>btn(faqIcons[i]+'<span>'+question+'</span>','faq('+i+','+boost+')','faq')).join('')
}
