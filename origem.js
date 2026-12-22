// A mensagem do WhatsApp já sai dizendo de onde a pessoa veio. Não usa cookie e não manda nada para ninguém:
// a origem fica só na aba aberta. Link do story: ?de=story. Teste: testes-site/origem.py
(()=>{
  const NOMES=new Map([['story','story do Instagram'],['instagram','Instagram'],['google','Google']]);
  let de=new URLSearchParams(location.search).get('de'),veio='';
  try{veio=new URL(document.referrer).hostname}catch{}
  if(!NOMES.has(de))de=/(^|\.)instagram\.com$/.test(veio)||/Instagram/.test(navigator.userAgent)?'instagram':/(^|\.)google\.com(\.br)?$/.test(veio)?'google':'';
  try{
    const antes=sessionStorage.getItem('de');
    if(NOMES.has(antes)&&(!de||antes==='story'&&de==='instagram'))de=antes;
    if(de)sessionStorage.setItem('de',de);
  }catch{}
  if(!de)return;
  const frase=`Olá! Vim pelo ${NOMES.get(de)}`;
  for(const a of document.querySelectorAll('a[href^="https://wa.me/"]')){
    const u=new URL(a.href),t=u.searchParams.get('text')||'';
    if(!t.startsWith('Olá! '))continue;
    const resto=t.slice(5),novo=resto.startsWith('Vim pelo site e ')?`${frase} e ${resto.slice(16)}`:resto.startsWith('Vi ')?`${frase}, vi ${resto.slice(3)}`:`${frase}. ${resto}`;
    a.href=`${u.origin}${u.pathname}?text=${encodeURIComponent(novo)}`;
  }
})();
