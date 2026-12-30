const summitNy=`<svg aria-hidden="true" class="summitNy" viewBox="0 0 335 260">
<defs>
<linearGradient id="dawnNy" x2=".45" y2=".8"><stop stop-color="#55bffa"/><stop offset=".45" stop-color="#bddcf0"/><stop offset=".73" stop-color="#ffded1"/><stop offset="1" stop-color="#ffdb93"/></linearGradient>
<linearGradient id="peakNy" x2=".2" y2="1"><stop stop-color="#f48455"/><stop offset=".38" stop-color="#164760"/><stop offset="1" stop-color="#081926"/></linearGradient>
<linearGradient id="coinNy"><stop stop-color="#7b453c"/><stop offset="1" stop-color="#ffca8c"/></linearGradient>
<g id="goldNy"><ellipse cx="-4" rx="14" ry="26" fill="url(#coinNy)"/><ellipse rx="13" ry="26" fill="#fffedc"/><text x="-7" y="7" fill="#ffe8b8" font-size="21" font-weight="700">$</text></g>
</defs>
<rect width="335" height="260" fill="url(#dawnNy)"/>
<g fill="#fff" opacity=".15"><circle cx="194" cy="34" r="70"/><circle cx="194" cy="34" r="48"/><path d="M0 55V43q14-1 17 5 11-27 35 1l31 6Z"/></g>
<circle cx="194" cy="34" r="22" fill="#fffee0"/>
<path fill="#fff9ea" d="M0 75q33-6 32 26 4-11 14-4 31-18 41 19 37-8 48 32H0Z"/>
<path fill="#ffd9ab" d="M335 91q-18-11-34 12-30-4-31 23h-41v30h106Z"/>
<path fill="#df4737" d="M199 28h-14l5 4-5 3h14Z"/><path stroke="#614d49" d="M199 28v19"/>
<path fill="#c79278" d="M61 153l35-37-2 10 28-32 11 42 19 14Z"/><path fill="#fff1be" d="M122 94l1 18-17 24 39 4Z"/>
<path fill="url(#peakNy)" d="M33 225l95-95 14-24 13-8 6-19 11-10 10-4 17-25 6 35 47 79 76 106H0Z"/>
<path fill="#ffdc9e" d="M199 40v39l7 8-10 48 20-19 33 11Z"/>
<path fill="#0f3145" d="M151 99l-3 31 13-16 13 5 6-13 25-19-8 47-33 55-64-27Z"/>
<use href="#goldNy" transform="translate(99 81) rotate(-39) scale(.5)"/><use href="#goldNy" transform="translate(140 34) rotate(24) scale(.3 .36)"/><use href="#goldNy" transform="translate(248 119) rotate(-29)"/>
</svg>`
function savingArtNy(i){
 const coin='<circle r="9" fill="#ffcb32"/><path d="M3-3H-1a1.6 1.6 0 0 0 0 3h2a1.6 1.6 0 1 1 0 3h-4M0-5v2m0 6v2" stroke="#be7711"/>'
 const drawings=[
 `<path fill="#b8d8ce" d="M31 19h2v12h-2z"/>
 <path fill="#ffd647" d="M4.5 25.5C12-3 52-3 59.5 25.5Q53 21 45 25.5Q32 20 19 25.5Q12 21 4.5 25.5Z"/>
 <path fill="#f4b72d" stroke="none" d="M35 5Q53 8 58 24L51 22Q45 9 35 5"/>
 <path d="M19 25.5Q22 10 32 4Q42 10 45 25.5M17 44q-7 0-5-4c2-3 5 6-1 3"/>
 <path fill="#c8e5d4" d="M21 50v8q0 2 2 2h2q2 0 2-2v-6m11 0v6q0 2 2 2h2q2 0 2-2v-7l2-1v8h-2"/>
 <path fill="#fff5bf" d="M38 31l7-4-.6 9Z"/>
 <circle cx="32" cy="43" r="15" fill="url(#mint1)"/>
 <path d="M26 34q4-3 9-2" stroke-width="1.7"/>
 <circle cx="41" cy="38" r="1" fill="#262626" stroke="none"/>
 <rect x="45.5" y="39.5" width="6.5" height="8.5" rx="2" fill="#b3dbcb"/><path d="M49 42.5V45"/>`,
 `<rect x="9" y="14" width="46" height="30" rx="6" fill="url(#mint2)"/><path d="M32 20h16m-12 4h12m-9 4h9"/><path d="M18 45v13l4-3 4 3V45" fill="#79968c" stroke="none"/><g transform="translate(22 39)">${coin}</g>`,
 `<rect x="17" y="19" width="37" height="47" rx="3" fill="#94aea4"/><rect x="23" y="11" width="24" height="32" rx="3" fill="#ffcf43"/><text x="31" y="29" font-size="14" stroke="none" fill="#b57819">$</text><path d="M17 29l19 8 18-8v38H17Z" fill="url(#mint3)"/>${[0,1,2,3].map(j=>'<rect fill="#ffcb32" x="'+(5+j%2*3)+'" y="'+(59-j*5)+'" width="23" height="5" rx="1"/>').join('')}`,
 `<clipPath id="jarNy"><path d="M17 14Q6 22 10 54Q12 66 43 64Q56 62 52 29L45 14Z"/></clipPath><path d="M17 14Q6 22 10 54Q12 66 43 64Q56 62 52 29L45 14Z" fill="url(#mint4)"/><ellipse cx="31" cy="14" rx="15" ry="5" fill="#a8c3ba"/><g clip-path="url(#jarNy)">${[[29,42],[53,41],[10,54],[23,65],[43,63]].map(([x,y])=>'<g transform="translate('+x+' '+y+')">'+coin+'</g>').join('')}</g><path d="M15 32v11"/>`]
 return `<svg class="artNy" aria-hidden="true" viewBox="0 0 64 64"><defs><linearGradient id="mint${i}" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#fff9dc"/><stop offset="1" stop-color="#bedbd2"/></linearGradient></defs><g stroke="#262626" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" fill="none">${drawings[i-1]}</g></svg>`
}
function anFee(m){return Math.round(m*12*129/10000/10000)*10000}
const anMinMonthly=5*M
const anMinTarget=anMinMonthly*24-2*anFee(anMinMonthly)
const savingOptions=[
 ['Tích luỹ Như Ý','Gửi tiết kiệm để vun đắp mục tiêu','Góp linh hoạt theo khả năng hoặc cam kết góp mỗi tháng với Như Ý Ultra.','100,000','6 - 18 tháng','8,0'],
 ['Tích luỹ An Tâm','An tâm tích luỹ dù công việc biến động','Nếu bạn muốn bảo vệ kế hoạch tích luỹ trước những gián đoạn khi công việc gặp biến động.',vndNumber(anMinMonthly),'24 - 60 tháng','8,0'],
 ['Chứng chỉ tiền gửi Bảo Lộc','Sinh lời tối ưu theo số ngày sở hữu','Nếu bạn có khoản tiền lớn, chưa xác định thời hạn, muốn có thể sử dụng khi cần','50,000,000','1 ngày - 3 tháng'],
 ['Tiền gửi Phát Lộc Online','Yên tâm cất giữ tiền với lãi suất cố định','Nếu bạn muốn giữ tiền cố định, không dùng đến trong một thời gian cụ thể','1,000,000','6 - 12 tháng'],
 ['Tiền gửi Rút gốc linh hoạt','Rút từng phần, không cần tất toán','Nếu bạn muốn có thể rút một phần gốc mà không ảnh hưởng đến số tiền còn lại','5,000,000','6 - 12 tháng']
]
const savedAn=[]
function savingsAccounts(){
 sheet('Tài khoản tiết kiệm',saved.length||savedAn.length?saved.map((g,i)=>btn(esc(g.name)+' · '+money(g.paid),'a=saved['+i+'];legacy(11)','line')).join('')+savedAn.map((d,i)=>btn('Tích luỹ An Tâm · '+money(anQuote(d,d.term).m)+'/tháng','anDraft=savedAn['+i+'];anPlan(9)','line')).join(''):'<p>Bạn chưa có tài khoản tiết kiệm trong bản thử.</p>')
}
function selectSavingTab(tab){
 const tabs=tab.parentElement
 for(const item of tabs.children){
  const active=item===tab
  item.setAttribute('aria-selected',String(active))
  item.tabIndex=active?0:-1
  tabs.parentElement.querySelector('#'+item.getAttribute('aria-controls')).hidden=!active
 }
 tab.focus({preventScroll:true})
}
function exploreNy(){
 page=5
 const cards=savingOptions.map(([name,title,description,min,term,rate='7,5'],i)=>{
 const copy=`<span class="savingCopy">${name}<b>${title}</b><em>${description}</em></span><span class="savingFacts"><span>Lên tới<b>${rate}%/ năm</b></span><span>Gửi từ<b>VND ${min}</b></span><span>Phù hợp nhất<b>${term}</b></span></span>`
 const action=i===1?'anTamProduct()':i===0?'ultra=false;go(6)':`sheet(savingOptions[${i}][0],'<p>Sản phẩm này chưa có trong bản thử.</p>')`
 if(i!==0&&i!==2)return btn(savingArtNy(i)+'<span class="arrowNy">'+svg('<path d="M3 12h18m-7-7 7 7-7 7"/>',20)+'</span>'+copy,action,'savingNy')
 const art=i===2?'<span class="baoArt" aria-hidden="true"><em></em><em></em><em></em><em></em><i></i><b>$</b></span>':summitNy
 return btn(art+`<span class="pickNy">Khuyến nghị <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path fill="white" d="M8 0l2 1.4 2.5.2.9 2.3 2 1.5-.5 2.6.5 2.6-2 1.5-.9 2.3-2.5.2L8 16l-2-1.4-2.5-.2-.9-2.3-2-1.5.5-2.6-.5-2.6 2-1.5.9-2.3L6 1.4Z"/><path d="m4.5 8 2.3 2.3L11.6 5.6" fill="none" stroke="#087fff" stroke-width="1.5"/></svg></span><span class="glassNy"><span class="discoverNy">Khám phá</span>${copy}</span>`,action,'savingNy highlightNy'+(i===2?' baoLoc':''))
 })
 const groups=[['Tiết kiệm truyền thống',cards.slice(2)],['Tiết kiệm gửi góp',cards.slice(0,2)]]
 const tabs=groups.map(([label],i)=>`<button role="tab" id="savingTab${i}" aria-controls="savingPanel${i}" aria-selected="${i===0}" tabindex="${-i}" onclick="selectSavingTab(this)">${label}</button>`).join('')
 const panels=groups.map(([,items],i)=>`<div id="savingPanel${i}" role="tabpanel" aria-labelledby="savingTab${i}" ${i?'hidden':''}>${items.join('')}</div>`).join('')
 screen('',`<section class="exploreNy"><h1>Khám phá sản phẩm tiết kiệm</h1><div class="savingTabs" role="tablist" aria-label="Cách gửi tiền">${tabs}</div>${panels}</section>`,'','menu()')
 main.querySelector('.savingTabs').onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  const tabs=e.currentTarget.children
  selectSavingTab(e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:e.target===tabs[0]?tabs[1]:tabs[0])
 }
 $('header').style.background='transparent'
 $('header button:last-child').outerHTML=btn('Xem các tài khoản tiết kiệm','savingsAccounts()','accountsNy')
}
