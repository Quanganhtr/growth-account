const rateDot=(type,label)=>`<span class="rateDot ${type}" role="img" aria-label="${label}"></span>`
function rateTable(first,second,rows,label='Mục tiêu'){
 return `
 <table class="rateTable" aria-labelledby="rateHeading"><thead><tr><th scope="col">${label}</th><th scope="col">${first}</th><th scope="col">${second}</th></tr></thead><tbody>${rows}</tbody></table>`
}
function ultraRateGuide(){
 const early=rateDot('listed',earlyLabel),later=rateDot('adjusted',laterLabel)
 const rows=[ultraMinTerm,ultraTermThreshold].map(term=>{
  const label=term===ultraMinTerm?'13–23 tháng':'Từ 24 tháng'
  return `<tr><th colspan="3">Kỳ hạn ${label.toLowerCase()}</th></tr>`+ultraTiers.map(([min])=>{
   const {early,margin}=ultraRates(min,term)
   return `<tr><th scope="row">Từ ${money(min)}</th><td>${ultraPercent(early)}</td><td>LS 12 tháng<br>+ ${fmt(margin)}%</td></tr>`
  }).join('')
 }).join('')
 sheet(faqs[2][0],`<div class="rateGuide">
 <p>${ultraBasis}</p>
 <div class="rateKey">${early}<span><strong>${earlyLabel}</strong> ${earlyTerms}</span></div>
 <div class="rateKey">${later}<span><strong>${laterLabel}</strong> ${laterTerms}</span></div>
 <p>${ultraBonusInfo}</p>
 <p>Ví dụ, nếu góp VND 10,000,000/tháng trong 24 tháng, khoản gửi đầu tháng thứ 6 hưởng ${ultraPercent(ultraMax.early)}/năm trong 19 tháng. Nếu lãi suất tiết kiệm 12 tháng ở đầu tháng thứ 7 là ${ultraPercent(ultraReference)}/năm, khoản góp lúc đó hưởng ${fmt(ultraMax.later)}%/năm trong 18 tháng còn lại.</p>
 <p>Tiền lãi mỗi sổ bằng số tiền gửi × lãi suất năm × số ngày thực gửi / 365. Khi đáo hạn, bạn nhận tổng gốc và lãi của tất cả các sổ.</p>
 <p>Để hưởng lãi suất Ultra, bạn cần góp ít nhất ${ultraMinText} mỗi tháng trong tối đa 24 tháng đầu.</p>
 <p>Nếu góp thiếu, toàn bộ lãi Ultra sẽ tạm khóa. Góp bù đủ trong 3 tháng tiếp theo để khôi phục toàn bộ lãi, kể cả lãi của tháng góp thiếu.</p>
 <p>Quá thời hạn này, toàn bộ khoản gửi chỉ hưởng lãi không kỳ hạn từ ngày mở và bạn không thể khôi phục ưu đãi Ultra.</p>
 <h3 id="rateHeading">Bảng lãi suất (%/năm)</h3></div>
 ${rateTable(early,later,rows,"Góp mỗi tháng")}`)
}
function baseRules(){
 const listed=rateDot('listed','Lãi suất niêm yết'),adjusted=rateDot('adjusted','Lãi suất điều chỉnh')
 const rows=nyTerms.map(t=>`<tr><th scope="row">${t} tháng</th><td>${baseRate(t).toFixed(2)}%</td><td>${nyAdjusted.toFixed(2)}%</td></tr>`).join('')
 sheet('Cách tính lãi suất tiền gửi',`<div class="rateGuide">
 <p>Lãi suất bạn nhận được với Tích lũy Như Ý sẽ linh động theo thời gian mục tiêu và thời điểm gửi góp. Mục tiêu càng dài, gửi góp càng sớm, bạn sẽ nhận lãi suất càng cao.</p>
 <p>Với các tài khoản có Kỳ hạn gửi tiền (thời gian mục tiêu) từ 6 tháng trở lên, áp dụng 2 mức:</p>
 <div class="rateKey">${listed}<span><strong>Lãi suất niêm yết:</strong> áp dụng cho tổng số dư tiền gửi có Kỳ gửi góp từ 6 tháng (180 ngày) trở lên</span></div>
 <div class="rateKey">${adjusted}<span><strong>Lãi suất điều chỉnh:</strong> áp dụng cho tổng số dư tiền gửi có Kỳ gửi góp dưới 6 tháng (180 ngày)</span></div>
 <p>Với các tài khoản có Kỳ hạn gửi tiền (thời gian mục tiêu) dưới 6 tháng, áp dụng <strong>lãi suất niêm yết</strong> trong suốt Kỳ hạn gửi tiền, không áp dụng lãi suất điều chỉnh.</p>
 <p>Cả 2 loại lãi suất trên đều được thả nổi, có thể tăng giảm theo lãi suất chung của thị trường.</p>
 <h3 id="rateHeading">Bảng lãi suất (%/năm)</h3></div>
 ${rateTable(listed,adjusted,rows)}`)
}
function freezeIntro(){
 return btn('<strong>3 lượt giữ chuỗi Ultra ›</strong>Mỗi tháng góp thiếu dùng 1 lượt. Bù đủ tháng nào, bạn nhận lại 1 lượt cho tháng đó.','rules()','freezeIntro')
}
function rules(){
 const plan=page===7&&a?.ultra&&a.term
 const duration=plan?Math.min(24,a.term):24
 sheet('Giữ chuỗi Ultra',`<p>Góp từ ${ultraMinText} mỗi tháng trong ${plan?'':'tối đa '}${duration} tháng đầu. Bạn có thể chia nhỏ từ tháng thứ 2. Tiền góp vượt vẫn sinh lãi nhưng không tính trước cho tháng sau.</p>
 ${plan?depositRatePoints(true,ultraRates(a.monthly,a.term)):ultraInterestInfo}
 <h3>Bạn có 3 lượt giữ chuỗi</h3>
 <p>Cuối tháng, nếu chưa góp đủ ${ultraMinText}, bạn tự động dùng 1 lượt. Toàn bộ lãi Ultra tạm khóa.</p>
 <p>Tháng sau, góp ${ultraMinText} cộng phần còn thiếu. Tiền gửi được bù cho tháng cũ nhất trước. Bù đủ mỗi tháng, bạn nhận lại 1 lượt, tối đa 3 lượt.</p>
 <div class="ultraNote"><b>Tháng sau cần góp bao nhiêu?</b>Bỏ 1 tháng, bạn cần góp ${money(2*ultraMinMonthly)}. Bỏ 2 tháng, bạn cần góp ${money(3*ultraMinMonthly)}. Nếu tháng này đã góp VND 2,000,000, tháng sau chỉ cần VND 8,000,000.</div>
 <p>Bù đủ trong 3 tháng tiếp theo để khôi phục toàn bộ lãi Ultra, kể cả tháng thiếu. Hết lượt, bạn vẫn có thể bù đến hết hạn của tháng thiếu đầu tiên.</p>
 <p>Quá hạn, toàn bộ tiền gửi chỉ hưởng lãi không kỳ hạn từ ngày mở và không thể khôi phục Ultra.</p>${btn('Đã hiểu','hide()')}`)
}
function statusNy(list){
 const due=[],states=[]
 let lost=false
 for(const [i,paid] of list.entries()){
  let left=paid
  for(const d of due){
   const pay=Math.min(d.amount,left)
   d.amount-=pay;left-=pay
   if(!d.amount)states[d.index]='↻'
  }
  while(due.length&&!due[0].amount)due.shift()
  if(i<Math.min(a.term,24)){
   states[i]=left>=ultraMinMonthly?'✓':i===list.length-1?'◔':'!'
   if(left<ultraMinMonthly)due.push({index:i,amount:ultraMinMonthly-left})
  }
  if(due.length&&i>=due[0].index+3&&i<list.length-1){lost=true;break}
 }
 const past=due.filter(d=>d.index<list.length-1)
 return {states,lost,freezes:Math.max(0,3-past.length),debt:past.reduce((s,d)=>s+d.amount,0),deadline:past.length?past[0].index+4:null,need:due.reduce((s,d)=>s+d.amount,0)}
}
const iceNy='<svg aria-hidden="true" viewBox="0 0 24 28"><path fill="#1699ed" d="M12 0 23 6v14l-11 8L1 20V6z"/><path fill="#8deaff" d="M12 0 23 6l-7 4H8L1 6z"/><path fill="#56ccff" d="m1 6 7 4 4 18-11-8z"/><path fill="#0877d7" d="m23 6-7 4-4 18 11-8z"/><path fill="white" d="m8 3 1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/></svg>'
function streakNy(){
 const n=a.contributions.length,{states,debt,need,deadline,lost,freezes}=statusNy(a.contributions)
 const completed=states.filter(v=>v==='✓'||v==='↻').length
 const limit=Math.min(a.term,24),done=completed===limit, next=!need&&n<limit, month=next?n+1:n
 const due=next?ultraMinMonthly:need
 const recovered=n>1&&statusNy(a.contributions.slice(0,-1)).need>0&&!debt
 const message=lost?'Đã quá hạn bù. Toàn bộ tiền gửi chỉ hưởng lãi không kỳ hạn từ ngày mở. Không thể khôi phục Ultra.':
 done?'Bạn đã hoàn thành chuỗi '+limit+' tháng.':
 debt?`<b>${money(need-debt)} tháng này + ${money(debt)} góp bù</b>Lãi Ultra tạm khóa. Bù tháng thiếu cũ nhất trước khi hết tháng ${Math.min(a.term,deadline)} để nhận lại 1 lượt.`:
 (recovered?'Đã bù đủ và khôi phục lãi Ultra. ':'')+(next?'Tháng '+n+' đã góp đủ.': 'Bạn có thể chia nhỏ số tiền còn lại đến hết tháng '+n+'.')
 const upcoming=need&&!lost&&n<a.term?statusNy([...a.contributions,0]):null
 const preview=upcoming?(upcoming.lost?'Qua tháng sau, bạn sẽ mất ưu đãi Ultra nếu chưa bù đủ khoản đến hạn.':`Nếu dừng ở đây, tháng ${n+1} cần góp ${money(upcoming.need)}. Bạn sẽ còn ${upcoming.freezes}/3 lượt.`):''
 const grid=Array.from({length:limit},(_,i)=>{
  const v=states[i],cls=v==='!'?(lost?'expired':'late'):v==='◔'?'current':v?'met':''
  return `<i class="${cls}" aria-label="Tháng ${i+1}, ${({'!':lost?'quá hạn':'giữ chuỗi','◔':'đang góp','✓':'đã đủ','↻':'đã bù'})[v]||'chưa đến'}">${i+1}</i>`
 }).join('')
 return `<section class="chainNy" aria-live="polite">
 ${btn(flame+'Chuỗi góp '+completed+'/'+limit+' tháng<span>Cách tính ›</span>','rules()','chainTitle')}
 ${lost||done?'':`<div class="chainStats"><div>${next?'Cần góp':'Còn cần góp'} tháng ${month}<strong>${money(due)}</strong></div><div>Lượt giữ chuỗi còn lại<div class="iceRow">${iceNy.repeat(freezes)}<span class="spent">${iceNy.repeat(3-freezes)}</span><b>${freezes}/3</b></div></div></div>`}
 <div class="chainMsg">${message}</div>
 <div class="chainMonths"><div class="streakGrid">${grid}</div><div class="chainKey"><span style="--dot:#ffbd24">Đã đủ</span><span style="--dot:${lost?'#ed7045':'#4dc4ff'}">${lost?'Quá hạn':'Giữ chuỗi'}</span><span style="--dot:#dfe2e6">Chưa đến</span></div></div>
 ${preview?'<div class="chainMsg" style="margin:12px 0">'+preview+'</div>':''}
 </section>`
}
function selectGoalNy(i){
 a.cat=i
 a.name=a.ultra?goalLabelNy(i):''
 legacy(a.ultra?2:1)
}
function legacy(n){
 if(n)$('#phone').dataset.old=n
 else delete $('#phone').dataset.old
 const prev=reviewEdit?'returnToReview(false)':n?'legacy('+(n-1)+')':'go(6)'
 const heading=t=>'<h1>'+t+'</h1>'
 const next=(fn='legacy('+(n+1)+')',disabled=false)=>btn('Tiếp tục',fn,'primary',disabled)
 const art=landscape()
 const goalName=esc(a.name)
 if(a.ultra&&(n===2||n===3))return ultraPlanner(n===3)
 if(n===0)return oldScreen(heading('Tôi muốn tiết kiệm cho ...')+'<div class="categories">'+goalOptionsNy('selectGoalNy')+'</div>','',prev)

 if(n===1||n===2||n===4)return entryNy(n)
 if(n===3)return oldScreen(heading('Tôi muốn đạt mục tiêu trong ...')+(reviewEdit?.plan?'':btn('Lãi suất tôi sẽ nhận là bao nhiêu?','faq(2)','linkNy'))+'<div class="termList">'+nyTerms.map(t=>termCardNy(t,false,'chooseTerm('+t+')')).join('')+'</div>','',prev)
 if(n===5)return oldScreen(`<div class="reviewPic">${landscape(a,true)}${goalIconNy(a.cat,a.ultra)}</div>
 <div class="pair">${heading(goalName)}${btn('Sửa','editReview(1)','linkNy')}</div>
 <div class="summaryNy"><div class="pair"><b>Mục tiêu của bạn</b>${btn('Sửa','chooseReviewField()','linkNy')}</div>
 ${a.ultra?pair('Góp mỗi tháng',money(ultraPlanAt(a.term).monthly)):''}${pair('Số tiền cần đạt',money(a.target))}${pair('Khoản tiền gửi đầu tiên',money(a.paid))}${pair('Thời gian',a.term+' tháng')}${pair('Ngày hiệu lực',endDate(0))}${pair('Ngày kết thúc',endDate(a.term))}</div>
 <div class="sectionNy"><small>Lãi suất áp dụng</small>${a.ultra?depositRatePoints(true,ultraRates(a.monthly,a.term)):`<b>Tối đa ${fmt(baseRate(a.term))}%/năm · Minh họa</b>`}</div>
 ${a.ultra?freezeIntro():''}
 ${reviewAccountNy(a)}`,btn('Bắt đầu ngay thôi','confirmOld()'),prev)
 if(n===6)return oldScreen(scheduleIntro(art),btn('Đặt lịch ngay','legacy(7)')+btn('Để sau','legacy(11)','secondary'),'legacy(11)')
 if(n===7){
 const d=new Date();d.setDate(d.getDate()+1)
 if(!a.start)a.start=iso(d)
 oldScreen(heading('Bạn muốn bắt đầu gửi tiền tự động vào ngày nào?')+'<div class="calendar"></div>',btn('Chọn ngày này','suggestRepeat()'),a.active?'legacy(12)':'legacy(6)')
 calendarNy(new Date(a.start+'T00:00:00'));return
 }

 if(n===8){
 oldScreen(heading('Bạn muốn gửi tiền vào mục tiêu bao lâu một lần?')+art+'<div id="projection" class="center"></div><h2>Tần suất</h2>'+chips(['Hằng ngày','Hằng tuần','Hằng tháng'].map((v,i)=>[v,i]),a.freq,'suggestRepeat')+'<label>Số tiền</label>'+amount(a.repeat,'a.repeat=val(this);projectOld()'),next('sourceOld()'),prev)
 projectOld();return
 }
 if(n===9)return oldScreen(tickNy+heading('Đặt lịch thành công!')+'<p>Lịch gửi tự động sẽ bắt đầu vào '+a.start.split('-').reverse().join('/')+'.</p>',btn('Hoàn thành','legacy(10)'),'legacy(10)')
 if(n===10)return oldScreen(btn('+　Tạo mục tiêu mới','begin()','goalCard')+saved.map((g,i)=>btn(landscape(g)+'<strong>'+esc(g.name)+(g.ultra?' · Ultra':'')+'</strong><small>'+Math.floor(100*g.paid/g.target)+'% · '+money(g.paid)+' / '+money(g.target)+'</small>','a=saved['+i+'];legacy(11)','line')).join(''),'','go(6)','Tích lũy Như Ý')
 if(n===11)return oldScreen(art+'<div class="meter" style="--pct:'+Math.min(100,100*a.paid/a.target)+'%"><b>'+Math.floor(100*a.paid/a.target)+'%<small>Hoàn thành</small></b></div><p class="center">Đến '+endDate(a.term)+(a.active?'<br>Lịch gửi kế tiếp '+a.start.split('-').reverse().join('/'):'')+'</p>'+pair('Bạn đã tiết kiệm',money(a.paid))+(a.ultra?'':pair('Lãi ước tính','Chưa mô phỏng'))+pair('Số tiền cần đạt',money(a.target))+(a.ultra?streakNy():''),btn('Gửi thêm ngay','oldEdit(false)')+btn('Quản lý','legacy(12)','secondary'),'legacy(10)',goalName)
 if(n===12)return oldScreen(art+btn('Gửi tiền tự động',a.active?'a.active=false;legacy(12)':'legacy(7)',a.active?'line enabled':'line')+btn('Lịch gửi định kỳ '+(a.active?money(a.repeat)+'/'+['ngày','tuần','tháng'][a.freq]:'')+' ›','legacy(7)','line')+(a.ultra?btn('Thay đổi số tiền góp mỗi tháng ›','editUltraMonthly()','line',a.contributions.length>=a.term):btn('Thay đổi số tiền mục tiêu ›','oldEdit(true)','line'))+btn('Đóng mục tiêu ›','closeOld()','line'),'','legacy(11)',goalName)
}
function end(t,offset=0){const d=new Date(),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+t);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate())+offset);return d}
function iso(d){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function endDate(t){return iso(end(t)).split('-').reverse().join('/')}
const maturityOptions=[
 ['Rút toàn bộ cả tiền gốc và lãi','Tự động chuyển tiền gốc và lãi vào tài khoản thanh toán của bạn, đồng thời đóng tài khoản Tích luỹ Như Ý'],
 ['Gửi tiếp cả tiền gốc và lãi','Tự động gửi tiếp cả tiền gốc và lãi với kỳ hạn tiết kiệm tương đương'],
 ['Rút tiền lãi và gửi tiếp gốc','Tiền gốc sẽ tự động gửi tiếp với kỳ hạn tương đương. Toàn bộ lãi sẽ được chuyển vào Tài khoản thanh toán của bạn']
]
function maturityLabel(i){
 return i===0?'Rút toàn bộ tiền gốc và lãi':maturityOptions[i][0]
}
function maturityIcon(i){
 const stack=(x,y,n,blue=false)=>`<g transform="translate(${x} ${y})">`+
  Array.from({length:n},(_,j)=>`<path fill="white" d="M-6 ${-4*j}v4a6 3 0 0 0 12 0v-4"/>`).join('')+
  `<ellipse cy="${4-4*n}" rx="6" ry="3" fill="${blue?'#43b4ff':'white'}"/></g>`
 const shapes=[stack(16,14,2,true),stack(8,18,4)+stack(24,18,3)+stack(16,24,2,true),stack(20,14,3)+stack(12,22,2,true)]
 return `<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" stroke="#181818" stroke-width="1.4">${shapes[i]}</svg>`
}
function reviewAccountNy(draft,isAn=false){
 return ` <div class="sectionNy"><small>Từ tài khoản thanh toán</small><b>•••• 3016</b></div>
 <div class="sectionNy"><small>Phương thức đáo hạn</small><div class="maturityRow"><b id="maturityValue">${maturityLabel(draft.maturity??0)}</b>${btn('Thay đổi',isAn?'showMaturity(true)':'showMaturity()','linkNy')}</div></div>`
}
function showMaturity(isAn=false){
 const draft=isAn?anDraft:a
 const d=end(draft.term)
 sheet('Khi mục tiêu đến hạn, bạn muốn làm gì?',`<div class="maturityDate">Vào ngày <b>${d.getDate()} thg ${d.getMonth()+1}, ${d.getFullYear()}</b></div>
 <div class="maturityList">${maturityOptions.map(([title,desc],i)=>`<button class="maturityOption" aria-pressed="${i===(draft.maturity??0)}" onclick="selectMaturity(${i},${isAn})">${maturityIcon(i)}<span>${title}<small>${isAn?desc.replace('Như Ý','An Tâm'):desc}</small></span></button>`).join('')}</div>`)
 const panel=modal.querySelector('.sheet')
 panel.onkeydown=event=>{if(event.key==='Escape')hide()}
 panel.querySelector('[aria-pressed=true]').focus({preventScroll:true})
}
function selectMaturity(i,isAn=false){
 const draft=isAn?anDraft:a
 draft.maturity=i
 $('#maturityValue').textContent=maturityLabel(i)
 hide()
 $('.maturityRow button').focus({preventScroll:true})
}
function confirmOld(){
 confirmGoal('Tạo mục tiêu tiết kiệm '+a.name,'a.contributions=[a.paid];saved.push(a);legacy(6)')
}
function confirmGoal(title,onConfirm){
 sheet('Xác nhận',`<div class="goalConfirm">
  <svg width="60" height="40" viewBox="0 0 60 40" role="img" aria-label="Techcombank"><path fill="#ed1b2f" fill-rule="evenodd" d="M0 20 20 0 30 10 40 0 60 20 40 40 30 30 20 40Z M20 20 30 10 40 20 30 30Z"/></svg>
  Xác nhận
  <h2>${esc(title)}</h2>
  <p>Khi ấn nút dưới đây, bạn xác nhận đồng ý với<br><button aria-expanded="false" aria-controls="termsNotice" onclick="const note=document.getElementById('termsNotice');note.hidden=!note.hidden;this.setAttribute('aria-expanded',!note.hidden)">Điều khoản và điều kiện</button></p>
  <p id="termsNotice" hidden>Bản thử chưa có nội dung điều khoản và điều kiện.</p>
  ${btn('Xác nhận',onConfirm)}
 </div>`)
 const panel=modal.querySelector('.sheet')
 panel.tabIndex=-1
 panel.focus({preventScroll:true})
}
function countOld(){
 const start=new Date(a.start+'T00:00:00'),last=end(a.term,-30)
 let d=new Date(start),count=0
 while(d<=last&&count<2000){
 count++
 if(a.freq===2){d=new Date(start);d.setDate(1);d.setMonth(d.getMonth()+count);d.setDate(Math.min(start.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()))}
 else d.setDate(d.getDate()+(a.freq?7:1))
 }
 return Math.max(1,count)
}
function suggestRepeat(i=a.freq){a.freq=i;a.repeat=a.ultra&&i===2?ultraPlanAt(a.term).monthly:Math.max(1,Math.ceil((a.target-a.paid)/countOld()));legacy(8)}
function projectOld(){let gap=a.target-a.paid-countOld()*a.repeat;$('.scene').classList.toggle('low',gap>0);$('#projection').textContent=gap>0?'Cần thêm '+money(gap)+' để đạt mục tiêu':'Bạn sẽ tiết kiệm đủ '+money(a.target);$('footer button').disabled=!a.repeat}
function sourceOld(){sheet('Chúng tôi sẽ tự động gửi tiền vào mục tiêu theo lịch','<p>Bạn có thể dừng hoặc thay đổi lịch bất cứ lúc nào.</p>'+pair('Tài khoản thanh toán','•••• 3016')+btn('OK, tôi hiểu rồi','confirmSchedule()'))}
function confirmSchedule(){sheet('Xác nhận gửi tiền tự động',pair(esc(a.name),money(a.repeat)+'/'+['ngày','tuần','tháng'][a.freq])+'<small>Lịch minh họa, không trích tiền thật.</small>'+btn('Xác nhận','a.active=true;legacy(9)'))}
function editUltraMonthly(){
 const start=a.contributions.length
 const remaining=a.term-start
 if(remaining<=0)return
 const lost=statusNy(a.contributions).lost
 // Keep the original deposit dates and term for both rate tiers.
 const interest=monthly=>forecastNy(Array(a.term).fill(monthly),true,ultraReference,start).interest
 const current=interest(a.monthly)
 sheet('Thay đổi số tiền góp mỗi tháng',
  amount(a.monthly,'')+'<div id="monthlyNotice" aria-live="polite"></div>'+
  btn('Xác nhận','','primary',true))
 const input=modal.querySelector('input'),notice=$('#monthlyNotice'),confirm=modal.querySelector('.primary')
 input.setAttribute('aria-describedby','monthlyNotice')
 input.addEventListener('input',()=>{
  const value=val(input),invalid=value<ultraMinMonthly
  confirm.disabled=invalid||value===a.monthly
  input.setAttribute('aria-invalid',String(invalid))
  notice.innerHTML=invalid?'<p class="error">Mức góp tối thiểu là '+ultraMinText+'/tháng.</p>':''
  if(confirm.disabled)return
  if(value<a.monthly&&!lost){
   const difference=current-interest(value)
   notice.innerHTML='<p class="error">Bạn sẽ mất số tiền lợi nhuận dự kiến là <strong>'+money(difference)+'</strong></p>'
  }
 })
 confirm.onclick=()=>{
  const value=val(input)
  if(value<ultraMinMonthly||value===a.monthly)return
  a.monthly=value
  a.target=a.paid+remaining*value
  legacy(11)
 }
}
function oldEdit(change){
 if(!change&&a.ultra){
  const {lost,need,debt}=statusNy(a.contributions)
  const n=a.contributions.length
  const hint=!lost&&need?'<p>Tháng '+n+' còn cần '+money(need)+(debt?', gồm '+money(debt)+' góp bù.':'.')+'</p>':''
  return sheet('Gửi thêm ngay',hint+amount(lost?0:need,'')+btn('Xác nhận','applyOld(false)'))
 }
 sheet(change?'Thay đổi số tiền mục tiêu':'Gửi thêm ngay',amount(change?a.target:0,'')+btn('Xác nhận','applyOld('+change+')'))}
function applyOld(change){let v=val(modal.querySelector('input'));if(v<(change?a.paid:1))return modal.querySelector('input').focus();if(change)a.target=v;else{a.paid+=v;if(a.ultra)a.contributions[a.contributions.length-1]+=v}legacy(11)}
function closeOld(){sheet('Đóng mục tiêu?','<p>Chỉ xóa mục tiêu trong bản thử.</p>'+btn('Đóng mục tiêu','saved.splice(saved.indexOf(a),1);legacy(10)'))} 
