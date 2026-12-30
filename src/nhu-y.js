function whyNy(){
 if(!ultra)return `<h2>Vì sao lựa chọn Như Ý?</h2>
  <p>Với Như Ý, bạn có thể bắt đầu dành dụm cho mục tiêu của mình từ những khoản tiền nhỏ nhất. Bạn tự chọn thời điểm và số tiền mỗi lần gửi, không cần cam kết mức góp hằng tháng.</p>`

 const amount=10*M,months=24,demand=1
 const rates=ultraRates(amount,months)
 // Keep the original 24-month plan's rates even at intermediate checkpoints.
 const points=[{boost:0,cash:0}]
 let balance=0,annualInterest=0,boost=0,cash=0
 for(let i=0;i<months;i++){
  balance+=amount
  annualInterest+=amount*(i<6?rates.early:rates.later)/100
  const yearFraction=(dayNy(i+1)-dayNy(i))/365
  boost+=annualInterest*yearFraction
  cash+=balance*demand/100*yearFraction
  points.push({boost:Math.round(boost),cash:Math.round(cash)})
 }
 const x=i=>8+288*i/months,y=v=>168-148*v/points[months].boost
 const path=key=>points.map((p,i)=>(i?'L':'M')+x(i).toFixed(2)+' '+y(p[key]).toFixed(2)).join(' ')
 const ticks=[6,12,18,24]
 const line=key=>`<path d="${path(key)}" fill="none" stroke="currentColor" stroke-width="2.5"/>${ticks.map(i=>`<circle cx="${x(i)}" cy="${y(points[i][key])}" r="3.5" fill="currentColor"/>`).join('')}`
 return `<h2>Vì sao lựa chọn Như Ý Ultra?</h2>
  <p>Như Ý Ultra giúp bạn giữ cam kết với mục tiêu của mình. Thói quen góp đều mỗi tháng còn mang lại cho bạn nhiều ưu đãi về lãi suất.</p>
  <p>Nếu cùng gửi <strong>${money(amount)}/tháng</strong> trong <strong>24 tháng</strong>, bạn sẽ nhận được bao nhiêu tiền lãi?</p>
  <figure class="nyChart">
   <figcaption aria-live="polite">Lãi ước tính sau <span>24 tháng</span></figcaption>
   <div class="nyLegend">
    <div class="nyBoostLine">Như Ý Ultra<strong>${money(points[months].boost)}</strong></div>
    <div class="nyCashLine">Không kỳ hạn<strong>${money(points[months].cash)}</strong></div>
   </div>
   <svg viewBox="0 0 340 182" aria-hidden="true">
    <defs><linearGradient id="nyGain" x2="0" y2="1"><stop stop-color="#3395ff" stop-opacity=".36"/><stop offset="1" stop-color="#3395ff" stop-opacity=".02"/></linearGradient></defs>
    ${[20,57,94,131,168].map(h=>`<path d="M8 ${h}H332" stroke="#dddfe3"/>`).join('')}
    <path d="${path('boost')}L${x(months)} 168Z" fill="url(#nyGain)"/>
    <g class="nyBoostLine">${line('boost')}</g>
    <g class="nyCashLine">${line('cash')}</g>
    <g class="nyCursor" transform="translate(${x(months)} 0)">
     <path d="M0 6V168" stroke="#878c96" stroke-dasharray="3 3"/>
     <circle cy="20" r="6" fill="#2388f5" stroke="white" stroke-width="2"/>
     <circle cy="${y(points[months].cash)}" r="5" fill="#f28a00" stroke="white" stroke-width="2"/>
    </g>
   </svg>
   <div class="nyMonths" role="group" aria-label="Xem lãi tích lũy theo tháng">
    ${ticks.map(i=>`<button type="button" aria-pressed="${i===months}" onclick="selectInterestNy(this,${i},${points[i].boost},${points[i].cash},${x(i)},${y(points[i].boost)},${y(points[i].cash)})">${i} tháng</button>`).join('')}
   </div>
  </figure>
  <p class="nyAssumptions">Giả định lãi suất không kỳ hạn ${ultraPercent(demand)}/năm và tiết kiệm 12 tháng ${ultraPercent(ultraReference)}/năm. Nếu góp đủ, các khoản gửi trong 6 tháng đầu hưởng ${ultraPercent(rates.early)}/năm, các khoản từ tháng thứ 7 tạm tính ${ultraPercent(rates.later)}/năm.</p>`
}
function selectInterestNy(button,months,boost,cash,x,yBoost,yCash){
 const chart=button.closest('figure')
 for(const option of chart.querySelectorAll('button'))option.setAttribute('aria-pressed',String(option===button))
 chart.querySelector('figcaption span').textContent=months+' tháng'
 chart.querySelector('.nyBoostLine strong').textContent=money(boost)
 chart.querySelector('.nyCashLine strong').textContent=money(cash)
 const cursor=chart.querySelector('.nyCursor')
 cursor.setAttribute('transform','translate('+x+' 0)')
 cursor.children[1].setAttribute('cy',yBoost)
 cursor.children[2].setAttribute('cy',yCash)
}

function productBenefitsNy(){
 const benefit=(icon,caption)=>svg(icon,44)+caption
 const items=[
  [
   benefit('<path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/>','Góp linh hoạt<br>theo khả năng'),
   benefit('<circle cx="13" cy="13" r="9"/><path d="M10 16l6-6M5 1v4M3 3h4"/><circle cx="10" cy="10" r="1.1"/><circle cx="16" cy="16" r="1.1"/>','Lãi suất tới<br>'+ultraPercent(ultraMax.early)+'/năm')
  ],
  [
   benefit('<circle cx="12" cy="14" r="8"/><path d="M12 6Q7 6 7 1q5 0 5 5 0-5 5-5 0 5-5 5M10 12l2-2v8"/>','Bắt đầu từ<br>'+money(100000)),
   benefit('<path d="M3 21v-5h6v-5h6V6h6v15H3Zm6-5v5m6-10v10M3 10l8-8M5 2h6v6"/>','Góp càng nhiều,<br>lãi suất càng cao')
  ],
  [
   benefit('<path d="M10 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v4M7 2v4m9-4v4M3 9h17"/><circle cx="17" cy="17" r="5"/><path d="M17 14v3l2 1"/>','Góp tự động<br>theo lịch'),
   benefit('<path d="M12 2c3 2 6 3 9 3v6q0 7-9 11-9-4-9-11V5q4 0 9-3Z"/><path d="m8 12 3 3 5-6"/>','Phù hợp từ<br>5 Triệu/tháng')
  ]
 ]
 return `<ul class="nyBenefits">${items.map(pair=>`<li>${swapNy(...pair)}</li>`).join('')}</ul>`
}
function product(){
 screen('',`<section class="product nyHero">
 
 <button aria-label="Quay lại danh sách tiết kiệm" class="topback" onclick="navigateBackNy(exploreNy)">${back}</button>
 <div class="nyArtwork">${skyNy}${mascotNy}</div>
 <div class="nyProductName">${swapNy('Tích Luỹ Như Ý','Tích Luỹ Như Ý Ultra')}</div>
 <h1>${swapNy('Sống trọn mơ ước, tiếp bước mục tiêu','Cam kết để hoàn thành mục tiêu')}</h1>
 <p>${swapNy('Ước mơ lớn khởi đầu từ nỗ lực nhỏ. Gửi góp Như Ý sẽ giúp bạn thực hiện hóa mục tiêu từ những khoản tiền tích lũy mỗi ngày.','Nghiêm túc cam kết hoàn thành<br>mục tiêu của chính mình và nhận<br>lãi suất lên tới 8.0%/năm')}</p>
 ${productBenefitsNy()}
 <div class="nyActions"> <button class="modeNy" role="switch" aria-checked="${ultra}" onclick="switchUltra()">${flame}<span><small>Cam kết với mục tiêu để nhận lãi đến 8,0%/năm cùng</small>Như Ý Ultra</span><i></i></button>${btn('Bắt đầu ngay','begin()')}</div></section>
 <section class="whyNy"><div id="whyNy">${whyNy()}</div>
 <button type="button" onclick="previewNy()">Công cụ tính lãi ${svg('<path d="M9 5l7 7-7 7"/>',16)}</button></section>
 <section class="info" hidden><h2>Ưu điểm nổi trội</h2>${features.map(([a,b],i)=>`<div class="feature"><i>${icons[i]}</i><div><h3>${swapNy(a,ultraFeatures[i][0])}</h3><p>${swapNy(b,ultraFeatures[i][1])}</p></div></div>`).join('')}</section>
 <section class="info more"><h2 id="faqHeading">Tìm hiểu thêm</h2>
 <div class="faqSegments" role="radiogroup" aria-labelledby="faqHeading" onchange="document.getElementById('faqItems').innerHTML=faqItems(document.getElementById('faqUltra').checked)">
 <label><input id="faqBase" name="faqMode" type="radio" ${ultra?'':'checked'}>Như Ý</label>
 <label><input id="faqUltra" name="faqMode" type="radio" ${ultra?'checked':''}>Như Ý Ultra</label>
 </div>
 <div id="faqItems" aria-live="polite">${faqItems(ultra)}</div></section>`,'')
 syncStatusNy()
}
const categories=['Một kỳ nghỉ','Một món đồ','Mục tiêu học tập','Quỹ dự phòng','Dịp đặc biệt','Mục tiêu khác']
const ultraGoals=[
 {cat:8,label:'Mua nhà'},
 {cat:2,label:'Giáo dục - Học phí cho con'},
 {cat:6,label:'Mua ô tô, thiết bị giá trị lớn'},
 {cat:7,label:'Sửa nhà'},
 {cat:0,label:'Du lịch gia đình'},
 {cat:5,label:'Mục tiêu khác'}
]
function goalLabelNy(cat){
 return a.ultra?ultraGoals.find(goal=>goal.cat===cat).label:categories[cat]
}
function goalOptionsNy(action){
 const goals=a.ultra?ultraGoals:categories.map((label,cat)=>({label,cat}))
 return goals.map(({cat,label})=>btn(goalIconNy(cat,a.ultra)+'<span>'+label+'</span>',action+'('+cat+')',a.ultra?'category ultraGoal':'category')).join('')
}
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
 ['#f3fefe',`<path d="M19 54V25h26l-7 9 7 9H19" fill="#4ab8b8"/><path d="M47 31h5m-3-4h5" stroke="#4ab8b8" stroke-width="2"/>`],
].map(([bg,art])=>drawGoalIcon(bg,art))

function drawGoalIcon(bg,art){
 return `<svg aria-hidden="true" viewBox="0 0 70 70"><circle cx="35" cy="35" r="35" fill="${bg}"/><g fill="none" stroke="#111" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`
}

const ultraGoalIcons={
 // Home purchase
 8:drawGoalIcon('#f5f1ff',`<path fill="white" d="M16 32v18h31V32L31.5 19Z"/>
 <path fill="#9874df" d="M10 32 31.5 13 53 32l-3 4-18.5-16L13 36Z"/>
 <path fill="#9874df" stroke="none" d="M21 49V35h10v14Z"/>
 <circle cx="28.5" cy="42" r="1" fill="white" stroke="none"/>
 <path fill="#ffcf65" d="M44 46a8 8 0 1 1 4 4l-8 8h-6v-5h4v-4h3Z"/>
 <circle cx="53" cy="40" r="2" fill="white"/>`),
 // Tuition
 2:drawGoalIcon('#eef8ff',`<path fill="white" d="M49 43H23a5 5 0 0 0 0 10h26q-3-5 0-10Z"/>
 <path stroke="#17aafa" stroke-width="2" d="M23 48h19"/>
 <path fill="#17aafa" stroke="none" d="M21 26v10q13 10 26 0V26Z"/>
 <path fill="white" d="m13 25 21-10 21 10-21 10Z"/><path d="m34 25 17 4v10"/>
 <path fill="#17aafa" stroke="none" d="M51 36l-2 7h4Z"/><circle fill="#17aafa" stroke="none" cx="51" cy="37" r="2.2"/>`),
 // Car
 6:drawGoalIcon('#fff2ee',`<path fill="white" d="m17 34 5-12q1-2 4-2h18q3 0 4 2l5 12Z"/>
 <path stroke="#ffaca1" stroke-width="2" d="m27 24-4 6m9-6-4 6"/>
 <path d="M13 29h6m32 0h6M17 45v6h7v-6m22 0v6h7v-6" fill="#222"/>
 <rect x="14" y="32" width="42" height="15" rx="5" fill="#f26856"/>
 <path stroke="white" stroke-width="3" d="m19 37 5 1m22 0 5-1"/><path d="M30 41h10"/>`),
 // Renovation
 7:drawGoalIcon('#fff7e9',`<path fill="white" d="M17 31v20h29V31L32 18Z"/>
 <path fill="#ffb440" d="m12 32 20-18 20 18-3 3-17-15-17 15Z"/>
 <path fill="#ffbc51" stroke="none" d="M23 50V37h9v13Z"/><circle cx="32" cy="30" r="2.5"/>
 <path d="M53 37h4v6l-10 2v6"/><rect x="38" y="34" width="16" height="7" rx="2" fill="#ffb440"/>
 <rect x="45" y="48" width="4" height="9" rx="2" fill="#ffb440"/>`),
 // Family luggage
 0:drawGoalIcon('#edf8f3',`<path d="M23 24v-8h10v8M18 51v3m18-3v3m9-3v3m8-3v3" stroke-width="2"/>
 <rect x="14" y="23" width="28" height="28" rx="5" fill="white"/>
 <path stroke="#37bd7b" stroke-width="2.5" d="M21 29v16m7-16v16m7-16v16"/>
 <path d="M45 34v-5h7v5"/><rect x="39" y="34" width="19" height="18" rx="4" fill="#42c588"/>
 <path stroke="white" stroke-width="2" d="M44 42h9m-7 4h5"/>`),
 5:goalIcons[5]
}
function goalIconNy(cat,isUltra){
 return isUltra?ultraGoalIcons[cat]:goalIcons[cat]
}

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
 return `<div class="scene ${muted?'pale':''}"><svg aria-hidden="true" viewBox="0 0 375 180"><path fill="#e0f7fb" d="M0 0h375v180H0z"/>${japan?fuji:coast}</svg>${g.cat?goalIconNy(g.cat,g.ultra):''}</div>`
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
 const quick=alpha?suggestions[a.cat].map(s=>btn(s,'pickWord(this)','word')).join(''):(amounts|| (n===2?a.ultra?[120,240,360]:[10,50,100]:a.ultra?[5,10,20]:[1,2,5])).map(v=>btn(money(v*M),'putNy('+v+'*M)','shortcut')).join('')
 return `<div class="pad ${alpha?'alpha':''}" data-field="${field}" data-next="${n+1}">
 <div class="accessory">${quick?'<div class="words">'+quick+'</div>':''}${iosKey('Xong','done accept')}</div>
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

function openingMinimum(){return a.ultra?ultraMinMonthly:100000}
function finishNy(){
 const field=$('.pad').dataset.field,v=a[field]
 const minimum=field==='paid'?openingMinimum():100000
 if(field==='name'?!v.trim():v<minimum||field==='paid'&&v>Math.min(a.target,100*M)){
 $('#warn').textContent=field==='name'?'Hãy nhập tên mục tiêu.':field==='target'?'Nhập từ VND 100,000.':'Nhập từ '+money(minimum)+' đến '+money(Math.min(a.target,100*M))+'.';return
 }
 if(a.ultra&&field==='paid')syncUltraPlan()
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
 return btn(`<span><strong>${t}</strong> tháng<small>${tiered?`<b>Các khoản gửi:</b>${depositRatePoints(false,anRates)}`:'Tối đa '+fmt(baseRate(t))+'%/năm · Minh họa'}</small></span><time>Đến<br>${date.getDate()} tháng ${date.getMonth()+1}<br>${date.getFullYear()}</time>`,action,'termNy')
}
function depositRatePoints(full,rates){
 const {early,margin}=rates
 const reference=rates===anRates?'Thả nổi +':'Lãi suất tiết kiệm 12 tháng + '
 const first=full?'Các khoản gửi trong 6 tháng đầu':'Trong 6 tháng đầu'
 const later=full?'Các khoản gửi từ tháng thứ 7':'Từ tháng thứ 7'
 return `<span class="ratePoint">${first}: <b>${ultraPercent(early)}/năm</b></span><span class="ratePoint">${later}: <b>${reference}${fmt(margin)}%/năm</b></span>`
}
function chooseEditCategory(){
 const options=goalOptionsNy('selectEditCategory')
 sheet('Tôi muốn tiết kiệm cho ...','<div class="editCategories">'+options+'</div>')
}
function selectEditCategory(category){
 if(a.ultra&&a.name===goalLabelNy(a.cat))a.name=goalLabelNy(category)
 a.cat=category
 legacy(1)
}
function entryNy(n){
 const field=({1:'name',2:'target',4:'paid'})[n],alpha=n===1
 const heading=reviewEdit?.plan?(n===2?'Tôi cần tiết kiệm':'Để bắt đầu, tôi sẽ gửi'):alpha?'Mục tiêu của tôi là':n===2?'Để thực hiện mục tiêu, tôi sẽ tiết&nbsp;kiệm':'Để khởi động kế hoạch, tôi sẽ gửi&nbsp;trước'
 const previousStep=a.ultra&&n===4?2:n-1
 const categoryEdit=alpha&&reviewEdit?btn(goalLabelNy(a.cat),'chooseEditCategory()','goalCategoryEdit'):''
 oldScreen(`${categoryEdit}<h1>${heading}</h1><div class="blueInput">${alpha?'':'VND '}<input id="nyInput" maxlength="${alpha?36:16}" aria-label="${alpha?'Tên mục tiêu':'Số tiền đồng'}" inputmode="${alpha?'text':'numeric'}" placeholder="${alpha?a.cat?goalLabelNy(a.cat):'Du lịch ...':n===2?'Số tiền cần đạt':'0'}"></div>${n===4&&!a.ultra?'<p>Số tiền tối thiểu là VND '+vndNumber(openingMinimum())+'</p>':''}<div role="alert" id="warn" class="error"></div><div class="entryEnd">${alpha?landscape(a,true):n===4?'<b>Từ tài khoản</b><div class="sourceNy">'+icons[1]+' •• 3016 <span>VND 100,000,000</span></div>':''}</div>`,dial(field,n),reviewEdit?'returnToReview(false)':'legacy('+previousStep+')')
 const e=$('#nyInput')
 e.oninput=()=>{
  a[field]=alpha?e.value:val(e)
  if(!alpha)e.value=a[field]?vndNumber(a[field]):''
  $('#warn').textContent=''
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


const suggestions=[['Nhật Bản','Châu Âu','Hàn Quốc','Mỹ','Phú Quốc','Đà Lạt'],['Laptop','Điện thoại'],['Học phí','Ngoại ngữ'],['Quỹ khẩn cấp'],['Sinh nhật','Đám cưới'],[],['Mua ô tô','Mua thiết bị'],['Sửa nhà','Sửa bếp'],['Mua nhà','Mua căn hộ']]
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
 const note=a.ultra?'Trong tối đa 24 tháng đầu, mức góp mỗi tháng tối thiểu là '+ultraMinText+'. Gợi ý theo ngày được tính bằng mức góp tháng chia cho 30, làm tròn lên.':'Vui lòng lưu ý bạn sẽ không thể gửi tiền trong 30 ngày cuối kỳ.'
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
 a={ultra,maturity:0,cat:0,name:'',target:0,paid:0,term:0,freq:2,repeat:0,start:'',active:false}
 if(ultra){
  a.basis='monthly'
  a.term=seedTerm
  a.monthly=seedMonthly
  a.target=seedMonthly*seedTerm
 }
 legacy(0)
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
 screen(a.ultra&&$('#phone').dataset.old&&!label?'<span class="ultraNav">Như Ý Ultra</span>':label,body,actions,prev)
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
function forecastNy(payments,boost,reference=ultraReference,startMonth=0){
 const last=dayNy(payments.length)
 let principal=0,interest=0
 payments.forEach((deposit,i)=>{
  if(i<startMonth)return
  const from=dayNy(i),days=last-from
  principal+=deposit
  const rates=boost?ultraRates(deposit,payments.length,reference):null
  const rate=boost ? (i<6?rates.early:rates.later) : (payments.length>=6 && days<180 ? nyAdjusted : baseRate(payments.length))
  if(rate!==null)interest+=deposit*rate*days/36500
 })
 return {principal,interest:Math.round(interest)}
}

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

// Ultra combines both inputs and uses the same forecast as the comparison page.
function ultraPlanner(editTerm=false){
 const quickAmounts=ultraTiers.map(([limit])=>limit/M)
 const bonusHint=(threshold,bonus,total=false)=>`Từ ${threshold}, lãi suất tăng thêm ${total?'tổng ':''}${ultraPercent(bonus)}/năm.`
 const monthlyHints=ultraTiers.slice(1).map(([limit,bonus],i)=>({
  limit,text:bonusHint(money(limit)+'/tháng',bonus,i>0)
 }))
 const termPosition=(ultraTermThreshold-ultraMinTerm)/(60-ultraMinTerm)
 const termLabels=`<span>${ultraMinTerm} tháng</span><button type="button" id="upMilestone" style="--position:${termPosition}">${ultraTermThreshold} tháng</button><span>60 tháng</span>`
 oldScreen(`<section class="upPlan">
  <label for="up-monthly">Mỗi tháng, tôi có thể góp</label>
  <div class="upEntry">VND <input id="up-monthly" inputmode="numeric" placeholder="Số tiền mỗi tháng" autocomplete="off" maxlength="16" aria-describedby="upHint"></div>
  <div id="upHint" role="status"></div>
  <label for="up-term">Trong thời gian</label>
  <div class="upEntry"><input id="up-term" inputmode="numeric" placeholder="Số tháng" autocomplete="off" maxlength="2"><span> tháng</span></div>
  <input id="range-term" type="range" aria-label="Trong thời gian" min="${ultraMinTerm}" max="60" step="1">
  <div class="upEnds">${termLabels}</div>
  <div id="upTermHint"></div>
  <div id="upError" role="alert"></div>
  <div class="upCard" aria-live="polite">
   <div class="upRow"><div>Lãi dự kiến (*)<output id="upInterest" aria-describedby="upFormula"></output></div><div>Tổng gốc và lãi<output id="upTotal"></output></div></div>
   <div class="upRates"><h3>Chi tiết lãi suất</h3>
    <div class="upRow">
     <div>Các khoản trong 6 tháng đầu<b id="upRate"></b></div>
     <div>Các khoản từ tháng thứ <span class="upHelp">7<button type="button" aria-label="Cách tính lãi suất từ tháng thứ 7" aria-haspopup="dialog">${help}</button></span>
      <b id="upLater" aria-describedby="upFormula"></b>
     </div>
    </div>
    <div id="upFormula">(*) Lãi suất dự kiến tính theo giả định lãi suất tiết kiệm 12 tháng là ${ultraPercent(ultraReference)}/năm</div>
   </div>
  </div>
 </section>`,dial('monthly',2,quickAmounts),'legacy(0)',' ')
 const pad=$('.pad'),card=$('.upRates'),amount=$('#up-monthly'),termInput=$('#up-term')
 card.querySelector('.upHelp button').onclick=()=>{
  sheet('Lãi suất từ tháng thứ 7',`<p>Lãi suất mỗi khoản góp từ tháng thứ 7 = lãi suất tiết kiệm 12 tháng tại ngày góp + ${ultraPercent(ultraRates(ultraMinMonthly,ultraMinTerm).margin)}/năm + lãi suất thưởng theo số tiền góp của tháng đó và kỳ hạn cho đến ngày tất toán.</p>`+btn('Đã hiểu','hide()'))
 }
 function previewRates(monthly,term){
  return ultraRates(monthly>=ultraMinMonthly?monthly:ultraMinMonthly,term>=ultraMinTerm&&term<=60?term:ultraMinTerm)
 }
 let lastRate=previewRates(a.monthly,a.term).early
 const interest=$('#upInterest'),box=card.parentElement
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
 let rewardTimer,frame,target=null,displayed=0
 function countInterest(total,increased){
  if(total===target)return
  const previous=target
  target=total
  interest.textContent=total?money(total):'VND --'
  if(reduceMotion.matches||!total||total<previous||(!increased&&!frame)){
   if(frame)cancelAnimationFrame(frame)
   frame=null
   interest.removeAttribute('data-count')
   displayed=total
   return
  }
  if(frame)return
  const start=performance.now(),from=displayed
  function tick(now){
   const progress=Math.min(1,(now-start)/1000)
   displayed=Math.round(from+(target-from)*(1-(1-progress)**3))
   if(progress<1&&interest.isConnected){
    interest.dataset.count=money(displayed)
    frame=requestAnimationFrame(tick)
   }else{
    interest.removeAttribute('data-count')
    frame=null
   }
  }
  tick(start)
 }
 function burstConfetti(){
  if(reduceMotion.matches)return
  const colors=['#1bcb8d','#3395ff','#ffb529','#995cff','#ff6489']
  const width=box.clientWidth,height=box.clientHeight
  for(const side of [-1,1]){
   for(let i=0;i<24;i++){
    const piece=document.createElement('i')
    piece.className='upConfetti'
    piece.setAttribute('aria-hidden','true')
    piece.style[side===1?'left':'right']='3px'
    piece.style.backgroundColor=colors[i%colors.length]
    piece.style.setProperty('--dx',side*width*(.08+Math.random()*.74)+'px')
    piece.style.setProperty('--dy',-height*(.48+Math.random()*.56)+'px')
    piece.style.setProperty('--spin',side*(360+Math.random()*540)+'deg')
    piece.style.animationDelay=Math.random()*130+'ms'
    piece.style.animationDuration=1050+Math.random()*450+'ms'
    piece.onanimationend=()=>piece.remove()
    box.append(piece)
   }
  }
 }
 const earlyLabel=card.querySelector('#upRate'),laterLabel=card.querySelector('#upLater')
 let rateTimer
 function hideReward(){
  clearTimeout(rateTimer)
  delete earlyLabel.dataset.count
  delete laterLabel.dataset.count
  clearTimeout(rewardTimer)
  box.querySelectorAll('.upConfetti').forEach(piece=>piece.remove())
  card.style.removeProperty('--rate-gain')
  card.style.removeProperty('--short-gain')
  card.classList.remove('rateUp')
 }
 function highlightIncrease({early:rate,later}){
  const gain=rate-lastRate
  lastRate=rate
  if(!gain)return
  hideReward()
  if(gain<0)return
  card.style.setProperty('--rate-gain',JSON.stringify('+'+ultraPercent(gain)+'/năm'))
  card.style.setProperty('--short-gain',JSON.stringify('+'+ultraPercent(gain)))
  void card.offsetWidth // Restart the animation when crossing consecutive tiers.
  card.classList.add('rateUp')
  if(!reduceMotion.matches){
   // Keep the final values in the DOM while both counters advance in tenths.
   const steps=Math.round(gain*10)
   function countRates(step){
    const remaining=(steps-step)/10
    earlyLabel.dataset.count=ultraPercent(rate-remaining)+'/năm'
    laterLabel.dataset.count=ultraPercent(later-remaining)+'/năm (*)'
    if(step<steps)rateTimer=setTimeout(()=>countRates(step+1),step===0?520:600/steps)
   }
   countRates(0)
   if(target)burstConfetti()
  }
  rewardTimer=setTimeout(hideReward,1800)
 }
 const termRange=$('#range-term')
 termRange.style.setProperty('--tier-dots',`radial-gradient(circle at calc(13px + (100% - 26px)*${termPosition}) 50%, white 1.6px, transparent 2.1px)`)
 for(const el of [termRange,termInput,$('#upMilestone')])el.setAttribute('aria-describedby','upTermHint')
 $('#upMilestone').onclick=()=>{
  termRange.value=ultraTermThreshold
  termRange.dispatchEvent(new Event('input'))
 }
 let active=editTerm?'term':'monthly'
 const shortcuts=[...pad.querySelectorAll('.shortcut')]
 function activate(key){
  active=key
  pad.querySelector('.words').hidden=key!=='monthly'
 }
 activate(active)
 function refresh(submit=false){
  const m=a.monthly,t=a.term,valid=m>=ultraMinMonthly,ready=valid&&t>=ultraMinTerm&&t<=60
  termRange.value=t||termRange.min
  $('#upTermHint').textContent=t&&t<ultraTermThreshold?bonusHint(ultraTermThreshold+' tháng',ultraTermBonus):''
  termRange.style.setProperty('--fill',(termRange.valueAsNumber-termRange.min)/(termRange.max-termRange.min)*100+'%')
  const next=monthlyHints.find(({limit})=>limit>m)
  const rates=previewRates(m,t)
  const amountError=!valid&&(submit||amount.value!=='')
  amount.setAttribute('aria-invalid',String(amountError))
  $('#upHint').textContent=amountError?'Góp tối thiểu '+ultraMinText+'/tháng.':valid&&next?next.text:''
  $('#upError').textContent=!ready&&valid&&(submit||termInput.value)?'Chọn kỳ hạn từ 13 đến 60 tháng.':''
  const result=ready?forecastNy(Array(t).fill(m),true):null
  countInterest(result?.interest??0,ready&&rates.early>lastRate)
  $('#upTotal').textContent=ready?money(result.principal+result.interest):'VND --'
  earlyLabel.textContent=ultraPercent(rates.early)+'/năm'
  laterLabel.textContent=ultraPercent(rates.later)+'/năm (*)'
  highlightIncrease(rates)
  return ready
 }
 function done(){
  if(!refresh(true))return (a.monthly<ultraMinMonthly?amount:termInput).focus()
  if(!reviewEdit)a.paid=0
  chooseTerm(a.term)
 }
 for(const key of ['monthly','term']){
  const input=$('#up-'+key)
  function set(v){
   a[key]=v
   if(!v)hideReward()
   input.value=v?vndNumber(v):key==='monthly'&&input.value==='0'?'0':''
   if(key==='term')input.style.width=v?'calc('+String(v).length+'ch + 2px)':'100%'
   refresh()
  }
  input.parentElement.onclick=()=>input.focus({preventScroll:true})
  input.onfocus=()=>activate(key)
  input.oninput=()=>set(val(input))
  input.onkeydown=e=>{if(e.key==='Enter')done()}
  if(key==='term'){
   termRange.oninput=termRange.onclick=()=>{activate(key);set(termRange.valueAsNumber)}
  }
  set(a[key]||0)
 }
 pad.onmousedown=e=>e.preventDefault()
 pad.onclick=e=>{
  const key=e.target.closest('button')
  if(!key)return
  if(key.matches('.shortcut')){
   amount.value=quickAmounts[shortcuts.indexOf(key)]*M
   amount.dispatchEvent(new Event('input'))
   amount.focus({preventScroll:true})
   return
  }
  const label=key.getAttribute('aria-label')
  if(label==='Xong')return done()
  const input=$('#up-'+active)
  input.focus({preventScroll:true})
  if(label==='Xóa'&&input.selectionStart===input.selectionEnd){
   const pos=input.selectionStart
   input.setRangeText('',Math.max(0,pos-(input.value[pos-1]===','?2:1)),pos,'end')
  }else input.setRangeText(label==='Xóa'?'':label,input.selectionStart,input.selectionEnd,'end')
  input.value=input.value.replace(/\D/g,'').slice(0,active==='term'?2:12)
  input.dispatchEvent(new Event('input'))
 }
 pad.querySelectorAll('button').forEach(b=>b.removeAttribute('onclick'))
 $('#up-'+active).focus({preventScroll:true})
}
