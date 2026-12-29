const anArt=`<svg viewBox="0 0 400 332" aria-hidden="true">
<defs>
 <linearGradient id="anSun" x2=".3" y2="1"><stop stop-color="#fff29b"/><stop offset="1" stop-color="#ffbe20"/></linearGradient>
 <linearGradient id="anPink" x2="0" y2="1"><stop offset=".54" stop-color="white"/><stop offset="1" stop-color="#e5f7dd"/></linearGradient>
 <pattern id="anDrops" width="76" height="56" patternUnits="userSpaceOnUse"><path d="M16 12l-2 9m45 15-3 14" stroke="#fff" stroke-width="3" stroke-linecap="round"/></pattern>
 <clipPath id="anOutside"><path d="M0 88H400V281H329L311 175Q268 50 143 106L90 173 69 281H0Z"/></clipPath>
 <g id="anCoin"><circle r="17" fill="#f4a31d"/><circle cy="-2" r="16" fill="#ffda5c" stroke="#ffef9b" stroke-width="2"/><path d="M5-8h-8c-6 0-6 6 0 6h6c6 0 6 6 0 6h-8M0-11v3M0 4v3" fill="none" stroke="#cf8717" stroke-width="2.5" stroke-linecap="round"/></g>
</defs>
<path fill="#fff" opacity=".38" d="M0 163v-58q30-6 43 26 30-9 36 19 22-3 26 13ZM400 95q-25 1-36 27-27-13-45 20h81Z"/>
<g clip-path="url(#anOutside)"><rect class="anRain" x="0" y="30" width="430" height="260" fill="url(#anDrops)" opacity=".73"/></g>
<ellipse cx="200" cy="303" rx="133" ry="9" fill="#66c6bb" opacity=".46"/>
<use href="#anCoin" transform="translate(111 271) rotate(-20) scale(.83)"/><use href="#anCoin" transform="translate(287 247) rotate(21)"/><use href="#anCoin" transform="translate(306 283) rotate(19) scale(.6)"/>
<g stroke="#142729" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
<path fill="#91c4b3" d="M197 100q3-7 6 0v116h-6z"/>
<path fill="url(#anSun)" d="M82 184C111 74 289 74 318 184Q287 166 257 184Q200 161 143 184Q113 166 82 184Z"/>
<path fill="#ffac14" stroke="none" d="M214 105Q289 114 315 180L292 173Q274 127 214 105"/>
<path fill="none" d="M143 184Q157 122 200 104Q243 122 257 184"/>
<path fill="#fff" d="M133 247q-18 0-14-9c5-9 17 12-7 5" />
<path fill="url(#anPink)" d="M135 246c0-35 32-59 70-54q6-6 18-7l2 15q13 7 21 21 6 4 18 1 1 15-5 27h-11q-5 20-28 33v18h-17v-12h-25v12h-17v-19q-26-12-26-35Z"/>
<path d="M171 211q12-7 26-4" fill="none"/><circle cx="228" cy="226" r="6" fill="#142729"/>
</g>
<ellipse cx="217" cy="239" rx="8" ry="4" fill="#ffc2aa"/>
<path fill="white" d="M107 202l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM278 195l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>
</svg>`
// Remix Icon — System/question-line.svg (https://github.com/Remix-Design/RemixIcon)
const anQuestionIcon=`<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM11 15H13V17H11V15ZM13 13.3551V14H11V12.5C11 11.9477 11.4477 11.5 12 11.5C12.8284 11.5 13.5 10.8284 13.5 10C13.5 9.17157 12.8284 8.5 12 8.5C11.2723 8.5 10.6656 9.01823 10.5288 9.70577L8.56731 9.31346C8.88637 7.70919 10.302 6.5 12 6.5C13.933 6.5 15.5 8.067 15.5 10C15.5 11.5855 14.4457 12.9248 13 13.3551Z"/></svg>`
const anQuestions=[
 ['Khi mất việc, tôi cần làm gì?',`<p>Nếu bạn mất việc do doanh nghiệp cắt giảm nhân sự, hãy gửi hồ sơ để ngân hàng xác minh. Quá trình này có thể mất tới 2 tháng. Trong thời gian xem xét, bảo hiểm chưa góp thay bạn.</p><p>Sau khi hồ sơ được duyệt, ngân hàng sẽ góp thay bạn theo quyền lợi bảo hiểm. Mỗi tháng muốn được hỗ trợ, bạn cần gửi giấy tờ của cơ quan bảo hiểm xã hội về việc hưởng trợ cấp thất nghiệp trong tháng đó.</p>`],
 ['Bảo hiểm góp thay bao nhiêu?',`<p>Mỗi tháng được duyệt, bảo hiểm góp thay đúng số tiền bạn đã đăng ký khi mở, tối đa 3 tháng.</p><p>Ví dụ, đăng ký ${money(anMinMonthly)}/tháng thì mỗi tháng được hỗ trợ ${money(anMinMonthly)}, tối đa ${money(3*anMinMonthly)} cho 3 tháng.</p>`],
 ['Phí bảo hiểm được trừ khi nào?',`<p>Phí bảo hiểm ước tính bằng 1,29% tổng tiền đăng ký góp trong 12 tháng, làm tròn đến VND 10,000. Phí được trừ ngay trong khoản góp đầu tiên của mỗi năm tích luỹ.</p><p>Ví dụ, nếu góp ${money(anMinMonthly)}/tháng trong 24 tháng, tháng 1 và tháng 13 mỗi tháng có ${money(anFee(anMinMonthly))} phí bảo hiểm. Tiền gốc thực gửi mỗi tháng đó là ${money(anMinMonthly-anFee(anMinMonthly))}. Các tháng khác, toàn bộ ${money(anMinMonthly)} được gửi vào gốc.</p>`],
 ['Lãi suất từng khoản gửi được tính thế nào?',`<p>Mỗi khoản được chốt lãi suất vào ngày gửi và giữ đến đáo hạn. Lãi chỉ tính trên tiền gốc sau khi trừ phí.</p><p>Các khoản gửi trong 6 tháng đầu được cam kết ${ultraPercent(ultraEarly)}/năm.</p><p>Với khoản gửi mới từ tháng thứ 7, lãi suất bằng lãi suất tiết kiệm 12 tháng tại ngày gửi cộng ${fmt(ultraMargin)}%/năm.</p><p>Bạn không cần giữ chuỗi. Nếu bỏ lỡ một tháng, các khoản đã gửi vẫn giữ nguyên lãi suất.</p>`]
]
function anInfo(i){sheet(anQuestions[i][0],anQuestions[i][1])}
function anQuote(d,t){
 const years=t/12
 let m=d.by==='monthly'?d.amount:Math.max(anMinMonthly,Math.ceil(d.amount/t))
 if(d.by==='target'){
  // Include annual premiums in the instalment needed to reach the net goal.
  while(m*t-anFee(m)*years<d.amount)m=Math.ceil((d.amount+anFee(m)*years)/t)
 }
 const fee=anFee(m),fees=fee*years
 return {m,fee,fees,net:m*t-fees,feeMonths:Array.from({length:years},(_,i)=>1+i*12)}
}
let anDraft
function showAnExample(){
 const phases=[
  [1,2,'','Bạn tự góp.'],
  [3,3,'anLoss','Bạn mất việc và nộp hồ sơ.'],
  [4,5,'anReview','Hồ sơ đang được xem xét.'],
  [6,8,'anPaid','Nếu hồ sơ được duyệt, bảo hiểm góp thay bạn tối đa 3 tháng.'],
  [9,12,'','Bạn tiếp tục tự góp.']
 ]
 sheet('Ví dụ mất việc vào tháng thứ 3',`<div class="anCover"><figure>
    <figcaption>12 tháng đầu của kế hoạch</figcaption>
    <div class="anTimeline" aria-hidden="true">${phases.map(([from,to,style])=>Array.from({length:to-from+1},(_,i)=>`<span class="${style}">${from+i}</span>`).join('')).join('')}</div>
    <div class="anYearKey">${phases.map(([from,to,style,description])=>`<b class="${style}">Tháng ${from===to?from:from+'–'+to}</b><span>${description}</span>`).join('')}</div>
    </figure>
    <p>Thời gian xem xét tối đa 2 tháng. Để được góp thay, bạn cần gửi giấy tờ hưởng trợ cấp thất nghiệp của BHXH mỗi tháng.</p>
    ${btn('Cách nhận hỗ trợ ›','anInfo(0)','linkNy')}
 </div>`)
}
function showAnFees(){
 const d=anDraft
 const {m,fee,fees,net,feeMonths}=anQuote(d,d.term)
 sheet('Chi tiết phí bảo hiểm',`<div class="anBreakdown">
 <p>Phí năm ước tính bằng 1,29% tổng tiền đăng ký góp trong 12 tháng, làm tròn đến VND 10,000.</p>
 ${pair('Tổng tiền góp',money(m*d.term))}${pair('Phí bảo hiểm cả kỳ',money(fees))}${pair('Tổng gốc sau phí',money(net))}
 <p>Ngân hàng thu phí vào tháng ${feeMonths.join(', ')} của kế hoạch.</p>
 ${pair('Gốc mỗi tháng có thu phí',money(m-fee))}${pair('Gốc mỗi tháng còn lại',money(m))}
 </div>`)
}
function anPlan(step=0){
 if(!step){
  anDraft={by:'monthly',amount:0,term:24,maturity:0,start:''}
  step=1
 }
 const d=anDraft
 page=7
 $('#phone').dataset.old=step===3?'5':step===5?'6':'an'+step
 const show=(body,actions='',prev=step===1&&d.original?'anDraft=anDraft.original;anPlan(3)':step>1?'anPlan('+(step-1)+')':'anTamProduct()')=>
  screen('<span class="ultraNav">Tích luỹ An Tâm</span>',body,actions,prev)
 if(step===1){
  const min=anMinMonthly
  show(`<h1>Mỗi tháng, tôi có thể góp</h1>
  <div class="blueInput">VND <input id="nyInput" aria-label="Số tiền đồng" inputmode="numeric" maxlength="15" placeholder="Số tiền mỗi tháng"></div>
  <div role="alert" id="warn"></div><p>Tối thiểu ${money(min)}/tháng.</p>`,dial('anAmount',1,[anMinMonthly/M,10,15]))
  const input=$('#nyInput')
  input.oninput=()=>{
   d.amount=val(input)
   input.value=d.amount?vndNumber(d.amount):''
   $('#warn').textContent=''
  }
  input.onkeydown=e=>{if(e.key==='Enter')finishAnAmount()}
  putNy(d.amount||'')
  return
 }

 if(step===2){
  const cards=[24,36,48,60].map(t=>termCardNy(t,true,`anDraft.term=${t};anPlan(3)`)).join('')
  return show(`<h1>Tôi muốn tích luỹ trong ...</h1>${btn('Chi tiết lãi suất tôi sẽ nhận được là bao nhiêu?','anInfo(3)','linkNy')}<div class="termList">${cards}</div>`)
 }
 const {m,fee,net}=anQuote(d,d.term)
 const summary=pair('Mức góp cố định',money(m)+'/tháng')+pair('Kỳ hạn',d.term+' tháng')+`<div class="anNet">${pair('Gốc sau phí, chưa tính lãi',money(net))}</div>`
 const breakdown='<button class="linkNy" aria-haspopup="dialog" onclick="showAnFees()">Chi tiết phí bảo hiểm</button>'
 const benefit=`<section class="anResult"><b>Bảo hiểm hỗ trợ khi mất việc</b>
 <strong>${money(m)}/tháng</strong>
 Nếu mất việc do cắt giảm nhân sự và được duyệt, bạn được góp thay tối đa 3 tháng.
 <div class="anPremium">Phí bảo hiểm <b>${money(fee)}/năm</b> được trích từ khoản góp đầu tiên mỗi năm.</div>
 ${breakdown}
 <button class="linkNy" onclick="anInfo(0)">Cách nhận hỗ trợ ›</button></section>`
 const rates=`<div class="sectionNy"><b>Lãi suất từng khoản gửi</b>${ultraRatePoints(true)}<p class="anNote">Nếu bỏ lỡ một tháng, lãi suất các khoản đã gửi vẫn giữ nguyên.</p>${btn('Cách tính lãi suất ›','anInfo(3)','linkNy')}</div>`
 if(step===3){
  delete d.original
  const plan={cat:5,name:'Tích luỹ An Tâm'}
  show(`<div class="reviewPic">${landscape(plan,true)}${goalIcons[plan.cat]}</div>
   <div class="pair"><h1>${plan.name}</h1></div>
   <div class="summaryNy"><div class="pair"><b>Mục tiêu của bạn</b>${btn('Sửa','anDraft.original={...anDraft};anPlan(1)','linkNy')}</div>
   ${pair('Góp mỗi tháng',money(m))}
   ${pair('Số tiền cần đạt',money(net))}
   ${pair('Khoản tiền gửi đầu tiên',money(m))}
   ${pair('Thời gian',d.term+' tháng')}${pair('Ngày hiệu lực',endDate(0))}${pair('Ngày kết thúc',endDate(d.term))}</div>
   <div class="sectionNy"><small>Lãi suất áp dụng</small>${ultraRatePoints(true)}</div>
   <section class="sectionNy anCover">
    <small>Bảo hiểm hỗ trợ khi mất việc<button class="anCoverHelp" aria-label="Điều kiện hỗ trợ khi mất việc" aria-haspopup="dialog" onclick="sheet('Bảo hiểm hỗ trợ khi mất việc','<p>Nếu mất việc do cắt giảm nhân sự và hồ sơ được duyệt, bạn được góp thay đúng mức đã đăng ký trong tối đa 3 tháng.</p>')">${anQuestionIcon}</button></small>
    ${pair('Góp thay mỗi tháng',money(m))}
    ${pair('Hỗ trợ tối đa 3 tháng',money(m*3))}
    ${pair('Phí bảo hiểm/năm',money(fee))}
    <p>Ngân hàng tự động trích phí từ khoản góp đầu tiên, sau đó cứ 12 tháng trích một lần.</p>
    <div class="anLinks">${breakdown}<button class="linkNy" aria-haspopup="dialog" onclick="showAnExample()">Xem ví dụ</button></div>
   </section>
   ${reviewAccountNy(d,true)}
   `,btn('Bắt đầu ngay thôi','anPlan(4)'))
  return
 }
 const maturity=pair('Phương thức đáo hạn',maturityLabel(d.maturity))
 if(step===4)return confirmGoal('Tạo mục tiêu tiết kiệm An Tâm','savedAn.push(anDraft);anPlan(5)')
 if(step===5)return show(scheduleIntro(landscape({cat:5})),btn('Đặt lịch ngay','startAnSchedule(5)')+btn('Để sau','anPlan(9)','secondary'),'anPlan(9)')
 if(step===6){
  show('<h1>Bạn muốn bắt đầu gửi tiền tự động vào ngày nào?</h1><div class="calendar"></div>',btn('Chọn ngày này','anPlan(7)'),'anPlan('+d.fromStep+')')
  calendarNy(new Date(d.pending+'T00:00:00'),true)
  return
 }
 const dateText=date=>date.split('-').reverse().join('/')
 if(step===7)return show(`<h1>Xác nhận lịch gửi tự động</h1>
  ${pair('Góp mỗi tháng',money(m))}${pair('Từ tài khoản','•••• 3016')}${pair('Lần gửi tiếp theo',dateText(d.pending))}
  <p>Gửi vào ngày ${Number(d.pending.slice(-2))} hằng tháng. Nếu tháng đó không có ngày đã chọn, tiền sẽ được gửi vào ngày cuối tháng.</p>
  <small>Lịch minh hoạ, không trích tiền thật.</small>`,btn('Xác nhận','anDraft.start=anDraft.pending;anPlan(8)'))
 if(step===8)return show(tickNy+'<h1>Đặt lịch thành công!</h1><p>Lịch gửi tự động sẽ bắt đầu vào '+dateText(d.start)+'.</p>',btn('Hoàn thành','anPlan(9)'),'anPlan(9)')
 const schedule=d.start?pair('Lịch gửi kế tiếp',dateText(d.start))+btn('Thay đổi lịch','startAnSchedule(9)','linkNy')+btn('Dừng lịch gửi tự động','anDraft.start="";anPlan(9)','line'):btn('Đặt lịch ngay','startAnSchedule(9)','linkNy')
 show(`<h1>Đã lập kế hoạch tích luỹ</h1>${summary}${pair('Gốc thực gửi lần đầu',money(m-fee))}${maturity}<div class="sectionNy"><small>Gửi tiền tự động</small>${schedule}</div>${benefit}<p>Kế hoạch minh hoạ. Không phát sinh giao dịch thật.</p>`,btn('Hoàn tất','navigateBackNy(exploreNy)'),'exploreNy()')
}
function startAnSchedule(fromStep){
 anDraft.fromStep=fromStep
 anDraft.pending=anDraft.start||iso(end(1))
 anPlan(6)
}
function finishAnAmount(){
 const min=anMinMonthly
 if(anDraft.amount<min){
  $('#warn').textContent='Vui lòng nhập từ '+money(min)+'.'
  return
 }
 anPlan(2)
}
function anTamProduct(){
 page=9
 const benefits=[
 [svg('<path d="M2 12a10 10 0 0 1 20 0q-2-2-5 0-5-2-10 0-3-2-5 0Zm10 0v7a2.5 2.5 0 0 1-5 0M12 1v1"/>'),'Hỗ trợ góp khi mất việc','Bảo hiểm góp thay đúng mức bạn đăng ký, tối đa 3 tháng.'],
 [icons[2],'Lãi suất đến 8,0%/năm','Khoản gửi trong 6 tháng đầu được chốt 8,0%/năm. Từ tháng thứ 7, khoản mới hưởng lãi suất thả nổi tại ngày gửi. Không cần giữ chuỗi.']]
 screen('',`<section class="product anTam">
 <button aria-label="Quay lại danh sách tiết kiệm" class="topback" onclick="navigateBackNy(exploreNy)">${back}</button>
 <div class="anTitle">Tích luỹ An Tâm</div>${anArt}
 <h1>Hỗ trợ góp <span>tối đa 3 tháng</span><br>khi bạn mất việc</h1>
 <p>Nếu mất việc do cắt giảm nhân sự, bạn có thể được bảo hiểm góp thay đúng mức đã đăng ký sau khi hồ sơ được duyệt.</p>
 <div class="nyActions">${btn('Bắt đầu ngay','anPlan()')}</div></section>
 <section class="info anBenefits"><h2>Ưu điểm nổi trội</h2>${benefits.map(([icon,title,body])=>`<div class="feature"><i>${icon}</i><div><h3>${title}</h3><p>${body}</p></div></div>`).join('')}</section>
 <section class="info more"><h2>Tìm hiểu thêm</h2>${anQuestions.map(([q],i)=>btn([benefits[0][0],icons[1],icons[2],icons[2]][i]+'<span>'+q+'</span>',`anInfo(${i})`,'faq')).join('')}</section>`,'')
 syncStatusNy()
}
