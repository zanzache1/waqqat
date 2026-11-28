(function(){
var names={1:"محرّم",2:"صفر",3:"ربيع الأول",4:"ربيع الآخر",5:"جمادى الأولى",6:"جمادى الآخرة",7:"رجب",8:"شعبان",9:"رمضان",10:"شوّال",11:"ذو القعدة",12:"ذو الحجة"};
var hijriFmt=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric",timeZone:"UTC"});
var number=new Intl.NumberFormat("ar-DZ");var hijriNames={fr:{1:"Mouharram",2:"Safar",3:"Rabīʿ al-Awwal",4:"Rabīʿ al-Thani",5:"Jumādā al-Awwal",6:"Jumādā al-Thani",7:"Rajab",8:"Chaabane",9:"Ramadan",10:"Chawwal",11:"Dhou al-Qaʿda",12:"Dhou al-Hijja"},en:{1:"Muharram",2:"Safar",3:"Rabi al-Awwal",4:"Rabi al-Thani",5:"Jumada al-Awwal",6:"Jumada al-Thani",7:"Rajab",8:"Shaban",9:"Ramadan",10:"Shawwal",11:"Dhu al-Qadah",12:"Dhu al-Hijjah"}};function hname(i){var l=window.waqqatLanguage;return (hijriNames[l]&&hijriNames[l][i])||names[i]}
function parts(date){var out={};hijriFmt.formatToParts(date).forEach(function(p){if(["day","month","year"].indexOf(p.type)>=0)out[p.type]=parseInt(p.value,10)});return out}
function utc(y,m,d){return new Date(Date.UTC(y,m-1,d))}
function fr(date){return new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(date)}function ar(date){var l=window.waqqatLanguage||"ar",locale=l==="fr"?"fr-FR":l==="en"?"en-GB":"ar-DZ";return new Intl.DateTimeFormat(locale,{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(date)}function both(date){var l=window.waqqatLanguage||"ar",secondary=l==="fr"?new Intl.DateTimeFormat("ar-DZ",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(date):fr(date);return "<span>"+ar(date)+"</span><small class=\"date-secondary\" dir=\"ltr\">"+secondary+"</small>"}function hijriLabel(date){var p=parts(date),l=window.waqqatLanguage||"ar",locale=l==="fr"?"fr-FR":l==="en"?"en-GB":"ar-DZ",wd=new Intl.DateTimeFormat(locale,{weekday:"long",timeZone:"UTC"}).format(date),suffix=l==="ar"?" هـ":" AH";return wd+" · "+number.format(p.day)+" "+hname(p.month)+" "+number.format(p.year)+suffix}
function startOf(date){return utc(date.getUTCFullYear(),date.getUTCMonth()+1,date.getUTCDate())}
var select=document.getElementById("hijriYear"),horizon=document.getElementById("eventHorizon");
if(select){
 var localNow=new Date(),todayNoon=utc(localNow.getFullYear(),localNow.getMonth()+1,localNow.getDate()),hpToday=parts(todayNoon),currentHijri=hpToday.year,hi=document.getElementById("todayHijri");if(hi)hi.textContent=new Intl.DateTimeFormat("ar-DZ",{weekday:"long",timeZone:"UTC"}).format(todayNoon)+" · "+number.format(hpToday.day)+" "+hname(hpToday.month)+" "+number.format(hpToday.year)+" هـ · أمّ القرى";for(var yy=currentHijri-1;yy<=currentHijri+100;yy++){var op=document.createElement("option");op.value=yy;op.textContent=number.format(yy)+" هـ";if(yy===currentHijri)op.selected=true;select.appendChild(op)}
 var islamicEvents=[
  [1,1,"رأس السنة الهجرية · غرة محرّم","🌙","إسلامية","بداية السنة الهجرية؛ يثبت دخول الشهر بالإعلان الشرعي."],
  [1,10,"عاشوراء","🕌","إسلامية","اليوم العاشر من محرّم؛ قد يختلف التاريخ يوماً بحسب ثبوت الهلال."],
  [3,12,"المولد النبوي الشريف","🕋","إسلامية / ثقافية","تاريخ إحيائه يختلف بين البلدان والجهات؛ اعتمد التقويم المحلي."],
  [7,27,"ذكرى الإسراء والمعراج","✨","إسلامية","التأريخ في 27 رجب شائع؛ ثبوت اليوم محل اختلاف."],
  [8,15,"النصف من شعبان","🌟","إسلامية / روايات","مناسبة يحييها بعض المجتمعات؛ ليست موحدة في جميع البلدان."],
  [9,1,"دخول شهر رمضان","🌙","إسلامية","بداية الصيام مرتبطة بإعلان رؤية الهلال في الجزائر."],
  [9,17,"ذكرى بدر · 17 رمضان","📜","تاريخية","التاريخ الميلادي تقديري."],
  [9,27,"ليلة 27 رمضان · تحرّي ليلة القدر","✨","إسلامية","ليلة 27 من الليالي المشهورة بالتحري؛ وتُطلب ليلة القدر في العشر الأواخر."],
  [10,1,"عيد الفطر","🌙","إسلامية رسمية","يتأكد الموعد بإعلان الجهة الرسمية بعد تحري الهلال."],
  [12,8,"يوم التروية","🕋","مناسك الحج","اليوم الثامن من ذي الحجة."],
  [12,9,"يوم عرفة","🕋","مناسك الحج","التاريخ المحلي يتبع ثبوت الشهر."],
  [12,10,"عيد الأضحى","🐑","إسلامية رسمية","اعتمد الإعلان الرسمي في الجزائر."],
  [12,11,"أيام التشريق","🌙","إسلامية","تبدأ في 11 وتستمر إلى 13 ذي الحجة."]
 ];
 var national=[
  [1,1,"رأس السنة الميلادية","🎉"],[1,12,"يناير · السنة الأمازيغية","ⵣ"],[2,18,"اليوم الوطني للشهيد","🇩🇿"],
  [3,19,"عيد النصر","🇩🇿"],[5,1,"عيد العمال","⚒️"],[7,5,"عيد الاستقلال والشباب · 5 جويلية 1962","🇩🇿"],
  [8,20,"اليوم الوطني للمجاهد","🇩🇿"],[10,17,"اليوم الوطني للهجرة","🇩🇿"],[11,1,"ذكرى اندلاع ثورة التحرير · 1 نوفمبر 1954","🇩🇿"]
 ];
 var agri=[[1,4,"سعد الذابح · تيسمسيلت","🌾"],[1,14,"بداية فترة الليالي السود · رواية المدية","🌙"],[1,17,"سعد بلع · تيسمسيلت","🌾"],[1,30,"سعد السعود · تيسمسيلت","🌱"],[2,3,"بداية العزارة · رواية المدية","❄️"],[2,12,"سعد الأخبية · تيسمسيلت","🌱"],[2,14,"بداية فترة العنز · رواية المدية؛ تختلف عن قرّة العنزة في روايات أخرى","❄️"],[2,20,"جمرة الهواء · رواية المدية","🔥"],[2,27,"جمرة الماء · رواية المدية","💧"],[2,28,"دخول الربيع الفلاحي · تيسمسيلت والمدية","🌱"],[3,6,"جمرة التراب · رواية المدية","🌍"],[3,10,"بداية الحسوم · رواية المدية","🌬️"],[4,27,"النيسان · تاريخ مختلف عليه في رزنامة 2023","🌧️"],[5,30,"دخول الصيف الفلاحي · رواية تيسمسيلت","☀️"],[7,25,"أوسو / أصاميم · دخول الفترة الحارة، روايات محلية","🔥"],[8,30,"دخول الخريف الفلاحي · رواية تيسمسيلت","🍂"],[11,29,"دخول الشتاء الفلاحي · رواية تيسمسيلت","❄️"],[12,25,"بداية الليالي البيض · رواية المدية","🌙"]];
 function render(){
  var hy=Number(select.value),center=Math.floor(622+(hy-1)*354.367/365.242),groups=Array.from({length:12},function(){return []});
  for(var t=Date.UTC(center-1,0,1);t<Date.UTC(center+3,0,1);t+=86400000){var d=new Date(t),p=parts(d);if(p.year===hy&&p.month>=1&&p.month<=12)groups[p.month-1].push(d)}
  var body=document.getElementById("hijriMonths");
  body.innerHTML=groups.map(function(ds,i){return "<tr><td><b>"+names[i+1]+"</b></td><td>"+(ds.length?both(ds[0]):"—")+"</td><td>"+(ds.length?both(ds[ds.length-1]):"—")+"</td><td>"+(ds.length?number.format(ds.length):"—")+"</td></tr>"}).join("");
  var first=groups[0][0],last=groups[11][groups[11].length-1];if(!first||!last){document.getElementById("eventsList").innerHTML="<p>تعذر استخراج السنة الهجرية في هذا المتصفح.</p>";return}var daysTotal=groups.reduce(function(a,b){return a+b.length},0),solarYear=first.getUTCFullYear(),leap=(solarYear%4===0&&solarYear%100!==0)||solarYear%400===0;document.getElementById("hijriStats").innerHTML='<div class="stat"><small>مجموع أيام السنة القمرية</small><b>'+number.format(daysTotal)+' يوماً</b></div><div class="stat"><small>السنة الشمسية المدنية '+solarYear+'</small><b>'+number.format(leap?366:365)+' يوماً</b></div><div class="stat"><small>المقابل الميلادي</small><b>'+both(first)+' – '+both(last)+'</b></div>';
  var rawNow=new Date(),today=utc(rawNow.getFullYear(),rawNow.getMonth()+1,rawNow.getDate()),horizonYears=horizon?Number(horizon.value)||1:1,end=utc(today.getUTCFullYear()+horizonYears,today.getUTCMonth()+1,today.getUTCDate()),events=[];
  for(var t=today.getTime();t<=end.getTime();t+=86400000){var day=new Date(t),hp=parts(day);islamicEvents.forEach(function(e){if(hp.month===e[0]&&hp.day===e[1])events.push({title:e[2],icon:e[3],kind:e[4],note:e[5],date:day})})}
  for(var gy=today.getUTCFullYear();gy<=end.getUTCFullYear();gy++){
   national.forEach(function(e){var dt=utc(gy,e[0],e[1]);if(dt>=today&&dt<=end)events.push({title:e[2],icon:e[3],kind:"وطني · الجزائر",note:"موعد مدني ثابت سنوياً.",date:dt})});
   agri.forEach(function(e){var dt=utc(gy,e[0],e[1]);if(dt>=today&&dt<=end)events.push({title:e[2],icon:e[3],kind:"فلاحي · رواية تيسمسيلت",note:"منازل موسمّية بحسب الدراسة المحلية؛ قد تختلف إقليمياً.",date:dt})});
  }
  events.sort(function(a,b){return a.date-b.date});var week=[];
  document.getElementById("eventsList").innerHTML=events.map(function(e){
   var delta=Math.round((e.date-today)/86400000),soon=delta===7;if(soon)week.push(e);
   return '<article class="event-row '+(soon?"soon":"")+'"><span class="event-icon">'+e.icon+'</span><div><div class="event-title">'+e.title+'<small>'+e.kind+' · '+e.note+'</small></div></div><div class="event-date">'+both(e.date)+'<small class="date-secondary">'+hijriLabel(e.date)+'</small></div><span class="event-count">'+(delta<0?"انقضت":delta===0?"اليوم":"بعد "+number.format(delta)+" يوماً")+'</span></article>'
  }).join("");
  document.getElementById("alertArea").innerHTML=week.map(function(e){return '<div class="alert-banner"><strong>✨ تذكير قبل أسبوع: '+e.title+'</strong><span>الموعد المتوقع '+fr(e.date)+' · '+e.kind+'. التاريخ الهجري تقديري حتى الإعلان المحلي.</span></div>'}).join("");
  if(week.length&&("Notification" in window)&&Notification.permission==="granted"){
   var key=week.map(function(e){return e.title+e.date.toISOString().slice(0,10)}).join("|");
   if(localStorage.getItem("waqqat-last-alert")!==key){week.forEach(function(e){new Notification("تذكير · "+e.title,{body:"بقي أسبوع على الموعد المتوقع · "+fr(e.date)})});localStorage.setItem("waqqat-last-alert",key)}
  }
 }
 select.addEventListener("change",render);if(horizon)horizon.addEventListener("change",render);window.waqqatRefresh=render;render();function refreshAtMidnight(){var n=new Date(),next=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,2);setTimeout(function(){render();refreshAtMidnight()},Math.max(1000,next-n))}refreshAtMidnight();
 var alertButton=document.getElementById("enableAlerts");
 alertButton.addEventListener("click",async function(){if(!("Notification" in window)){alert("إشعارات المتصفح غير متاحة في هذا السياق؛ سيظهر التذكير المرئي داخل التقويم عند فتحه.");return}try{var p=await Notification.requestPermission();alertButton.textContent=p==="granted"?"✓ التذكير مفعّل":"التذكير المرئي داخل التطبيق"}catch(e){alertButton.textContent="التذكير المرئي داخل التطبيق"}});
}
var eclipseData=[
 ["2027-02-06","كسوف شمسي حلقي","المسار الحلقي في أميركا الجنوبية؛ الجزئي في أجزاء من أفريقيا.","https://eclipse.gsfc.nasa.gov/SEpath/SEpath.html"],
 ["2027-02-20","خسوف قمري شبه ظلي","مرئي في أفريقيا ومناطق واسعة أخرى.","https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html?hidemenu=true"],
 ["2027-08-02","كسوف شمسي كلي","مسار الكلية يشمل شمال أفريقيا ومنه الجزائر؛ الرؤية الدقيقة حسب المدينة.","https://science.nasa.gov/eclipses/future-eclipses/"],
 ["2027-08-17","خسوف قمري شبه ظلي","راجع جداول NASA لتفاصيل الرؤية المحلية.","https://science.nasa.gov/eclipses/future-eclipses/"],
 ["2028-01-12","خسوف قمري جزئي","مرئي في أفريقيا ومناطق أخرى.","https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html?hidemenu=true"],
 ["2028-01-26","كسوف شمسي حلقي","المسار الحلقي بعيد عن الجزائر؛ الرؤية الجزئية محلية.","https://eclipse.gsfc.nasa.gov/SEpath/SEpath.html"],
 ["2028-07-06","خسوف قمري جزئي","مرئي في أفريقيا ومناطق أخرى.","https://eclipse.gsfc.nasa.gov/LEdecade/LEdecade2021.html?hidemenu=true"],
 ["2028-07-22","كسوف شمسي كلي","مسار الكسوف في أستراليا؛ غير مرئي من الجزائر.","https://eclipse.gsfc.nasa.gov/OH/OH2028.html"],
 ["2028-12-31","خسوف قمري كلي","متوقع أن يُرى من أفريقيا؛ التوقيت حسب المدينة.","https://eclipse.gsfc.nasa.gov/OH/OH2028.html"],
 ["2029-01-14","كسوف شمسي جزئي","حدث فلكي عالمي؛ راجع خريطة NASA للتحقق من نطاق الرؤية.","https://eclipse.gsfc.nasa.gov/OH/OH2029.html"],
 ["2029-06-12","كسوف شمسي جزئي","حدث فلكي عالمي؛ الرؤية محلية.","https://eclipse.gsfc.nasa.gov/OH/OH2029.html"],
 ["2029-06-26","خسوف قمري كلي","راجع جدول NASA لمعرفة مناطق الرؤية.","https://eclipse.gsfc.nasa.gov/OH/OH2029.html"],
 ["2029-07-11","كسوف شمسي جزئي","حدث فلكي عالمي؛ الرؤية محلية.","https://eclipse.gsfc.nasa.gov/OH/OH2029.html"],
 ["2029-12-05","كسوف شمسي جزئي","حدث فلكي عالمي؛ الرؤية محلية.","https://eclipse.gsfc.nasa.gov/OH/OH2029.html"],
 ["2029-12-20","خسوف قمري كلي","راجع جدول NASA لمعرفة مناطق الرؤية.","https://eclipse.gsfc.nasa.gov/OH/OH2029.html"],
 ["2030-06-01","كسوف شمسي حلقي","المسار الحلقي في آسيا الوسطى؛ الرؤية الجزئية قد تختلف محلياً.","https://eclipse.gsfc.nasa.gov/OH/OH2030.html"],
 ["2030-06-15","خسوف قمري جزئي","راجع جدول NASA لمعرفة مناطق الرؤية.","https://eclipse.gsfc.nasa.gov/OH/OH2030.html"],
 ["2030-11-25","كسوف شمسي كلي","مسار الكلية في نصف الكرة الجنوبي؛ غير مرئي من الجزائر.","https://eclipse.gsfc.nasa.gov/OH/OH2030.html"],
 ["2030-12-09","خسوف قمري شبه ظلي","راجع جدول NASA لمعرفة مناطق الرؤية.","https://eclipse.gsfc.nasa.gov/OH/OH2030.html"]
];
var eclipseRows=document.getElementById("eclipseRows");
if(eclipseRows)eclipseRows.innerHTML=eclipseData.map(function(e){var dt=new Date(e[0]+"T00:00:00Z");return "<tr data-order=\""+e[0]+"\"><td>"+both(dt)+"</td><td>"+e[1]+"</td><td>"+e[2]+' <a target="_blank" rel="noreferrer" href="'+e[3]+'">NASA ↗</a></td></tr>'}).join("");
var seasonData=[
["2026-03-20","الاعتدال الربيعي","15:46 بتوقيت الجزائر"],["2026-06-21","الانقلاب الصيفي","09:24 بتوقيت الجزائر"],["2026-09-23","الاعتدال الخريفي","01:05 بتوقيت الجزائر"],["2026-12-21","الانقلاب الشتوي","21:50 بتوقيت الجزائر"],
["2027-03-20","الاعتدال الربيعي","21:25 بتوقيت الجزائر"],["2027-06-21","الانقلاب الصيفي","15:11 بتوقيت الجزائر"],["2027-09-23","الاعتدال الخريفي","07:02 بتوقيت الجزائر"],["2027-12-22","الانقلاب الشتوي","03:42 بتوقيت الجزائر"],
["2028-03-20","الاعتدال الربيعي","03:17 بتوقيت الجزائر"],["2028-06-20","الانقلاب الصيفي","21:02 بتوقيت الجزائر"],["2028-09-22","الاعتدال الخريفي","12:45 بتوقيت الجزائر"],["2028-12-21","الانقلاب الشتوي","09:19 بتوقيت الجزائر"]
];
if(eclipseRows)eclipseRows.innerHTML+=seasonData.map(function(e){var dt=new Date(e[0]+"T00:00:00Z");return "<tr data-order=\""+e[0]+"\"><td>"+both(dt)+"</td><td>"+e[1]+"</td><td>"+e[2]+' · لحظة فلكية عالمية محوّلة للجزائر <a target="_blank" rel="noreferrer" href="https://aa.usno.navy.mil/calculated/seasons">USNO ↗</a></td></tr>'}).join("");if(eclipseRows){Array.from(eclipseRows.querySelectorAll("tr")).sort(function(a,b){return a.dataset.order.localeCompare(b.dataset.order)}).forEach(function(r){eclipseRows.appendChild(r)})}var skyInput=document.getElementById("skyDate");
function moon(date){var cycle=29.530588853,age=((date.getTime()-Date.UTC(2000,0,6,18,14))/86400000%cycle+cycle)%cycle,p=age/cycle,illum=(1-Math.cos(2*Math.PI*p))/2;var labels=["محاق","هلال متزايد","التربيع الأول","أحدب متزايد","بدر","أحدب متناقص","التربيع الأخير","هلال متناقص"],icons=["🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘"],i=Math.floor(p*8+.5)%8;return {age:age,pct:illum*100,label:labels[i],icon:icons[i]}}
function solar(date,lat,lon){var n=Math.floor((Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())-Date.UTC(date.getUTCFullYear(),0,0))/86400000),g=2*Math.PI/365*(n-1),eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g)),dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g),phi=lat*Math.PI/180,cosH=Math.cos(90.833*Math.PI/180)/(Math.cos(phi)*Math.cos(dec))-Math.tan(phi)*Math.tan(dec);if(cosH>1||cosH< -1)return null;var h=Math.acos(cosH)*180/Math.PI*4,noon=720-4*lon-eq;function time(m){m=Math.round(m+60);return String(Math.floor(m/60)%24).padStart(2,"0")+":"+String(m%60).padStart(2,"0")}return {rise:time(noon-h),set:time(noon+h),length:Math.round(h*2)}}
function zodiac(date){var x=(date.getUTCMonth()+1)*100+date.getUTCDate(),ranges=[[120,"الجدي"],[219,"الدلو"],[321,"الحوت"],[420,"الحمل"],[521,"الثور"],[622,"الجوزاء"],[723,"السرطان"],[823,"الأسد"],[923,"العذراء"],[1023,"الميزان"],[1122,"العقرب"],[1222,"القوس"],[1232,"الجدي"]];return ranges.find(function(r){return x<r[0]})[1]}
function skyRender(){if(!skyInput||!skyInput.value)return;var date=new Date(skyInput.value+"T21:00:00Z"),m=moon(date),glyph=document.getElementById("moonGlyph");glyph.textContent=m.icon;document.getElementById("moonSummary").innerHTML="<b>"+m.label+"</b><br>العمر التقريبي: "+m.age.toFixed(1)+" يوم · الإضاءة: "+m.pct.toFixed(0)+"٪";document.getElementById("moonIllum").style.width=m.pct+"%";var coord=document.getElementById("citySelect").value.split(","),sun=solar(date,Number(coord[0]),Number(coord[1]));document.getElementById("sunSummary").innerHTML=sun?'<div class="stat"><small>الشروق المحلي التقريبي</small><b>'+sun.rise+'</b></div><div class="stat"><small>الغروب المحلي التقريبي</small><b>'+sun.set+'</b></div><div class="stat"><small>طول النهار</small><b>'+Math.floor(sun.length/60)+' س '+sun.length%60+' د</b></div>':"لا تتوفر أوقات شروق وغروب لهذا التاريخ والعرض.";document.getElementById("zodiacSummary").innerHTML="<b>"+zodiac(date)+"</b><br>تقسيم شمسي استوائي اصطلاحي لهذا التاريخ.";var wd=document.getElementById("skyWeekday");if(wd)wd.textContent=ar(date)}
if(skyInput){var now=new Date();skyInput.value=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");skyRender();document.getElementById("skyUpdate").addEventListener("click",skyRender);document.getElementById("citySelect").addEventListener("change",skyRender);skyInput.addEventListener("change",skyRender)}
})();











