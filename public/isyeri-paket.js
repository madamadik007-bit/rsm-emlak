function leasePaymentText(d){
 if(d.paymentMode==='full')return 'Yıllık kira bedeli '+(d._annualWords||'')+' sözleşmenin imzalanması sırasında peşin olarak tahsil edilmiştir.';
 if(d.paymentMode==='partial')return 'Yıllık kira bedeli '+(d._annualWords||'')+' tutarının '+(d._upfrontWords||'')+' kısmı sözleşmenin imzalanması sırasında peşin olarak tahsil edilmiştir. Kalan '+(d._balanceWords||'')+' kira borcu '+(d._balanceDate||'')+' tarihinde ödenecektir.';
 return 'Aylık kira bedeli, her ayın '+(d.paymentDay||'...')+'. günü kiraya verenin bildirdiği banka hesabına yatırılacaktır.';
}
const BUSINESS_LEASE_ARTICLES = [
 "Kullanım Amacı: Kiracı, kiralananı yalnızca yukarıda belirtilen faaliyet için kullanır; kiraya verenin yazılı izni olmadan faaliyet konusunu veya kullanım amacını değiştiremez.",
 "Özenle Kullanım ve Komşuluk Hukuku: Kiracı, kiralananı ve ortak alanları özenle kullanır; diğer kullanıcılara ve komşulara saygı gösterir, gürültü, koku, atık ve benzeri etkilerden doğan zararlardan TBK m. 316 uyarınca sorumludur.",
 "Devir ve Alt Kiralama: Kiraya verenin yazılı izni olmadan kiralanan devredilemez, alt kiraya verilemez veya üçüncü kişilere kullandırılamaz (TBK m. 322-323).",
 "Tadilat: Kiraya verenin yazılı izni olmadan esaslı tadilat yapılamaz. Kiracı, izinli tadilatta mevzuata uygun proje ve ruhsatları kendi gideriyle alır. İzinsiz değişikliklerden doğan zarar kiracıya aittir (TBK m. 321).",
 "Aidat ve Yan Giderler: Elektrik, su, doğalgaz, internet, güvenlik, temizlik ve kullanıma bağlı olağan aidat ve işletme giderleri kiracıya aittir. Kanunen kiraya verene ait giderler (emlak vergisi, DASK, bina yapısal giderleri vb.) saklıdır.",
 "Bakım ve Arıza Bildirimi: Kiracı olağan temizlik ve küçük bakım işlerini yapar; önemli arıza ve ayıpları gecikmeden kiraya verene bildirir (TBK m. 317-318).",
 "Teslim ve İade: Kiracı, kiralananı olağan kullanım kaynaklı yıpranma dışında teslim aldığı durumda iade eder; demirbaş eksiklerini ve sorumlu olduğu zararları karşılar (TBK m. 334).",
 "Gösterim: Kiracı, satış veya yeniden kiralama için makul süre önceden haber verilmesi ve iş saatleri içinde olması şartıyla gösterime izin verir (TBK m. 319).",
 "Ortak Alanlar: Kiracı ortak alanları yönetim planına uygun kullanır; diğer kullanıcıların haklarını ihlal etmez.",
 "Uygulanacak Hukuk: Bu sözleşmede düzenlenmeyen hususlarda 6098 sayılı TBK ve ilgili mevzuat uygulanır.",
 "Kira ve Ödeme: Aylık kira bedeli yukarıda belirtilen tutardır ve her ayın belirlenen gününde kiraya verenin IBAN numaralı hesabına yatırılır. Ödeme dekontu açıklamasına iş yeri adresi yazılır.",
 "KDV, Stopaj ve Vergi Yükümlülükleri: Taraflarca kararlaştırılan aylık kira bedeli net tutardır. Kiralanan taşınmazın iş yeri olarak kullanılmasından doğan veya mevzuat gereği tahakkuk edecek her türlü gelir vergisi stopajı, KDV, damga vergisi ve benzeri mali yükümlülükler münhasıran kiracıya aittir; kiraya verenin bu kalemlerden dolayı herhangi bir ödeme veya kesinti sorumluluğu bulunmamaktadır. Stopaj kesintisi yapılması gereken hâllerde kiracı, kesinti tutarını net kira bedeline ekleyerek brüt tutar üzerinden ilgili vergi dairesine beyan edip ödemek ve ödeme belgesini kiraya verene sunmakla yükümlüdür. Kiraya verenin eline her ay kesintisiz olarak yukarıda yazılı net kira bedeli geçecektir.",
 "Kira Artışı: Yenilenen kira dönemlerinde artış, TBK m. 344 ve yürürlükteki emredici sınırlara göre yapılır.",
 "Depozito: Kiracı, yukarıda belirtilen depozitoyu kira başlangıcında öder. Depozito, banka hesabına yatırılır ve TBK m. 342 gereği üç aylık kira bedelini aşamaz. Kira sonunda zarar ve borç yoksa faiziyle iade edilir.",
 "Bono: Taraflarca teminat olarak bono düzenlenecekse bono tutarı, depozito ile birlikte TBK m. 342 sınırını (üç aylık kira) aşamaz. Aynı borç için mükerrer tahsilat yapılamaz. Bono, kira sözleşmesine bağlı teminat niteliğindedir.",
 "Müteselsil Kefalet: Kefil, kanuni şekil şartları yerine getirilmek kaydıyla, kefil kısmında kendi el yazısıyla belirttiği azami tutara kadar müteselsil kefil olur (TBK m. 583-586). Kefilin evli olması halinde eşinin yazılı rızası alınır (TBK m. 584).",
 "Erken Tahliye: Kiracı erken tahliyede, TBK m. 325 uyarınca yeniden kiralama için gereken makul süreye ilişkin kira borçlarından en fazla üç aylık kira bedeliyle sorumludur. Kanuni indirim ve mahsuplar saklıdır.",
 "Abonelik ve Zararlar: Kiracı, kullanım dönemine ait abonelik ve tüketim borçlarından, kusuruyla verdiği zararlardan sorumludur. Kiracı, teslimde abonelikleri kendi adına alır ve tahliyede kapatır.",
 "Ruhsat ve Faaliyet İzinleri: İşyeri açma ve çalışma ruhsatı, vergi kaydı ve faaliyetle ilgili tüm izin ve belgeleri almak kiracının sorumluluğundadır. Faaliyetin yasaya aykırılığından veya ruhsat eksikliğinden doğan idari yaptırım ve zararlar kiracıya aittir. Kiraya veren, yapı kullanma izni bakımından gerekli belgeleri talep halinde verir.",
 "Tabela ve Cephe: Tabela, reklam ve cephe uygulamaları yönetim planı, belediye mevzuatı ve kiraya verenin yazılı iznine tabidir. Tahliyede kiracı bunları söker ve cepheyi eski haline getirir.",
 "Sigorta: Kiracı, işletmesine ait mal, stok ve sorumluluk risklerini kendi gideriyle sigortalatmayı kabul eder. Kiraya veren, DASK ve bina sigortasından sorumludur.",
 "Temerrüt: Kira veya yan giderlerin ödenmemesinde TBK m. 315 uyarınca en az 30 gün süreli yazılı ihtar verilir. Kiraya verenin kanuni hakları saklıdır.",
 "Uzama ve Fesih: Kira süresi sonunda taraflar sözleşmeyi feshetmezse sözleşme aynı koşullarla bir yıl uzar. Kiraya verenin uzama süresine ilişkin fesih ve ihtiyaç hakları TBK m. 347 ve m. 350 hükümlerine tabidir.",
 "Kişisel Veriler: Tarafların kişisel verileri yalnızca sözleşmenin kurulması ve yürütülmesi amacıyla mevzuata uygun işlenir.",
 "Bildirim: Adres değişikliği yazılı bildirilmedikçe sözleşmedeki adres esas alınır. Kanuni tebligat usulleri saklıdır.",
 "Deliller: Hukuka uygun belge, kayıt ve yazışmalar genel ispat kuralları çerçevesinde değerlendirilir.",
 "Mücbir Sebep: Mücbir sebep hâllerinde tarafların hak ve yükümlülükleri ilgili mevzuata tabidir.",
 "Tahliye Taahhüdü: Kiralananın tesliminden sonra usulüne uygun verilen yazılı tahliye taahhüdüne TBK m. 352/1 uygulanır. Taahhüt, teslimden önce imzalanamaz.",
 "Anahtar ve Hasar Tespiti: Anahtar teslimi, sayaç endeksleri, demirbaşlar ve varsa hasarlar taraflarca imzalanan teslim tutanağıyla belirlenir (TBK m. 334-335).",
 "Sözleşmenin Bütünlüğü: Herhangi bir hükmün geçersizliği diğer hükümleri etkilemez. Değişiklikler yazılı olarak yapılır.",
 "Yetki: Uyuşmazlıklarda kanunen görevli ve yetkili mahkeme ve icra dairelerine başvurulur.",
 "Yürürlük ve Nüshalar: Sözleşme taraflarca imzalanarak yürürlüğe girer; kiraya veren, kiracı ve kefil için üç nüsha düzenlenir."
];

function renderBusinessLease({output,d,property,landlord,tenant,guarantors,note,aval,rent,deposit,packDate,textWords,money,words,escape}){
 const company=d.businessTenantType==='company';
 const variant=company?'Şirket':'Şahıs';
 const address=[property.city,property.district,property.address].filter(Boolean).join(' / ');
 const blank='____________________';
 const fields=(...values)=>values.map(value=>value||blank).join(' / ');
 const rowText=value=>escape(value||blank);
 const signature=(role,name,detail)=>'<div class="business-signature"><strong>'+escape(role)+'</strong><div>'+rowText(name)+'</div>'+
  (detail?'<div>'+escape(detail)+'</div>':'')+'<div>İmza '+blank+'</div></div>';
 const tenantSignature=company?
  '<div class="business-signature"><strong>Şirket adına yetkili</strong><div>Ad soyad '+blank+'</div><div class="business-stamp">Yetkili imzası / şirket kaşesi</div></div>':
  signature('Kiracı',tenant.name,'T.C. '+(tenant.tc||blank));
 const landlordSignature=signature('Kiraya veren',landlord.name,'T.C. '+(landlord.tc||blank));
 const leaseSignatures='<div class="business-signatures">'+guarantors.map(g=>signature('Müteselsil kefil',g.name,'T.C. '+(g.tc||blank))).join('')+
  tenantSignature+landlordSignature+'</div>';

 output.replaceChildren();
 output.classList.remove('hidden');
 output.classList.add('packet-output');
 let body;
 const pages=[];
 function nextPage(section,signatures=''){
  const page=document.createElement('article');
  page.className='packet-page business-sheet';
  page.innerHTML='<div class="packet-body"></div>'+signatures+'<footer class="business-page-number"></footer>';
  page.dataset.section=section;
  output.append(page);
  pages.push(page);
  body=page.firstElementChild;
 }
 function append(section,blocks,signatures=''){
  nextPage(section,signatures);
  for(const html of blocks){
   const block=document.createElement('div');
   block.innerHTML=html;
   body.append(block);
   if(body.scrollHeight>body.clientHeight+2&&body.childElementCount>1){
    nextPage(section,signatures);
    body.append(block);
   }
   if(body.scrollHeight>body.clientHeight+2)throw new Error('Bir '+section+' bölümü sayfaya sığmıyor. Çok uzun bir alanı kontrol edin.');
  }
 }
 const heading=(text)=>'<h2>'+escape(text)+'</h2>';
 const paragraph=(text)=>'<p>'+escape(text)+'</p>';
 const tableRow=(label,value)=>'<div class="business-field"><strong>'+escape(label)+'</strong><span>'+rowText(value)+'</span></div>';

 const tenantRows=company?[
  ['Kiracı · Şirket unvanı',tenant.name],
  ['Şirket tebligat adresi',tenant.address||'______________________________________________________']
 ]:[
  ['Kiracı · Ad soyad / T.C. / Telefon',fields(tenant.name,tenant.tc,tenant.phone)],
  ['Kiracının ikametgâh ve tebligat adresi',tenant.address],
 ];
 const duration=Number(d.businessYears||1);
 const end=new Date(d.start+'T00:00:00Z');
 end.setUTCFullYear(end.getUTCFullYear()+duration);
 end.setUTCDate(end.getUTCDate()-1);
 const dask=d.contractDask||property.dask;
 const rows=[
  ['İmzalanma tarihi / Cinsi',packDate(d.contractDate)+' / Çatılı iş yeri'],
  ['Kiraya veren · Ad soyad / T.C. / Telefon',fields(landlord.name,landlord.tc,landlord.phone)],
  ['Kiraya verenin tebligat adresi',landlord.address],...tenantRows,
  ['Kiralananın açık adresi',address],['Kullanım amacı ve faaliyet konusu',d.activity],
  ['Aylık kira bedeli',textWords(rent)],
  ['Kira başlangıç tarihi',packDate(d.start)],
  ['Kira ödeme koşulu',leasePaymentText({...d,_annualWords:textWords(rent*12),_upfrontWords:textWords(d.upfrontPaid||0),_balanceWords:textWords(d.balanceAmount||0),_balanceDate:packDate(d.balanceDueDate)})+(d.iban?' · IBAN: '+d.iban:'')],
  ...(d.paymentMode==='full'||d.paymentMode==='partial'?[['İmza sırasında peşin tahsil edilen',textWords(d.upfrontPaid)]]:[]),
  ...(d.paymentMode==='partial'?[['İleri tarihte ödenecek bakiye',textWords(d.balanceAmount)],['Bakiye ödeme tarihi',packDate(d.balanceDueDate)]]:[]),
  ['Kira artış oranı','TÜFE 12 aylık ortalamalara göre değişim oranı (TBK m. 344)'],
  ['Kira süresi',packDate(d.start)+' – '+packDate(end.toISOString().slice(0,10))+' ('+duration+' yıl)'],
  ...(dask?[['DASK poliçe no',dask]]:[]),
  ['Teslim edilen demirbaşlar','EK-1 Demirbaş ve Sayaç Teslim Tutanağı']
 ];

 const articles=BUSINESS_LEASE_ARTICLES.slice();
 articles[10]='Kira ve Ödeme: '+leasePaymentText({...d,_annualWords:textWords(rent*12),_upfrontWords:textWords(d.upfrontPaid||0),_balanceWords:textWords(d.balanceAmount||0),_balanceDate:packDate(d.balanceDueDate)})+(d.iban?' Ödemeler '+d.iban+' IBAN numaralı hesaba yapılacaktır.':'')+' Yedi bin Türk Lirasını aşan tüm ödemeler banka, PTT veya ödeme kuruluşu aracılığıyla yapılır; elden nakit ödeme yapılmaz ve ödeme dekontu saklanır.';
 articles[2]+=' İş yeri kiralarında kiraya veren, haklı sebep olmadıkça kira ilişkisinin devrine rıza vermekten kaçınamaz (TBK m. 323).';
 articles[11]='KDV, Stopaj ve Vergi Yükümlülükleri: Taraflarca kararlaştırılan aylık kira bedeli net tutardır. Mevzuat gereği kesilmesi gereken gelir vergisi stopajı kiracı tarafından brüt tutar üzerinden hesaplanıp kesilir, ilgili vergi dairesine beyan edilip ödenir ve ödeme belgesi kiraya verene sunulur; kiraya verenin eline her ay kesintisiz olarak yukarıda yazılı net kira bedeli geçer. Kiraya veren KDV mükellefi ise KDV net kira bedeline ilave edilir ve kiracı tarafından ödenir. Damga vergisi taraflarca yarı yarıya karşılanır.';
 articles[12]='Kira Artışı: Yenilenen kira dönemlerinde artış, bir önceki kira yılına ait 12 aylık TÜFE ortalaması oranını geçemez (TBK m. 344 ve yürürlükteki emredici sınırlar).';
 articles[13]=deposit>0
  ?'Nakit Depozito: Taraflar, '+money(deposit)+' tutarında nakit depozito kararlaştırmıştır. Nakit depozito, teminat senediyle birlikte toplam üç aylık kira bedeli sınırını aşamaz. Güvencenin yatırılması, saklanması ve iadesinde TBK m. 342 hükümleri uygulanır.'
  :'Nakit Depozito: Taraflarca nakit depozito kararlaştırılmamıştır.';
 articles[14]=note
  ?'Teminat Senedi (Bono): Taraflar, '+money(note.amount)+' bedelli teminat senedi (bono) düzenlenmesini kararlaştırmıştır. Senet kira, tüketim ve zarar borçlarının güvencesi olup yalnızca bu amaçla; yazılı ihtar yapıldıktan ve borç doğduktan sonra, borç tutarını aşmayacak şekilde kullanılabilir. Senet bianko olarak imzalanamaz; borç yoksa tahliye ve teslim tutanağından sonra 15 gün içinde kiracıya iade edilir. Nakit depozito ile birlikte toplam güvence üç aylık kira bedelini aşamaz. Aynı borç için mükerrer tahsilat yapılamaz. Güvenceye ilişkin işlemlerde TBK m. 342 hükümleri saklıdır.'
  :'Teminat Senedi (Bono): Taraflarca teminat senedi kararlaştırılmamıştır.';
 articles[15]='Müteselsil Kefalet: Seçilen kefil, kanuni şekil şartları yerine getirildiğinde kendi el yazısıyla yazdığı azami tutara kadar müteselsil kefil olur. Kefalet tarihi ve müteselsil kefalet beyanı da kefilin el yazısıyla yazılır. Kanunen gerektiğinde eşin yazılı rızası alınır (TBK m. 583–586).'+
  (company?' Şirket adına temsil imzası kişisel kefalet oluşturmaz. Şahsen kefil olmayı kabul eden ortak veya yetkili, kefalet bölümünü kendi adına ayrıca imzalar.':'');
 articles[16]='Erken Tahliye: Kiracı erken tahliyede, TBK m. 325 uyarınca yeniden kiralama için gereken makul süreye ilişkin kira borçlarından en fazla üç aylık kira bedeliyle sorumludur. Fiilen kullanılan süreye ait kira bedeli ve kiracının sorumlu olduğu tutarlar düşüldükten sonra, kullanılmayan döneme ait peşin ödenmiş kira bedeli kiracıya iade edilir; tahsil edilmemiş senet iade edilir veya kısmen iptal edilir. Kanuni indirim ve mahsuplar saklıdır.';
 articles[20]='Sigorta: Kiracı, işletmesine ait mal, stok ve sorumluluk risklerini kendi gideriyle sigortalatmayı kabul eder. Kiralananda bulunan tavan vinci gibi ekipmanın bakımı, periyodik muayenesi ve güvenli kullanımı kiracıya aittir; muayene belgeleri kiraya verene sunulur. Kiraya veren, DASK ve bina sigortasından sorumludur.';
 articles[21]='Temerrüt: Kira veya yan giderlerin ödenmemesinde TBK m. 315 uyarınca en az 30 gün süreli yazılı ihtar verilir; verilen sürede ödeme yapılmazsa sözleşme feshedilebilir. İhtarsız tahliye öngörülmemiştir. Kiraya verenin kanuni hakları saklıdır.';
 articles[22]='Uzama ve Fesih: Kiracı, belirli sürenin bitiminden en az 15 gün önce yazılı bildirimde bulunmadıkça sözleşme aynı koşullarla bir yıl uzar. Kiraya veren, yalnız sözleşme süresinin bitimine dayanarak sözleşmeyi sona erdiremez. TBK m. 347, 348 ve 350 hükümleri saklıdır.';
 articles[31]='Yürürlük ve Nüshalar: Sözleşme taraflarca imzalanarak yürürlüğe girer. Kiraya veren, kiracı ve varsa her kefil için birer nüsha düzenlenir.';
 if(company)articles.splice(16,0,'Temsil ve Yetki: Şirket adına imza atan kişi temsil yetkisini beyan eder. Kiracı, geçerli imza sirkülerini veya yetkiyi gösteren belgeyi kiraya verene sunar. Yetkisiz temsil hâlinde TBK m. 46 ve 47 uygulanır.');
  if(d.extra&&d.extra.trim())articles.push('Ek Özel Şartlar: '+d.extra.trim());
 const numbered=articles.map((article,i)=>paragraph('Madde '+(i+1)+' - '+article));
 const surety=guarantors.map(g=>[
  heading('KEFALET BEYANI · '+g.name),
  paragraph('T.C.: '+(g.tc||blank)+' · Telefon: '+(g.phone||blank)+' · Tebligat adresi: '+(g.address||blank)),
  ...(Number(d.guaranteeAmount)>0?[paragraph('El yazısında esas alınacak azami tutar: '+textWords(Number(d.guaranteeAmount)))]:[]),
  paragraph('Azami sorumluluk tutarını, fiilen imzaladığınız kefalet tarihini ve “Müteselsil kefil olmayı kabul ediyorum.” beyanını kendi el yazınızla yazınız.'),
  '<div class="business-handwriting" aria-hidden="true"></div>',
  paragraph('Kefalet imza tarihi (el yazısıyla): ____ / ____ / 20____'),
  paragraph('Kefilin imzası: '+blank),
  paragraph('Kanunen gerektiğinde eş rızası: Eşimin bu sözleşmeye şahsen kefil olmasına rıza gösteriyorum.'),
  paragraph('Ad soyad: '+blank+' · T.C.: '+blank+' · Tarih: ____ / ____ / 20____ · İmza: '+blank)
 ].join(''));
 append('Sözleşme',[
  '<h1>İŞ YERİ (ÇATILI İŞ YERİ) KİRA SÖZLEŞMESİ</h1>'+paragraph('Kiracı türü: '+variant),
  ...rows.map(([label,value])=>tableRow(label,value)),
  heading('GENEL ŞARTLAR')+numbered[0],...numbered.slice(1,10),
  heading('ÖZEL ŞARTLAR')+numbered[10],...numbered.slice(11),...surety
 ],leaseSignatures);

 appendLeaseAttachments({
  drawing:createLeaseSheets(output),address,landlord,tenant,company,business:true,
  fixtureList:d.fixtures,deliveryDate:packDate(d.contractDate),
  meters:[d.electricMeter,d.waterMeter,d.gasMeter],
  note:note?{...note,date:packDate(note.date)}:null,aval,money,words
 });

 if(d.paymentMode==='partial'&&Number(d.balanceAmount)>0&&typeof window.buildApprovedBonoSlip==='function'){
  const amount=Number(d.balanceAmount);
  const balanceSlip=window.buildApprovedBonoSlip({
   ownerName:landlord.name,issuerName:tenant.name,t:tenant,avalist:null,
   printAmount:money(amount),amountInWords:words(Math.floor(amount))+' Türk Lirasını',
   noteDate:packDate(d.contractDate),dueDate:packDate(d.balanceDueDate),
   jurisdiction:property.city||'Konya',isLease:'balance'
  });
  const notePage=document.createElement('article');
  notePage.className='packet-page packet-note-sheet';
  notePage.innerHTML='<div class="rsm-bono-sheet">'+balanceSlip+'</div>';
  output.append(notePage);
 }
 for(const [i,page] of pages.entries()){
  page.querySelector('.business-page-number').textContent=page.dataset.section+' · Kiracı: '+variant+' · Sayfa '+(i+1)+' / '+pages.length;
 }
 output.scrollIntoView({behavior:'smooth',block:'start'});
}
