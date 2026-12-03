function renderBusinessLease({output,d,property,landlord,tenant,guarantors,note,aval,buildBalanceSlip,rent,deposit,packDate,textWords,money,words,escape}){
 const company=d.businessTenantType==='company';
 const variant=company?'Şirket':'Şahıs';
 const address=[property.city,property.district,property.address].filter(Boolean).join(' / ');
 const blank='____________________';
 const rowText=value=>escape(value||blank);
 const signature=(role,name,detail)=>'<div class="business-signature"><strong>'+escape(role)+'</strong><div>'+rowText(name)+'</div>'+
  (detail?'<div>'+escape(detail)+'</div>':'')+'<div>İmza '+blank+'</div></div>';
 const tenantSignature=company?
  '<div class="business-signature"><strong>Şirket adına yetkili</strong><div>Ad soyad '+rowText(d.companyRepresentative)+'</div><div class="business-stamp">Yetkili imzası / şirket kaşesi</div></div>':
  signature('Kiracı',tenant.name,'T.C. '+(tenant.tc||blank));
 const landlordSignature=signature('Kiraya veren',landlord.name,'T.C. '+(landlord.tc||blank));
 const leaseSignatures='<div class="business-signatures">'+guarantors.map(g=>signature('Müteselsil kefil',g.name,'T.C. '+(g.tc||blank))).join('')+
  tenantSignature+landlordSignature+'</div>';

 document.getElementById('housingDataWarnings').textContent='';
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

 const duration=Number(d.businessYears||1);
 function anniversary(years, offset=0){
  const date=new Date(d.start+'T00:00:00Z');
  date.setUTCFullYear(date.getUTCFullYear()+years);
  date.setUTCDate(date.getUTCDate()+offset);
  return date.toISOString().slice(0,10);
 }
 const end=anniversary(duration,-1), periodEnd=anniversary(1,-1), renewal=anniversary(1);
 const annual=Math.round(rent*100)*12/100;
 const paid=d.businessReceipt==='paid';
 const balanceNote=d.paymentMode==='partial' && d.businessBalanceNote!=='no';
 const contact=(role,who)=>role+': '+[who.name,who.tc&&'T.C. / Vergi No: '+who.tc,who.taxOffice&&'Vergi dairesi: '+who.taxOffice,who.address&&'Adres: '+who.address,who.phone&&'Tel: '+who.phone].filter(Boolean).join(' · ');
 const articles=[
  ["1- TARAFLAR",
   contact('Kiraya veren',landlord),
   contact('Kiracı',tenant),
   ...(company?['Şirket temsilcisi: '+d.companyRepresentative+' · '+d.companyRepresentativeRole]:[]),
   ...guarantors.map(g=>contact('Müteselsil kefil',g))],
  ["2- KONU",
   `Taraflar, aşağıda tanımlanan gayrimenkulün ${d.activity} iş yeri olarak kullanılmak üzere kiralanması için 6098 sayılı Türk Borçlar Kanunu ve ilgili mevzuat hükümleri çerçevesinde işbu kira sözleşmesini düzenlemişlerdir. Kiraya veren, gayrimenkulün kullanılmasını kiracıya bırakmayı ve kira sözleşmesi süresince kiracının gayrimenkulü sözleşmede belirtilen amaca uygun olarak kullanabilmesini temin etmeyi; kiracı ise buna karşılık kararlaştırılan kira bedelini ödemeyi ve sözleşmede belirtilen şartlara uymayı taahhüt eder.`],
  ["3- KİRALANAN YERİN ADRESİ/TAPU BİLGİLERİ",
   address,
   ...[['Ada',property.block],['Parsel',property.parcel],['Bağımsız bölüm',property.unit]].filter(([,v])=>v).map(([label,v])=>label+': '+v)],
  ["4- DEVİR YASAĞI",
   `Gayrimenkul, yukarıda bilgileri belirtilen kiracıya kiralanmış olup kiraya verenin yazılı rızası olmaksızın başka gerçek veya tüzel kişilere devredilemez, alt kiraya verilemez ve üçüncü kişilerin kullanımına bırakılamaz. Söz konusu ilişkinin yalnızca hukuki anlamda değil, fiilen kurulması da sözleşmeye aykırılık teşkil eder. Kiracı olarak belirtilen kişilerden herhangi birinin değişmesi veya kira ilişkisinin başka bir gerçek veya tüzel kişiye devredilmesi, kiraya verenin yazılı rızası ile mümkündür. Kiracı aynı kalmasına rağmen gayrimenkul üzerindeki faaliyet konusunun değiştirilmesi de kiraya verenin yazılı onayına bağlıdır. Gayrimenkulün ${d.activity} iş yeri olarak kullanılmak üzere kiralanması nedeniyle, belirtilen amaç dışında faaliyet gösterilmesi sözleşmeye aykırılık teşkil eder. 6098 sayılı Türk Borçlar Kanunu’nun 322 ve 323. maddeleri saklıdır.`],
  ["5- KİRA MÜDDETİ VE FESİH",
   `Kira süresi ${packDate(d.start)} – ${packDate(end)} tarihleri arasında ${duration} yıldır.`,
   `Kiracı, haklı bir sebep olmaksızın kira sözleşmesinin süresi dolmadan gayrimenkulü tahliye etmek istemesi hâlinde, en az üç ay önceden kiraya verene yazılı bildirimde bulunmakla yükümlüdür.`,
   `Kiracının bildirim şartına uymaksızın veya sözleşme süresi dolmadan gayrimenkulü tahliye etmesi, kira sözleşmesinden doğan borçlarını kendiliğinden sona erdirmez.`,
   `Kiracının haklı bir sebep olmaksızın sözleşme süresinden önce gayrimenkulü tahliye etmesi hâlinde, taraflar üç aylık güncel kira bedeli tutarında erken tahliye cezai şartı kararlaştırmışlardır. Bu hüküm, emredici kanun hükümlerinin izin verdiği ölçüde uygulanır.`,
   `Taraflar, gayrimenkulün benzer şartlarla yeniden kiraya verilebilmesi için öngörülen makul süreyi üç ay olarak kabul ederler. Kiracının erken tahliyeden kaynaklanan kira sorumluluğu, 6098 sayılı Türk Borçlar Kanunu’nun 325. maddesi hükümlerine göre belirlenir.`,
   `Kiracının, ödeme gücüne sahip, kira ilişkisini devralmaya hazır ve kiraya verenden kabul etmesi beklenebilecek yeni bir kiracı bulması hâlinde, erken tahliyeden kaynaklanan kira sorumluluğu kanun hükümleri uyarınca sona erer.`,
   `Kiraya verenin ödenmemiş kira alacaklarını, yan giderleri ve kiracının sorumlu olduğu zararları talep etme hakkı saklıdır.`,
   `Kira bedelinin tamamen veya kısmen peşin ödenmiş olması hâlinde, kiracının sorumlu olduğu borçlar hesaplanarak mahsuplaşma yapılır. Fazla tahsil edilen bedeller iade edilir. Henüz tahsil edilmemiş kira senetleri, kalan borç durumuna göre iade edilir veya tarafların yazılı mutabakatıyla yeniden düzenlenir. Aynı borç veya zarar için mükerrer tahsilat yapılamaz.`,
   `Kiracı, kira sözleşmesinin süresinin bitiminden en az 15 gün önce yazılı bildirimde bulunmadığı takdirde sözleşme, kira artışına ilişkin hükümler saklı kalmak kaydıyla bir yıl daha uzamış sayılır. Erken tahliyeye ilişkin hükümler yenilenen kira dönemlerinde de uygulanır.`,
   `6098 sayılı Türk Borçlar Kanunu’nun 325, 346, 347 ve 348. maddeleri ile tarafların diğer kanuni hakları saklıdır.`],
  ["6- KİRA BEDELİ, KİRA ARTIŞI VE ÖDENMESİ",
   `Sözleşmenin yürürlüğe girdiği tarih itibarıyla aylık net kira bedeli ${textWords(rent)} olup 12 aylık toplam net kira bedeli ${textWords(annual)} tutarındadır. Söz konusu kira bedeli ${packDate(periodEnd)} tarihine kadar geçerlidir.`,
   ...(d.paymentMode==='monthly' ? ['Aylık net kira bedeli her ayın '+d.paymentDay+'. günü ödenecektir.'] : [
   (d.paymentMode==='full'?'Yıllık kira bedelinin tamamı olan '+textWords(annual):'Yıllık kira bedelinin '+textWords(d.upfrontPaid)+' tutarındaki kısmı')+', '+packDate(d.contractDate)+' tarihinde kiraya verene peşin olarak '+(paid?'ödenmiştir. Kiraya veren, belirtilen bedeli tahsil ettiğini kabul ve beyan eder.':'ödenecektir.'),
   ...(d.paymentMode==='partial'?[ `Yıllık kira bedelinden kalan ${textWords(d.balanceAmount)} tutarındaki kira borcu, ${packDate(d.balanceDueDate)} tarihinde ödenecektir.`+(balanceNote?' Söz konusu kira borcu karşılığında aynı tutarda ve aynı vadeli kira bedeli senedi düzenlenmiştir.':''),
   (paid?'Peşin ödenen bedel doğrudan kira bedeline mahsup edilmiş olup':'Peşin ödenecek bedel doğrudan kira bedeline mahsup edilecek olup')+' depozito veya teminat niteliğinde değildir.'+(balanceNote?' Kalan kira borcu karşılığında düzenlenen senet, teminat senedinden bağımsızdır.':''),
   balanceNote?`Kiracı, belirtilen ödeme planına ve ödeme tarihlerine uymakla yükümlüdür. Senedin vadesinde ödenmemesi hâlinde ödenmeyen tutar kira borcu olarak kalır. Kiraya verenin kanuni takip ve tahliye hakları saklıdır. Aynı borç için mükerrer tahsilat yapılamaz.`:'Kiracı, belirtilen ödeme planına ve ödeme tarihlerine uymakla yükümlüdür. Kiraya verenin kanuni takip ve tahliye hakları saklıdır. Aynı borç için mükerrer tahsilat yapılamaz.'] : []),
   `Belirtilen ödeme planı dışında, bu kira dönemine ilişkin ayrıca aylık kira bedeli talep edilmeyecektir.`]),
   `Kira ödemelerinin belgelendirilmesinde ilgili mevzuat hükümlerine uyulacaktır.`,
   ...(d.iban?['Hesap sahibi: '+(d.businessAccountName||landlord.name)+' · IBAN: '+d.iban]:[]),
   `${packDate(renewal)} tarihinden itibaren yenilenen kira dönemlerinde kira bedeli, Türkiye İstatistik Kurumu tarafından açıklanan tüketici fiyat endeksinin on iki aylık ortalamalara göre değişim oranı esas alınarak, 6098 sayılı Türk Borçlar Kanunu’nun 344. maddesi hükümleri çerçevesinde artırılacaktır.`,
   `Yenilenen kira dönemlerinde yıllık kira bedelinin tamamı, her yeni kira döneminin başlangıcında peşin olarak ödenecektir.`],
  ["7- TADİLAT, DEKORASYON VE İLAVE TERTİBAT",
   `Kiracı, kiraya verenin önceden yazılı iznini almaksızın gayrimenkulde tadilat, dekorasyon, ilave tertibat, yapısal değişiklik, dış cephe değişikliği ve sabit tesisat değişikliği yapamaz.`,
   `Kiracı, yazılı izin ile gerçekleştirdiği tadilat, dekorasyon ve ilave işlere ilişkin masrafları, aksi yazılı olarak kararlaştırılmadıkça kiraya verenden talep edemez, kira bedelinden mahsup edemez ve tahliye sırasında bu işler nedeniyle bedel talebinde bulunamaz. Kiracının kanundan doğan hakları saklıdır.`,
   `Kiracı, gerçekleştirdiği tadilat ve değişiklikler için gerekli ruhsat ve izinleri almakla, ilgili mevzuata uymakla ve kendi kusurundan kaynaklanan zararları karşılamakla yükümlüdür.`,
   `Kiracı, gayrimenkule, sabit tesisatlara, demirbaşlara veya üçüncü kişilere verdiği zararlardan kusuru ölçüsünde sorumludur.`,
   `Gayrimenkulün tahliyesi ve teslimi sırasında, izinsiz yapılan değişiklikler ile yazılı izin verilirken eski hâline getirilmesi kararlaştırılan değişiklikler kiracı tarafından giderilecektir. Olağan kullanımdan kaynaklanan eskime ve yıpranmalar bu kapsamda değerlendirilmez.`,
   `6098 sayılı Türk Borçlar Kanunu’nun 321. maddesi ve ilgili diğer mevzuat hükümleri saklıdır.`],
  ["8- GENEL GİDERLER",
   `Kiracı, gayrimenkulün kendisine tesliminden itibaren kendi kullanımından dolayı tahakkuk edecek tüm giderlerden sorumludur. Önceki kiracıların veya gayrimenkul sahibinin kullanımından kaynaklanan borçlardan ve zararlardan kiracı sorumlu değildir.`,
   `Kiralanan gayrimenkule ilişkin emlak vergisi ve kanunen kiraya verene ait giderler dışındaki kamu giderleri (stopaj, KDV, damga vergisi vb.), elektrik, su, doğalgaz, yönetim, yakıt ve aidat giderleri dahil tüm kullanım ve işletme giderleri kiracıya aittir.`,
   `Mevzuat gereğince uygulanacak stopaj ve KDV, kararlaştırılan net kira bedelinden düşülemez. Tarafların kanuni vergi yükümlülükleri saklıdır.`],
  ["9- TEBLİGAT",
   `Tarafların ve varsa müteselsil kefilin tebligat adresleri işbu sözleşmede belirtilen adreslerdir. Adres değişiklikleri noter aracılığıyla diğer taraflara bildirilmek zorundadır. Adres değişikliğinin usulüne uygun olarak bildirilmemesi hâlinde, sözleşmede belirtilen adreslere yapılan bildirimler ilgili mevzuat hükümleri çerçevesinde hüküm ve sonuç doğurur.`],
  ["10- DİĞER HÜKÜMLER",
   `a) Kiracı, gayrimenkulü kullanım amacına aykırı kullanır veya işbu sözleşmede belirtilen yükümlülüklerini yerine getirmez ise kiraya verenin kanuni fesih, tahliye ve uğradığı zararları talep etme hakları saklıdır.`,
   `b) Kiracı veya personelinin davranışları ve gayrimenkulün kullanımı nedeniyle üçüncü kişilerin uğrayacağı zararlardan kiracı, hukuki sorumluluğu ölçüsünde sorumludur. Kiraya verenin bu nedenle herhangi bir kurum veya kişiye ödeme yapmak zorunda kalması hâlinde, kiracının sorumlu olduğu tutar yasal ferileriyle birlikte kiracıdan tahsil edilir.`,
   `c) Kiracı, gayrimenkulü tahliye etmeden önce kendi adına bulunan tüm aboneliklerin borçlarını ödeyerek abonelikleri sona erdirmekle yükümlüdür. Bu yükümlülüğe aykırılık nedeniyle kiraya verenin ödeme yapmak zorunda kalması hâlinde ilgili tutar yasal ferileriyle birlikte kiracıdan tahsil edilir.`,
   `d) Kira sözleşmesinden kaynaklanan vergi yükümlülükleri sözleşmenin 8. maddesine göre yerine getirilir.`,
   note ? `e) Kiracı, kiraya verene teminat amacıyla üç aylık kira bedeli karşılığı ${textWords(note.amount)} tutarında teminat senedi vermiştir. Teminat senedi, ödenmemiş kira borçları, kiracıya ait giderler ve kiracının sorumlu olduğu zararlar için kanuni şartlar çerçevesinde kullanılabilir. Teminat kapsamındaki borçların ve zararların karşılanmasından sonra senet kiracıya iade edilir. Aynı borç için mükerrer tahsilat yapılamaz. Türk Borçlar Kanunu’nun 342. maddesi hükümleri saklıdır.`.replace('üç aylık kira bedeli karşılığı ',deposit?'':'üç aylık kira bedeli karşılığı ')+(deposit?' Nakit güvence tutarı '+textWords(deposit)+'.':'') : (deposit?'e) Nakit güvence tutarı '+textWords(deposit)+'. Türk Borçlar Kanunu’nun 342. maddesi hükümleri saklıdır.':'e) Nakit güvence veya teminat senedi kararlaştırılmamıştır.'),
   `f) Kiracı, kiralamış olduğu gayrimenkulün varsa yönetim planına uymak zorundadır.`,
   `g) Kiracı, kira ilişkisinin sona ermesinden önceki son ay içerisinde, önceden haber verilmesi ve uygun saatlerin belirlenmesi şartıyla gayrimenkulün yeni kiracı adaylarına gösterilmesine izin vermekle yükümlüdür.`,
   `h) Kira sözleşmesinin sona ermesi ve gayrimenkulün tahliyesi hususunda sözleşmenin 5. maddesi ve ilgili kanun hükümleri uygulanır. Kiracının hukuka aykırı olarak tahliyeyi geciktirmesinden kaynaklanan zararları kiraya veren talep edebilir.`,
   `ı) Kiracı, gayrimenkulün satışa çıkarılması hâlinde, önceden haber verilmesi ve uygun saatlerin belirlenmesi şartıyla gayrimenkulün alıcı adaylarına gösterilmesine izin vermekle yükümlüdür.`,
   `i) Kiracı, sözleşmenin 6. maddesinde belirtilen ödeme planına uymak zorundadır. Belirtilen tarihlerde ödeme yapılmaması hâlinde kiraya verenin kanuni icra takibi, fesih ve tahliye hakları saklıdır.`],
  ["11- TESLİM",
   `Kiracı, kiralanan gayrimenkulü inceleyerek EK-1 Demirbaş ve Teslim Tutanağı’nda belirtilen mevcut durumuyla teslim almıştır.`,
   `Kiracı, gayrimenkulü ve teslim aldığı demirbaşları özenle kullanmak, tahliye sırasında olağan kullanım nedeniyle meydana gelen eskime ve yıpranmalar dışında teslim aldığı şekilde kiraya verene iade etmekle yükümlüdür. Kiracının sorumlu olduğu hasar ve eksikliklerin giderilmesine ilişkin bedeller kiracıdan tahsil edilir.`,
   `Gayrimenkulün mevcut fiziki durumu, demirbaşları, tesisatları ve sayaç bilgileri EK-1 Demirbaş ve Teslim Tutanağı’nda belirtilmiş olup söz konusu tutanak işbu sözleşmenin ayrılmaz bir parçasıdır.`],
  ["12- YETKİ",
   `Taraflar, işbu sözleşmeden doğacak uyuşmazlıkların çözümünde, kanuni yetki hükümleri saklı kalmak kaydıyla Konya Mahkemeleri ve İcra Dairelerini yetkili kabul etmişlerdir. Dava şartı arabuluculuğa ilişkin mevzuat hükümleri saklıdır.`],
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
  tableRow('Başlangıç tarihi',packDate(d.start)),
  ...(d.paymentMode==='monthly'?[]:[tableRow(paid?'Peşin alınan':'Peşin ödenecek',textWords(d.upfrontPaid))]),
  ...numbered,
  ...(d.extra?.trim()?[paragraph(d.extra.trim())]:[]),
  paragraph('İşbu sözleşme '+packDate(d.contractDate)+' tarihinde iki nüsha olarak düzenlenmiştir.'),
  ...surety
 ],leaseSignatures);

 const mainCount=pages.length;
 const fixtureLines=(d.fixtures||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const crane=fixtureLines.some(line=>/^Tavan vinci(?: · |$)/.test(line));
 const details=[
  ['İmalathane boya durumu',d.businessWorkshopPaint],['İdari bina boya durumu',d.businessOfficePaint],
  ...(crane?[['Vinç kapasitesi (ton)',d.craneCapacity],['Vinç marka/model',d.craneModel],['Vinç seri no',d.craneSerial],['Vinç son muayene',d.craneInspection]]:[]),
  ['Elektrik sayaç no / endeks',[d.businessElectricNo,d.electricMeter].filter(Boolean).join(' / ')],
  ['Su sayaç no / endeks',[d.businessWaterNo,d.waterMeter].filter(Boolean).join(' / ')],
  ['Doğalgaz sayaç no / endeks',[d.businessGasNo,d.gasMeter].filter(Boolean).join(' / ')],
  ['Anahtar adedi',d.businessKeys],['Mevcut hasar ve eksikler',d.businessDamage]
 ];
 append('EK-1', [heading('EK-1 DEMİRBAŞ VE TESLİM TUTANAĞI'),tableRow('Adres',address),tableRow('Teslim tarihi',packDate(d.start)),
  tableRow('Kiraya veren',landlord.name),tableRow('Kiracı',tenant.name),...fixtureLines.map(paragraph),
  ...details.filter(([,value])=>value).map(([label,value])=>tableRow(label,value)),
  paragraph('İade kontrol tarihi: __________ · İadedeki durum ve eksikler: ________________________')],leaseSignatures);
 if(d.businessEviction==='yes'){
  const attachments=document.createElement('div');
  appendLeaseAttachments({drawing:createLeaseSheets(attachments),address,landlord,tenant,company,business:true,
   fixtureList:'',deliveryDate:packDate(d.start),meters:[],note:null,aval:null,money,words});
  output.append(attachments.lastElementChild);
 }
 function addNote(amount,dueDate,kind,number){
  const page=document.createElement('article');
  page.className='packet-page packet-note-sheet';
  page.innerHTML='<div class="rsm-bono-sheet">'+buildBalanceSlip({ownerName:landlord.name,issuerName:tenant.name,t:tenant,
   avalist:kind==='security'?aval:null,printAmount:money(amount),amountInWords:businessNoteWords(amount,words),
   noteDate:packDate(d.contractDate),dueDate,number,jurisdiction:property.city||'Konya',isLease:kind})+'</div>';
  output.append(page);
  if(page.scrollHeight>page.clientHeight+2)throw new Error('Senet bilgileri sayfaya sığmıyor. Adres ve taraf bilgilerini kontrol edin.');
 }
 if(note)addNote(note.amount,'Görüldüğünde','security',d.businessNoteNo);
 if(balanceNote)addNote(d.balanceAmount,packDate(d.balanceDueDate),'balance',d.businessBalanceNo);
 for(const [i,page] of pages.entries()){
  page.querySelector('.business-page-number').textContent=page.dataset.section+' · Kiracı: '+variant+' · Sayfa '+(i<mainCount?i+1:i-mainCount+1)+' / '+(i<mainCount?mainCount:pages.length-mainCount);
 }
 if(guarantors.length)document.getElementById('housingDataWarnings').textContent='Kefil için ayrıca nüsha gerekip gerekmediğini kontrol edin. ';
 if(mainCount>4)document.getElementById('housingDataWarnings').textContent+='Ana sözleşme, metin ve imza alanlarını korumak için '+mainCount+' sayfaya yayıldı.';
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
 const names = ['Tavan vinci','Elektrik panosu','Mutfak dolapları','WC dolapları','Klima','Isıtma sistemi','Yangın tesisatı','Kepenk','Otomatik kapı','Aydınlatma','Su tesisatı','Armatürler','Kalorifer petekleri','Camlar','Aynalar','Prizler','Kapılar','Kombi','Aspiratör'];
 const lines = () => field.value.split(/\r?\n/).filter(line => line.trim());
 function craneFields(){
  const pane=form.querySelector('[data-crane]');
  pane.hidden=!lines().some(line=>/^Tavan vinci(?: · |$)/.test(line));
  pane.disabled=pane.hidden;
 }
 function refresh() {
  craneFields();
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
    craneFields();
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
 field.addEventListener('input',()=>{ craneFields(); if(details.open) refresh(); });
 form.closest('form').addEventListener('change',craneFields);
}
installBusinessFixturePicker();
