/* ibprom.com: automatic language, no button (2026-12-29).
   The English address shows visitors whose browser puts French ahead of English
   the French twin declared in <link hreflang>. ?lang=en or ?lang=fr overrides it
   and is remembered (localStorage ib_lang).
   No loop: French pages only move on an explicit ?lang=en, which is carried along
   and wins on the English page. Search engines browse in English, so both
   versions stay reachable and indexed. */
(function(){
  try{
    var fr=(document.documentElement.lang||"en").slice(0,2)==="fr";
    var q=(location.search.match(/[?&]lang=(en|fr)\b/)||[])[1],want=q;
    if(q){try{localStorage.setItem("ib_lang",q);}catch(e){}}
    if(!want){
      if(fr)return;
      try{want=localStorage.getItem("ib_lang");}catch(e){}
      if(want!=="en"&&want!=="fr"){
        want="en";
        var L=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||"en"];
        for(var i=0;i<L.length;i++){var c=String(L[i]).toLowerCase().slice(0,2);if(c==="en"||c==="fr"){want=c;break;}}
      }
    }
    if((want==="fr")===fr)return;
    var l=document.querySelector('link[rel="alternate"][hreflang^="'+want+'"]');
    if(!l)return;
    var p=new URL(l.href).pathname;
    if(p===location.pathname)return;
    location.replace(p+location.search+location.hash);
  }catch(e){}
})();
