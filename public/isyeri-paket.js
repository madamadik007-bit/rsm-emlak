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

function renderBusinessLease({output,d,property,landlord,tenant,guarantors,note,aval,buildBalanceSlip,rent,deposit,packDate,textWords,money,words,escape}){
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
  ['Teslim edilen demirbaşlar','EK-1 Demirbaş ve Sayaç Teslim Tutanağı']
 ];

 const annual=rent*12;
 const payment=leasePaymentText({...d,_annualWords:textWords(annual),_upfrontWords:textWords(d.upfrontPaid||0),_balanceWords:textWords(d.balanceAmount||0),_balanceDate:packDate(d.balanceDueDate)});
 const articles=[
 ['1- TARAFLAR','Kiraya veren: '+fields(landlord.name,landlord.tc,landlord.phone)+' · Adres: '+(landlord.address||blank), 'Kiracı: '+fields(tenant.name,tenant.tc,tenant.phone)+' · Adres: '+(tenant.address||blank),...guarantors.map(g=>'Müteselsil kefil: '+fields(g.name,g.tc,g.phone)+' · Adres: '+(g.address||blank))],
 ['2- KONU','Taraflar, gayrimenkulün '+d.activity+' iş yeri olarak kullanılmak üzere kiralanması için 6098 sayılı Türk Borçlar Kanunu ve ilgili mevzuat hükümleri çerçevesinde işbu kira sözleşmesini düzenlemişlerdir. Kiraya veren gayrimenkulün kullanımını kiracıya bırakmayı, kiracı kira bedelini ödemeyi ve sözleşme şartlarına uymayı taahhüt eder.'],
 ['3- KİRALANAN YERİN ADRESİ/TAPU BİLGİLERİ',address,...[['Ada',property.block],['Parsel',property.parcel],['Bağımsız bölüm',property.unit]].filter(([,value])=>value).map(([label,value])=>label+': '+value)],
 ['4- DEVİR YASAĞI','Gayrimenkul, kiraya verenin yazılı rızası olmaksızın devredilemez, alt kiraya verilemez veya üçüncü kişilerin kullanımına bırakılamaz. Faaliyet konusunun değiştirilmesi yazılı onaya bağlıdır. TBK 322 ve 323 hükümleri saklıdır.'],
 ['5- KİRA MÜDDETİ VE FESİH','Kira süresi '+packDate(d.start)+' – '+packDate(end.toISOString().slice(0,10))+' tarihleri arasında '+duration+' yıldır. Kiracı haklı sebep olmaksızın erken tahliyede üç ay önceden yazılı bildirimde bulunur. Üç aylık güncel kira bedeli tutarında erken tahliye cezai şartı emredici kanun hükümlerinin izin verdiği ölçüde uygulanır. Yeniden kiralama için öngörülen makul süre üç aydır; sorumluluk TBK 325 uyarınca belirlenir. Uygun yeni kiracı bulunması halinde kanuni şartlarla sorumluluk sona erer. Peşin ödemeler ve senetler kalan borca göre mahsuplaştırılır; fazla bedel iade edilir, tahsil edilmemiş senetler iade edilir veya yazılı mutabakatla yeniden düzenlenir. Mükerrer tahsilat yapılamaz. Kiracı süre bitiminden en az 15 gün önce yazılı bildirimde bulunmadıkça sözleşme bir yıl uzar. TBK 325, 346, 347 ve 348 saklıdır.'],
 ['6- KİRA BEDELİ, KİRA ARTIŞI VE ÖDENMESİ','Aylık net kira bedeli '+textWords(rent)+', 12 aylık toplam net kira bedeli '+textWords(annual)+' tutarındadır. '+payment, ...(d.paymentMode==='partial'?['Peşin bedel kira bedeline mahsup edilir; teminat niteliğinde değildir. Kalan kira borcu teminat senedinden bağımsızdır. Ödenmeyen tutar kira borcu olarak kalır. Mükerrer tahsilat yapılamaz.']:[]),'Kira ödemelerinin belgelendirilmesinde ilgili mevzuata uyulur.'+(d.iban?' IBAN: '+d.iban:''),'Yenilenen kira dönemlerinde kira bedeli TBK 344 uyarınca TÜFE on iki aylık ortalamalara göre değişim oranı esas alınarak artırılır. Yıllık kira bedelinin tamamı her yeni kira döneminin başlangıcında peşin olarak ödenir.'],
 ['7- TADİLAT, DEKORASYON VE İLAVE TERTİBAT','Kiracı, kiraya verenin önceden yazılı izni olmaksızın tadilat, dekorasyon, ilave tertibat, yapısal değişiklik, dış cephe ve sabit tesisat değişikliği yapamaz. İzinli işlerin masrafları aksi yazılı kararlaştırılmadıkça talep veya mahsup edilemez. Kiracının kanuni hakları saklıdır. Kiracı gerekli ruhsat ve izinleri alır, kusuruyla verdiği zararları karşılar. İzinsiz değişiklikler ve yazılı olarak eski hale getirilmesi kararlaştırılan değişiklikler tahliyede giderilir. Olağan yıpranma hariçtir. TBK 321 saklıdır.'],
 ['8- GENEL GİDERLER','Kiracı, gayrimenkulün kendisine tesliminden itibaren kendi kullanımından dolayı tahakkuk edecek tüm giderlerden sorumludur. Önceki kiracıların veya gayrimenkul sahibinin kullanımından kaynaklanan borçlardan ve zararlardan kiracı sorumlu değildir.','Kiralanan gayrimenkule ilişkin emlak vergisi ve kanunen kiraya verene ait giderler dışındaki kamu giderleri (stopaj, KDV, damga vergisi vb.), elektrik, su, doğalgaz, yönetim, yakıt ve aidat giderleri dahil tüm kullanım ve işletme giderleri kiracıya aittir.','Mevzuat gereğince uygulanacak stopaj ve KDV, kararlaştırılan net kira bedelinden düşülemez. Tarafların kanuni vergi yükümlülükleri saklıdır.'],
 ['9- TEBLİGAT','Tarafların ve varsa müteselsil kefilin tebligat adresleri işbu sözleşmede belirtilen adreslerdir. Adres değişiklikleri noter aracılığıyla diğer taraflara bildirilmek zorundadır. Adres değişikliğinin usulüne uygun olarak bildirilmemesi hâlinde, sözleşmede belirtilen adreslere yapılan bildirimler ilgili mevzuat hükümleri çerçevesinde hüküm ve sonuç doğurur.'],
 ['10- DİĞER HÜKÜMLER','a) Kiracı sözleşmeye aykırı kullanım ve yükümlülük ihlallerinden sorumludur. Kiraya verenin kanuni fesih, tahliye ve tazminat hakları saklıdır.','b) Kiracı ve personelinin üçüncü kişilere verdiği zararlardan kiracı hukuki sorumluluğu ölçüsünde sorumludur. Kiraya verenin bu nedenle yaptığı ödemeler yasal ferileriyle talep edilir.','c) Kiracı tahliyeden önce abonelik borçlarını öder ve aboneliklerini kapatır.','d) Vergi yükümlülükleri 8. maddeye göre yerine getirilir.','e) '+(note?'Teminat senedi tutarı '+textWords(note.amount)+'. ': '')+(deposit>0?'Nakit güvence tutarı '+textWords(deposit)+'. ':'')+'Güvence varsa kira borçları, kiracıya ait giderler ve sorumlu olduğu zararlar için kanuni şartlarla kullanılır; borçlar karşılandığında iade edilir. Mükerrer tahsilat yapılamaz. TBK 342 saklıdır.','f) Kiracı varsa yönetim planına uyar.','g) Kira ilişkisinin sona ermesinden önceki son ayda önceden haber verilerek uygun saatlerde yeni kiracı adaylarına gösterime izin verilir.','h) Sona erme ve tahliyede 5. madde ve kanuni hükümler uygulanır. Hukuka aykırı gecikmeden kaynaklanan zararlar talep edilebilir.','ı) Satış halinde önceden haber verilerek uygun saatlerde alıcı adaylarına gösterime izin verilir.','i) Kiracı 6. maddede belirtilen ödeme planına uyar. Ödenmemesi halinde kanuni takip, fesih ve tahliye hakları saklıdır.'],
 ['11- TESLİM','Kiracı, kiralanan gayrimenkulü inceleyerek EK-1 Demirbaş ve Teslim Tutanağı’nda belirtilen mevcut durumuyla teslim almıştır.','Kiracı, gayrimenkulü ve teslim aldığı demirbaşları özenle kullanmak, tahliye sırasında olağan kullanım nedeniyle meydana gelen eskime ve yıpranmalar dışında teslim aldığı şekilde kiraya verene iade etmekle yükümlüdür. Kiracının sorumlu olduğu hasar ve eksikliklerin giderilmesine ilişkin bedeller kiracıdan tahsil edilir.','Gayrimenkulün mevcut fiziki durumu, demirbaşları, tesisatları ve sayaç bilgileri EK-1 Demirbaş ve Teslim Tutanağı’nda belirtilmiş olup söz konusu tutanak işbu sözleşmenin ayrılmaz bir parçasıdır.'],
 ['12- YETKİ','Taraflar, işbu sözleşmeden doğacak uyuşmazlıkların çözümünde, kanuni yetki hükümleri saklı kalmak kaydıyla Konya Mahkemeleri ve İcra Dairelerini yetkili kabul etmişlerdir. Dava şartı arabuluculuğa ilişkin mevzuat hükümleri saklıdır.']
 ];
 const numbered=articles.flatMap(([title,...parts])=>parts.map((p,i)=>(i===0?heading(title):'')+paragraph(p)));
 const surety=guarantors.map(g=>[
  heading('KEFALET BEYANI · '+g.name),
  paragraph('T.C.: '+(g.tc||blank)+' · Telefon: '+(g.phone||blank)+' · Tebligat adresi: '+(g.address||blank)),
  ...((rent*12)>0?[paragraph('El yazısında esas alınacak azami tutar: '+textWords((rent*12)))]:[]),
  paragraph('Azami sorumluluk tutarını, fiilen imzaladığınız kefalet tarihini ve “Müteselsil kefil olmayı kabul ediyorum.” beyanını kendi el yazınızla yazınız.'),
  '<div class="business-handwriting" aria-hidden="true"></div>',
  paragraph('Kefalet imza tarihi (el yazısıyla): ____ / ____ / 20____'),
  paragraph('Kefilin imzası: '+blank),
  paragraph('Kanunen gerektiğinde eş rızası: Eşimin bu sözleşmeye şahsen kefil olmasına rıza gösteriyorum.'),
  paragraph('Ad soyad: '+blank+' · T.C.: '+blank+' · Tarih: ____ / ____ / 20____ · İmza: '+blank)
 ].join(''));
 append('Sözleşme',[
  '<h1>KİRA SÖZLEŞMESİ</h1>',
  ...rows.filter(([label])=>['İmzalanma tarihi / Cinsi','Kira başlangıç tarihi','Aylık kira bedeli','İmza sırasında peşin tahsil edilen'].includes(label)).map(([label,value])=>tableRow(label,value)),
  ...numbered,
  paragraph('İşbu sözleşme '+packDate(d.contractDate)+' tarihinde taraflarca imzalanmıştır.'),
  ...surety
 ],leaseSignatures);

 appendLeaseAttachments({
  drawing:createLeaseSheets(output),address,landlord,tenant,company,business:true,
  fixtureList:d.fixtures,deliveryDate:packDate(d.contractDate),
  meters:[d.electricMeter,d.waterMeter,d.gasMeter],
  note:note?{...note,date:packDate(note.date)}:null,aval,money,words
 });

 if(d.paymentMode==='partial'&&Number(d.balanceAmount)>0){
  const amount=Number(d.balanceAmount);
  const balanceSlip=buildBalanceSlip({
   ownerName:landlord.name,issuerName:tenant.name,t:tenant,avalist:null,
   printAmount:money(amount),amountInWords:businessNoteWords(amount,words),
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

function businessNoteWords(amount, words) {
 const cents = Math.round(amount * 100);
 const lira = words(Math.floor(cents / 100));
 return cents % 100 ? lira + ' Türk Lirası ' + words(cents % 100) + ' Kuruşu' : lira + ' Türk Lirasını';
}

function installBusinessFixturePicker() {
 const form = document.getElementById('businessFixtures');
 const details = form.querySelector('details');
 const list = form.querySelector('#businessFixtureChoices');
 const field = form.querySelector('textarea');
 const names = ['Armatürler','Kalorifer petekleri','Camlar','Aynalar','Prizler','Kapılar','Kombi','Aspiratör'];
 const lines = () => field.value.split(/\r?\n/).filter(line => line.trim());
 function refresh() {
  list.replaceChildren();
  for (const name of names) {
   const matches = line => line === name || line.startsWith(name + ' · ');
   const current = lines().find(matches);
   const parts = current?.split(' · ') || [];
   const row = document.createElement('div');
   const label = document.createElement('label');
   const check = document.createElement('input');
   check.type = 'checkbox';
   check.checked = Boolean(current);
   label.append(check, name);
   const qty = document.createElement('input');
   qty.type = 'number';
   qty.min = '1';
   qty.value = String(parseInt(parts[1],10) || 1);
   qty.setAttribute('aria-label', name + ' adedi');
   const state = document.createElement('input');
   state.value = parts.slice(2).join(' · ') || 'Sağlam';
   state.setAttribute('aria-label', name + ' durumu');
   function sync() {
    qty.disabled = state.disabled = !check.checked;
    qty.required = state.required = check.checked;
    const remaining = lines().filter(line => !matches(line));
    if (check.checked) remaining.push([name, qty.value + ' adet', state.value.trim()].join(' · '));
    field.value = remaining.join('\n');
   }
   qty.disabled = state.disabled = !check.checked;
   qty.required = state.required = check.checked;
   check.addEventListener('change',sync);
   qty.addEventListener('input',sync);
   state.addEventListener('input',sync);
   row.append(label,qty,state);
   list.append(row);
  }
 }
 details.addEventListener('toggle',()=>{ if(details.open) refresh(); });
 field.addEventListener('input',()=>{ if(details.open) refresh(); });
}
installBusinessFixturePicker();
