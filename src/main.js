function openPreviewProduct(id){
 if(usePageHistory && history.state?.calculator){
  history.replaceState(null,'',location.pathname+location.search)
 }
 reviewEdit=null
 returnNy=null
 ultra=false
 if(id===9)anTamProduct()
 else go(6)
}

if(usePageHistory && appCalc && location.hash==='#tinh-lai' && !history.state?.calculator){
 history.replaceState(null,'',location.pathname+location.search)
 history.pushState({calculator:true},'','#tinh-lai')
}
if(location.hash==='#tinh-lai' && (usePageHistory?history.state?.calculator:appCalc))renderCalculatorNy()
else exploreNy()
