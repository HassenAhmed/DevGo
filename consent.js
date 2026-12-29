/* DevGo ad consent: Monetag Vignette + In-Page Push.
   Europe (EEA/UK/CH, detected from the device time zone; unknown = treated as Europe):
   ads load only after the visitor accepts. Choice stored 180 days, changeable via the Cookies button.
   Outside Europe ads load as before. */
(function(){
'use strict';
var T={"en":["We use cookies and similar technologies to show ads through Monetag. Ads load only if you accept.","Accept","Decline","Privacy Policy","Cookies"],"ar":["نستخدم ملفات تعريف الارتباط وتقنيات مشابهة لعرض الإعلانات عبر Monetag. لا تُحمَّل الإعلانات إلا إذا وافقت.","قبول","رفض","سياسة الخصوصية","الكوكيز"],"es":["Usamos cookies y tecnologías similares para mostrar anuncios mediante Monetag. Los anuncios solo se cargan si aceptas.","Aceptar","Rechazar","Política de privacidad","Cookies"],"fr":["Nous utilisons des cookies et des technologies similaires pour afficher des publicités via Monetag. Les publicités ne se chargent que si vous acceptez.","Accepter","Refuser","Politique de confidentialité","Cookies"],"de":["Wir verwenden Cookies und ähnliche Technologien, um über Monetag Werbung anzuzeigen. Werbung wird nur geladen, wenn Sie zustimmen.","Zustimmen","Ablehnen","Datenschutzerklärung","Cookies"],"pt":["Usamos cookies e tecnologias semelhantes para exibir anúncios por meio da Monetag. Os anúncios só são carregados se você aceitar.","Aceitar","Recusar","Política de privacidade","Cookies"],"zh":["我们使用 Cookie 和类似技术通过 Monetag 展示广告。只有在您接受后才会加载广告。","接受","拒绝","隐私政策","Cookie"],"hi":["हम Monetag के माध्यम से विज्ञापन दिखाने के लिए कुकीज़ और समान तकनीकों का उपयोग करते हैं। विज्ञापन तभी लोड होते हैं जब आप स्वीकार करते हैं।","स्वीकार करें","अस्वीकार करें","गोपनीयता नीति","कुकीज़"],"ja":["Monetagによる広告表示のため、Cookieおよび類似技術を使用します。広告は同意した場合にのみ読み込まれます。","同意する","拒否する","プライバシーポリシー","Cookie"],"ko":["Monetag를 통해 광고를 표시하기 위해 쿠키 및 유사 기술을 사용합니다. 광고는 동의한 경우에만 로드됩니다.","동의","거부","개인정보 처리방침","쿠키"],"ru":["Мы используем файлы cookie и аналогичные технологии для показа рекламы через Monetag. Реклама загружается только с вашего согласия.","Принять","Отклонить","Политика конфиденциальности","Файлы cookie"],"tr":["Monetag üzerinden reklam göstermek için çerezler ve benzer teknolojiler kullanıyoruz. Reklamlar yalnızca kabul ederseniz yüklenir.","Kabul et","Reddet","Gizlilik Politikası","Çerezler"],"id":["Kami menggunakan cookie dan teknologi serupa untuk menampilkan iklan melalui Monetag. Iklan hanya dimuat jika Anda menerima.","Terima","Tolak","Kebijakan Privasi","Cookie"],"ur":["ہم Monetag کے ذریعے اشتہارات دکھانے کے لیے کوکیز اور ملتی جلتی ٹیکنالوجیز استعمال کرتے ہیں۔ اشتہارات صرف آپ کی رضامندی پر لوڈ ہوتے ہیں۔","قبول کریں","مسترد کریں","رازداری کی پالیسی","کوکیز"],"bn":["আমরা Monetag-এর মাধ্যমে বিজ্ঞাপন দেখাতে কুকি এবং অনুরূপ প্রযুক্তি ব্যবহার করি। আপনি গ্রহণ করলেই কেবল বিজ্ঞাপন লোড হয়।","গ্রহণ করুন","প্রত্যাখ্যান করুন","গোপনীয়তা নীতি","কুকি"],"it":["Utilizziamo cookie e tecnologie simili per mostrare annunci tramite Monetag. Gli annunci vengono caricati solo se accetti.","Accetta","Rifiuta","Informativa sulla privacy","Cookie"],"nl":["We gebruiken cookies en vergelijkbare technologieën om advertenties via Monetag te tonen. Advertenties worden alleen geladen als je accepteert.","Accepteren","Weigeren","Privacybeleid","Cookies"],"sv":["Vi använder cookies och liknande teknik för att visa annonser via Monetag. Annonser laddas bara om du accepterar.","Acceptera","Avvisa","Integritetspolicy","Cookies"],"pl":["Używamy plików cookie i podobnych technologii, aby wyświetlać reklamy za pośrednictwem Monetag. Reklamy ładują się tylko po wyrażeniu zgody.","Akceptuję","Odrzucam","Polityka prywatności","Pliki cookie"],"el":["Χρησιμοποιούμε cookies και παρόμοιες τεχνολογίες για την προβολή διαφημίσεων μέσω της Monetag. Οι διαφημίσεις φορτώνονται μόνο εάν αποδεχτείτε.","Αποδοχή","Απόρριψη","Πολιτική απορρήτου","Cookies"],"ro":["Folosim cookie-uri și tehnologii similare pentru a afișa reclame prin Monetag. Reclamele se încarcă doar dacă accepți.","Accept","Refuz","Politica de confidențialitate","Cookie-uri"],"cs":["Používáme soubory cookie a podobné technologie k zobrazování reklam prostřednictvím Monetag. Reklamy se načtou pouze, pokud je přijmete.","Přijmout","Odmítnout","Zásady ochrany osobních údajů","Cookies"],"vi":["Chúng tôi sử dụng cookie và các công nghệ tương tự để hiển thị quảng cáo qua Monetag. Quảng cáo chỉ tải khi bạn chấp nhận.","Chấp nhận","Từ chối","Chính sách quyền riêng tư","Cookie"],"th":["เราใช้คุกกี้และเทคโนโลยีที่คล้ายกันเพื่อแสดงโฆษณาผ่าน Monetag โฆษณาจะโหลดเฉพาะเมื่อคุณยอมรับเท่านั้น","ยอมรับ","ปฏิเสธ","นโยบายความเป็นส่วนตัว","คุกกี้"],"uk":["Ми використовуємо файли cookie та подібні технології для показу реклами через Monetag. Реклама завантажується лише за вашої згоди.","Прийняти","Відхилити","Політика конфіденційності","Файли cookie"],"fa":["ما از کوکی‌ها و فناوری‌های مشابه برای نمایش تبلیغات از طریق Monetag استفاده می‌کنیم. تبلیغات فقط در صورت پذیرش شما بارگذاری می‌شوند.","می‌پذیرم","رد می‌کنم","سیاست حریم خصوصی","کوکی‌ها"]};
var RTL={ar:1,ur:1,fa:1};
var KEY='devgo-ad-consent', MAXAGE=180*24*60*60*1000, adsLoaded=false, banner=null, cookiesBtn=null, msgText=null, privacyLink=null, acceptBtn=null, declineBtn=null;
function lang(){
  var l=(document.documentElement.lang||'en').toLowerCase().split('-')[0];
  if(l==='en'){try{var s=sessionStorage.getItem('devgo-lang-session')||localStorage.getItem('devgo-lang');if(s&&T[s])l=s;}catch(e){}}
  return T[l]?l:'en';
}
function inEurope(){
  var tz='';
  try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  if(!tz||tz==='UTC'||tz.indexOf('Etc/')===0)return true; /* unknown: fail closed, ask first */
  if(tz.indexOf('Europe/')===0)return true;
  return ['Atlantic/Faroe','Atlantic/Reykjavik','Atlantic/Azores','Atlantic/Madeira','Atlantic/Canary',
          'Asia/Nicosia','Asia/Famagusta','Indian/Mayotte','Indian/Reunion',
          'America/Cayenne','America/Miquelon'].indexOf(tz)>-1;
}
function stored(){
  try{var o=JSON.parse(localStorage.getItem(KEY)||'null');
    if(o&&(o.v==='granted'||o.v==='denied')&&Date.now()-o.t<MAXAGE)return o.v;}catch(e){}
  return null;
}
function save(v){try{localStorage.setItem(KEY,JSON.stringify({v:v,t:Date.now()}));}catch(e){}}
function loadAds(){
  if(adsLoaded)return;adsLoaded=true;
  [['12596058','https://n6wxm.com/vignette.min.js'],['12596055','https://nap5k.com/tag.min.js']].forEach(function(z){
    var s=document.createElement('script');s.dataset.zone=z[0];s.src=z[1];
    (document.body||document.documentElement).appendChild(s);
  });
}
function el(tag,css,text){var e=document.createElement(tag);if(css)e.style.cssText=css;if(text)e.textContent=text;return e;}
function render(){
  var l=lang(),t=T[l],dir=RTL[l]?'rtl':'ltr';
  if(banner){banner.dir=dir;banner.lang=l;
    if(msgText)msgText.nodeValue=t[0]+' ';
    if(privacyLink)privacyLink.textContent=t[3];
    if(acceptBtn)acceptBtn.textContent=t[1];
    if(declineBtn)declineBtn.textContent=t[2];}
  if(cookiesBtn){cookiesBtn.dir=dir;cookiesBtn.lang=l;cookiesBtn.textContent=t[4];}
}
function showCookiesBtn(){
  if(cookiesBtn){cookiesBtn.style.display='';render();return;}
  cookiesBtn=el('button','position:fixed;inset-inline-start:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;background:#1f1f1f;color:#fff;border:1px solid #8ab4f8;border-radius:999px;padding:8px 14px;font:600 13px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.35)');
  cookiesBtn.type='button';
  cookiesBtn.addEventListener('click',function(){cookiesBtn.style.display='none';showBanner();});
  document.body.appendChild(cookiesBtn);render();
}
function showBanner(){
  if(banner){banner.style.display='';render();return;}
  banner=el('div','position:fixed;inset-inline:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483001;max-width:560px;margin-inline:auto;background:#1f1f1f;color:#fff;border:1px solid #4a4a4a;border-radius:16px;padding:16px;font:400 14px/1.5 system-ui,sans-serif;box-shadow:0 8px 32px rgba(0,0,0,.45)');
  banner.setAttribute('role','region');banner.setAttribute('aria-label','Cookies');
  var msg=el('p','margin:0 0 12px');
  privacyLink=el('a','color:#8ab4f8;text-decoration:underline');privacyLink.href='/privacy.html';
  msgText=document.createTextNode('');msg.appendChild(msgText);msg.appendChild(privacyLink);
  var row=el('div','display:flex;gap:10px;flex-wrap:wrap');
  acceptBtn=el('button','flex:1;min-width:120px;background:#1774cf;color:#fff;border:1px solid #1774cf;border-radius:10px;padding:11px 16px;font:600 14px/1.2 system-ui,sans-serif;cursor:pointer');
  acceptBtn.type='button';acceptBtn.dataset.c='accept';
  declineBtn=el('button','flex:1;min-width:120px;background:transparent;color:#fff;border:1px solid #8ab4f8;border-radius:10px;padding:11px 16px;font:600 14px/1.2 system-ui,sans-serif;cursor:pointer');
  declineBtn.type='button';declineBtn.dataset.c='decline';
  acceptBtn.addEventListener('click',function(){save('granted');banner.style.display='none';loadAds();showCookiesBtn();});
  declineBtn.addEventListener('click',function(){
    save('denied');banner.style.display='none';showCookiesBtn();
    if(adsLoaded)location.reload(); /* ads already on this page: reload without them */
  });
  row.appendChild(acceptBtn);row.appendChild(declineBtn);
  banner.appendChild(msg);banner.appendChild(row);
  document.body.appendChild(banner);
  render();
}
function init(){
  if(!inEurope()){loadAds();return;}
  var c=stored();
  if(c==='granted'){loadAds();showCookiesBtn();}
  else if(c==='denied'){showCookiesBtn();}
  else showBanner();
  try{new MutationObserver(function(){render();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
