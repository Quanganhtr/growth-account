const calcTerms=[...nyTerms.filter(t=>t<ultraMinTerm),...Array.from({length:61-ultraMinTerm},(_,i)=>i+ultraMinTerm)]
const appCalc=new URLSearchParams(location.search).get('style')==='app'
function startCalcPlan(boost){
 ultra=boost
 if(boost)return begin(val($('#calcPage input.money')),calcTerms[$('#calcTerm').valueAsNumber])
 begin()
}
function calcRateLabels(firstRate,changeDay){
 if(!changeDay)return `<small>Mọi khoản gửi</small><b>${fmt(firstRate)}%/năm</b>`
 return `<small>Khoản gửi trước ${formatDayNy(changeDay)}</small><b>${fmt(firstRate)}%/năm</b><small>Khoản gửi từ ${formatDayNy(changeDay)}</small>`
}
function renderCalculatorNy(){
 page=8
 const planHeading=title=>`<div class="planHeading"><h3>${title}</h3><span class="recommendation"><svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5l3.2 6.6 7.3 1-5.3 5.1 1.3 7.3-6.5-3.4-6.5 3.4 1.3-7.3-5.3-5.1 7.3-1z"/></svg>Khuyến nghị</span></div>`
 const result=id=>`<span class="calcCaption" id="${id}Basis">Lãi ước tính</span><output id="${id}Interest" aria-labelledby="${id}Basis"></output>
 <span class="calcCaption">Tổng gốc và lãi</span><output class="calcTotal" id="${id}Total"></output>`
 const action=id=>`${appCalc?`<button class="openPlan" aria-label="Mở ${id==='boost'?'Như Ý Ultra':'Như Ý'}" onclick="startCalcPlan(${id==='boost'})">Mở ngay</button>`:''}`
 screen(appCalc?'':'<h1 id="calcTitle">Công cụ tính lãi</h1>',`<section id="calcPage" class="${appCalc?'appCalc':''}">
 ${appCalc?'<h1>Công cụ tính lãi</h1><div class="calcSetup">':''}
 <label>${appCalc?'Số tiền góp mỗi tháng<span class="moneyField">VND':'Tổng tiền góp mỗi tháng<span class="vndField">VND '}<input aria-label="Số tiền đồng" class="money" inputmode="none" maxlength="16" placeholder="0" value="${vndNumber(ultraMinMonthly)}" onfocus="openMonthlyNy(this)" onblur="if(document.getElementById('calcPad'))document.querySelector('footer').replaceChildren()" onkeydown="if(event.key==='Enter'||event.key==='Escape')this.blur()" oninput="editMonthlyNy(this)"></span></label>
 <div class="termSlider">
 <label for="calcTerm"><span>Kỳ hạn</span><output aria-hidden="true" id="termValue"></output></label>
 <input type="range" id="calcTerm" aria-label="Kỳ hạn" min="0" max="${calcTerms.length-1}" step="1" value="${calcTerms.indexOf(24)}" oninput="updateNy()">
 </div>
 ${appCalc?'</div>':''}
 <div class="fixedRateHint" id="rateAssumption">Với Ultra, giả định các khoản gửi từ tháng thứ 7 hưởng lãi suất <button id="rateLink" onclick="editRateInline()" aria-label="Chỉnh lãi suất Ultra giả định"></button><span id="rateEditSlot"></span> (<span id="refLabel"></span>).<small class="calcError" id="rateInlineError" role="alert"></small></div>
 <div id="calcNy" class="compareGrid"><div class="compareGrid calcComparison">
 <article>${planHeading('Như Ý')}${result('base')}</article>
 <article>${planHeading('Như Ý Ultra'+flame.replaceAll('tinyNy','calcNyFire'))}
 <div id="calcLocked" role="status" hidden></div>
 <div id="calcQualified">
 ${result('boost')}</div></article>
 <div class="rateReveal" id="rateReveal" inert><div>
 <div class="compareGrid rateColumns">
 <div class="calcBasis" id="baseValue"></div>
 <div class="calcBasis">${calcRateLabels(ultraRates(ultraMinMonthly,24).early,dayNy(6))}
 <label id="rateCardSlot" for="calcRate">
 <span class="calcRateInput"><input id="calcRate" aria-label="Lãi suất Ultra giả định cho khoản gửi từ tháng 7 (%/năm)" inputmode="none" data-reference="${ultraReference}" onfocus="openMonthlyNy(this)" onblur="finishRateEdit(this)" onkeydown="if(event.key==='Enter'||event.key==='Escape')this.blur()" oninput="updateNy()" aria-describedby="calcError"><span>%/năm</span></span><span class="trialHint">Giả định</span></label>
 <small class="calcError" id="calcError" role="alert"></small></div>
 </div></div></div>
 ${action('base')}${action('boost')}</div>
 <button class="rateToggle" aria-expanded="false" aria-controls="rateReveal" onclick="toggleCalcRates(this)">Chi tiết lãi suất</button></div>
 <button class="calcExplain" aria-haspopup="dialog" onclick="showCalcGuide()">Xem cách tính lãi</button>
 </section>`,'',usePageHistory?'history.back()':'backFromCalculator()')
 $('header button:last-child').remove()
 updateNy()
}
function toggleCalcRates(button){
 const expanded=button.getAttribute('aria-expanded')==='true'
 $('#rateReveal').inert=expanded
 button.setAttribute('aria-expanded',String(!expanded))
}
function editRateInline(){
 const rate=$('#calcRate')
 $('#rateLink').hidden=true
 $('#rateEditSlot').append(rate.parentElement)
 rate.focus({preventScroll:true})
 rate.setSelectionRange(rate.value.length,rate.value.length)
}
function finishRateEdit(rate){
 $('footer').replaceChildren()
 if($('#rateEditSlot').contains(rate)){
  $('#rateCardSlot').prepend(rate.parentElement)
  $('#rateLink').hidden=false
 }
 rate.value=rate.dataset.last
 updateNy()
}
function showCalcGuide(){
 const t=calcTerms[$('#calcTerm').valueAsNumber],ultraMonthSeven=dayNy(6)
 const eligible=!$('#calcQualified').hidden
 const rates=ultraRates(val($('#calcPage input.money')),t)
 const rate=$('#calcRate')
 sheet('Xem cách tính lãi',`<div id="calcDetails">
 <strong>Mỗi lần gửi, lãi suất của khoản đó được chốt đến ngày đáo hạn. Các khoản đã gửi vẫn giữ nguyên lãi suất.</strong>
 <p id="depositExample"></p>
 <div class="compareGrid" id="calcBreakdown">
 <div><h3>Như Ý</h3><div class="calcRates" id="calcBaseRates"></div></div>
 <div id="calcUltraRates" ${eligible?"":"hidden"}><h3>Như Ý Ultra</h3><div class="calcRates"><small>Khoản gửi trước ${formatDayNy(ultraMonthSeven)}</small><b>${ultraPercent(rates?.early??0)}/năm</b>
 <small>Khoản gửi từ ${formatDayNy(ultraMonthSeven)}</small><b id="lateEstimate"></b></div></div>
 </div>
 <p id="calcHelp" ${eligible?"":"hidden"}>Từ tháng thứ 7, mỗi khoản mới của Ultra hưởng lãi suất tiết kiệm 12 tháng tại ngày gửi cộng ${fmt(rates?.margin??0)} điểm phần trăm. Mức giả định đã gồm phần cộng thêm này.</p>
 
 <strong>Cách tính lãi dự kiến</strong>
 <p>Bạn có thể góp nhiều lần trong tháng. Công cụ giả định bạn góp một lần mỗi tháng vào cùng ngày từ hôm nay và duy trì đủ cam kết. Khi chia nhỏ, tiền lãi phụ thuộc ngày gửi từng khoản.</p>
 <p>Tiền lãi mỗi khoản bằng số tiền góp × lãi suất năm × số ngày từ ngày gửi đến đáo hạn / 365. Lãi cả kỳ là tổng lãi của từng khoản.</p>
 <p><b>Như Ý</b> <span id="calcBaseExplanation"></span></p>
 <p id="calcUltraFormula" ${eligible?"":"hidden"}><b>Ultra</b> áp dụng ${ultraPercent(rates?.early??0)}/năm đến đáo hạn cho các khoản gửi trong 6 tháng đầu. Với các khoản mới từ tháng thứ 7, công cụ dùng cùng một mức giả định. ${ultraBonusInfo}</p>
 </div>`)
 $('#lateEstimate').textContent=rate.getAttribute('aria-invalid')==='true'?'—':rate.value.trim().replace('.',',')+'%/năm (giả định)'
 const lastHighDay=dayNy(t)-180
 const through=formatDayNy(lastHighDay),after=formatDayNy(lastHighDay+1)
 const group=(label,rate)=>`<small>${label}</small><b>${fmt(rate)}%/năm</b>`
 const normal=fmt(baseRate(t))+'%/năm',adjusted=fmt(nyAdjusted)+'%/năm'
 $('#calcBaseRates').innerHTML=t<6?group('Mọi khoản gửi',baseRate(t)):
  group(`Khoản gửi trước ${after}`,baseRate(t))+group(`Khoản gửi từ ${after}`,nyAdjusted)
 $('#calcBaseExplanation').textContent=t<6?'Với kỳ hạn dưới 6 tháng, mọi khoản góp đều hưởng lãi suất niêm yết.':`Tính từ ngày gửi từng khoản đến ngày đáo hạn chung. Nếu còn ít nhất 180 ngày, khoản mới hưởng ${normal}. Nếu còn dưới 180 ngày, khoản mới hưởng ${adjusted}.`
 $('#depositExample').textContent=t<6?`Bạn có thể góp nhiều lần trong tháng. Mỗi khoản hưởng ${normal} từ ngày gửi đến ngày đáo hạn chung.`:
  `Nếu mở Như Ý hôm nay, khoản gửi ngày ${through} giữ mức ${normal} đến khi đáo hạn. Hôm sau, nếu bạn gửi thêm, chỉ khoản mới hưởng ${adjusted}.`
}
function showNyResult(id,x){
 for(const key of ['Interest','Total']){
  const node=$('#'+id+key)
  node.textContent=x?money(x.interest+(key==='Total'?x.principal:0)):'—'
  node.classList.toggle('long',node.textContent.length>16)
 }
}
function tryUltraMinimum(){
 const monthly=$('#calcPage input.money'),term=$('#calcTerm')
 if(val(monthly)<ultraMinMonthly)monthly.value=vndNumber(ultraMinMonthly)
 if(calcTerms[term.valueAsNumber]<ultraMinTerm)term.value=calcTerms.indexOf(ultraMinTerm)
 updateNy()
}
function updateNy(){
 const slider=$('#calcTerm'),t=calcTerms[slider.valueAsNumber]
 $('#termValue').textContent=t+' tháng'
 slider.setAttribute('aria-valuetext',t+' tháng')
 slider.style.setProperty('--progress',100*slider.valueAsNumber/slider.max+'%')
 const v=val($('#calcPage input.money')),list=Array(t).fill(v)
 showNyResult('base',v?forecastNy(list,false):null)
 const enough=v>=ultraMinMonthly,longEnough=t>=ultraMinTerm,eligible=enough&&longEnough

 $('#baseValue').innerHTML=calcRateLabels(baseRate(t),t<6?null:dayNy(t)-179)+(t<6?'':`<b>${fmt(nyAdjusted)}%/năm</b>`)
 $('#rateAssumption').hidden=!eligible
 $('#calcQualified').hidden=!eligible
 $('#calcNy .rateToggle').textContent=eligible?'Chi tiết lãi suất':'Chi tiết lãi suất Như Ý'
 $('#calcLocked').hidden=eligible
 if(!eligible){
  const item=(ok,title,value)=>`<div class="calcCriterion ${ok?'met':''}">
   <span role="img" aria-label="${ok?'Đã đạt':'Chưa đạt'}">${svg(ok?'<circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7 12 3 3 7-7" stroke="white" stroke-width="2.4"/>':'<circle cx="12" cy="12" r="10"/>',18)}</span>
   <div><small>${title}</small>${value}</div></div>`
  $('#calcLocked').innerHTML=`<div class="calcLockTitle">${svg('<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3M12 15v2"/>',16)}Chưa đủ điều kiện</div>
   ${item(enough,'Góp mỗi tháng','Từ '+ultraMinText)}
   ${item(longEnough,'Kỳ hạn','Từ 13 tháng')}
   ${btn(enough?'Thử 13 tháng':longEnough?'Thử '+ultraMinText+'/tháng':'Thử mức tối thiểu','tryUltraMinimum()','')}`
  showNyResult('boost',null)
  return
 }
 const input=$('#calcRate')
 const rates=ultraRates(v,t,Number(input.dataset.reference))
 $('#rateCardSlot').parentElement.querySelector('b').textContent=ultraPercent(rates.early)+'/năm'
 // Keep the assumed 12-month reference constant when the amount or term changes.
 if(Number(input.dataset.margin)!==rates.margin){
  input.dataset.margin=rates.margin
  input.value=fmt(rates.later)
 }
 const raw=input.value.trim().replace(',','.'),rate=Number(raw)
 const error=!/^\d+(\.\d{1,2})?$/.test(raw)||rate>100||rate<rates.margin?'Nhập lãi suất từ '+fmt(rates.margin)+'% đến 100%/năm.':''
 input.setAttribute('aria-invalid',String(!!error))
 const inline=$('#rateEditSlot').contains(input)
 $('#calcError').textContent=inline?'':error
 $('#rateInlineError').textContent=inline?error:''
 if(!error){
  input.dataset.last=raw.replace('.',',')
  input.dataset.reference=(rate-rates.margin).toFixed(2)
 }
 $('#refLabel').textContent='lãi suất tiết kiệm 12 tháng giả định '+fmt(Number(input.dataset.reference))+'% + '+fmt(rates.margin)+'%'
 $('#rateLink').textContent=error?'Sửa lãi suất':fmt(rate)+'%/năm'
 $('#rateLink').setAttribute('aria-label','Chỉnh lãi suất Ultra giả định '+$('#rateLink').textContent)
 showNyResult('boost',error?null:forecastNy(list,true,Number(input.dataset.reference)))
}
