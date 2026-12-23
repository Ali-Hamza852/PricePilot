if(location.search==="?popup"){
 document.body.replaceChildren(document.getElementById("root"))
 document.getElementById("root").style.borderRadius="0"
}
if(location.hash || location.search){
 const params=new URLSearchParams(location.hash.slice(1))
 if(params.has("access_token"))document.documentElement.dataset.confirmation="Email verified. Sign in to continue."
 if(params.has("error"))document.documentElement.dataset.confirmation="That link could not be verified. Please request a new confirmation."
 history.replaceState(null,"",location.pathname)
}
window.pricePilotWeb={tabs:{query:async()=>[]},storage:{local:{
get:async()=>({items:JSON.parse(localStorage.getItem('pp.items')||'[]')}),
set:async value=>localStorage.setItem('pp.items',JSON.stringify(value.items))
}},notifications:{create:async()=>{}}};
