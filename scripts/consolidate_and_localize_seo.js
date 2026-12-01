const { Update, sequelize } = require('../models');

const REDUNDANT_CLONE_SLUGS = [
  'dholera-news-26-november-2026-land-prices-tata-fab-highway-guide',
  'dholera-news-27-november-2026-land-prices-tata-fab-highway-guide',
  'dholera-news-28-november-2026-land-prices-tata-fab-highway-guide',
  'dholera-news-29-november-2026-land-prices-tata-fab-highway-guide',
];

const DEC1_SLUG = 'dholera-news-1-december-2026-land-prices-tata-fab-expressway';
const NOV_JOURNEY_SLUG = 'dholera-november-2026-full-journey-diwali-pacham-land-news';

const DEC1_GU = {
  title_gu: 'ધોલેરા સમાચાર 1 ડિસેમ્બર 2026: જમીનના ભાવ, ટાટા ફેબ અને એક્સપ્રેસવે અપડેટ',
  content_gu: `<p class="lead"><strong>ધોલેરા સમાચાર 1 ડિસેમ્બર 2026 (26 નવેમ્બર – 1 ડિસેમ્બર સંગઠિત લાઇવ રિપોર્ટ):</strong> ગુજરાતના સૌથી મોટા ગ્રીનફિલ્ડ સ્માર્ટ સિટી ધોલેરા SIRમાં ડિસેમ્બરની શરૂઆત સાથે ઐતિહાસિક ઔદ્યોગિક ગતિ જોવા મળી રહી છે. ટાટા ઇલેક્ટ્રોનિક્સના ₹91,526 કરોડના સેમિકન્ડક્ટર ફેબની આસપાસ 66-હેક્ટર સ્પેશિયલ ઇકોનોમિક ઝોન (SEZ), 109 કિમી અમદાવાદ–ધોલેરા એક્સપ્રેસવે પર 45 મિનિટની કનેક્ટિવિટી અને નવાગામ ઇન્ટરનેશનલ એરપોર્ટની તૈયારીઓએ TP1 અને TP2 ના કલેક્ટર NA પ્લોટ્સમાં જબરદસ્ત માંગ ઊભી કરી છે.</p>

<h2>ધોલેરા SIR લાઇવ માઇલસ્ટોન લોગ (26 નવેમ્બર – 1 ડિસેમ્બર 2026)</h2>
<ul>
  <li><strong>26 નવેમ્બર:</strong> TP1 અને TP2 ના સ્પષ્ટ ટાઇટલ ધરાવતા ફાઇનલ પ્લોટ્સ (FP) માટે ફાસ્ટ-ટ્રેક કલેક્ટર NA રજિસ્ટ્રેશન ડેસ્કની શરૂઆત.</li>
  <li><strong>27–29 નવેમ્બર:</strong> ટાટા સેમિકન્ડક્ટર ક્લીનરૂમ વાઇબ્રેશન આઇસોલેશન પ્લિન્થ, લિથોગ્રાફી ફાઉન્ડેશન કેલિબ્રેશન અને નવાગામ એરપોર્ટ રનવે લાઇટિંગ પરીક્ષણો પૂર્ણ.</li>
  <li><strong>30 નવેમ્બર – 1 ડિસેમ્બર:</strong> 66-હેક્ટર સેમિકન્ડક્ટર SEZ માં સપ્લાય-ચેઇન ભાગીદારોની ઝડપી હિલચાલ અને અમદાવાદથી ધોલેરા 40–45 મિનિટના એક્સપ્રેસવે પ્રવાસથી રોકાણકારોની મુલાકાતમાં મોટો ઉછાળો.</li>
</ul>

<h2>ડિસેમ્બર 2026 ધોલેરા પ્લોટ ભાવ મેટ્રિક્સ (TP1, TP2 અને એક્સપ્રેસવે)</h2>
<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">ટાઉન પ્લાનિંગ ઝોન</th>
        <th class="border border-slate-300 p-3">ડિસેમ્બર 2026 ભાવ (₹ / ચો. વાર)</th>
        <th class="border border-slate-300 p-3">ઝોનિંગ અને સુવિધાઓ</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP1 રેસિડેન્શિયલ (ગેટેડ કલેક્ટર NA)</td>
        <td class="border border-slate-300 p-3">₹8,800 – ₹14,800</td>
        <td class="border border-slate-300 p-3">અંડરગ્રાઉન્ડ યુટિલિટીઝ, FSI 1.8–2.5</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP2 ઇન્ડસ્ટ્રિયલ (ટાટા ફેબ બેલ્ટ)</td>
        <td class="border border-slate-300 p-3">₹13,500 – ₹20,500</td>
        <td class="border border-slate-300 p-3">400kV પાવર અને CETP નેટવર્ક, વેરહાઉસિંગ ઝોન</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">એક્સપ્રેસવે કોમર્શિયલ કોરિડોર</td>
        <td class="border border-slate-300 p-3">₹16,800 – ₹27,500</td>
        <td class="border border-slate-300 p-3">હાઇ-ડેન્સિટી કોમર્શિયલ (FSI 5.0 સુધી), 70m રોડ ફ્રન્ટેજ</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">નવાગામ એરપોર્ટ અને એરોસિટી</td>
        <td class="border border-slate-300 p-3">₹14,800 – ₹23,500</td>
        <td class="border border-slate-300 p-3">હોસ્પિટાલિટી, એર કાર્ગો અને એવિએશન લોજિસ્ટિક્સ</td>
      </tr>
    </tbody>
  </table>
</div>
<p>સત્તાવાર ફાઇનલ પ્લોટ નકશા તપાસવા માટે અમારી <a href="/tp-maps">ધોલેરા TP મેપ્સ ડિરેક્ટરી</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ.</p>

<h2>જમીન ખરીદતા પહેલા 5 ફરજિયાત કાયદેસર તપાસ</h2>
<ol>
  <li><strong>DSIRDA ફાઇનલ પ્લોટ (F-Form) ખાતરી:</strong> <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> ના સત્તાવાર નકશામાં તમારો પ્લોટ TP1–TP6 માં આવે છે કે નહીં તે ચકાસો.</li>
  <li><strong>કલેક્ટર NA અને પ્લાન પાસ:</strong> સેક્શન 65 મુજબ રહેણાંક કે કોમર્શિયલ NA ઓર્ડર તપાસો.</li>
  <li><strong>7/12 ઉતારો અને 30 વર્ષનું ટાઇટલ સર્ચ:</strong> કોઈ પણ ગણોત કે બેંક બોજો ન હોવાની ખાતરી કરો.</li>
  <li><strong>સ્થળ પર બાઉન્ડ્રી પિલર અને પાકા રસ્તા:</strong> પ્લોટ પર કોંક્રીટ પિલર અને રોડ ફ્રન્ટેજ જાતે તપાસો.</li>
  <li><strong>સીધો રજિસ્ટર્ડ દસ્તાવેજ:</strong> પારદર્શક બેંક પેમેન્ટ દ્વારા સીધી નોંધણી કરાવો.</li>
</ol>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) સાથે સીધો સંપર્ક કરો</h3>
  <p class="text-slate-300 text-sm mb-4">ધોલેરા SIR TP1 અને TP2 માં સ્પષ્ટ ટાઇટલ ધરાવતા કલેક્ટર NA પ્લોટ્સના સાચા ભાવ અને 7/12 પેપર્સ માટે આજે જ સીધો સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મને%20ડિસેમ્બર%202026%20ધોલેરા%20પ્લોટ%20ભાવની%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp પર ભાવ મેળવો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ): ધોલેરા સમાચાર 1 ડિસેમ્બર 2026</h2>
<h3>ડિસેમ્બર 2026 માં ધોલેરામાં પ્લોટનો સાચો ભાવ શું ચાલે છે?</h3>
<p>TP1 રેસિડેન્શિયલ કલેક્ટર NA પ્લોટ્સ ₹8,800–₹14,800/ચો.વાર, TP2 ઇન્ડસ્ટ્રિયલ ₹13,500–₹20,500/ચો.વાર અને એક્સપ્રેસવે કોમર્શિયલ ₹16,800–₹27,500/ચો.વારની રેન્જમાં છે.</p>
<h3>અમદાવાદથી ધોલેરા એક્સપ્રેસવે પર કેટલો સમય લાગે છે?</h3>
<p>109 કિમીના 6-લેન અમદાવાદ–ધોલેરા એક્સપ્રેસવે દ્વારા સરદાર પટેલ રિંગ રોડથી ધોલેરા SIR માત્ર 40–45 મિનિટમાં પહોંચી શકાય છે.</p>
<h3>શું TP સ્કીમ બહારની ખેતીની જમીન ખરીદવી સુરક્ષિત છે?</h3>
<p>નહીં, સુરક્ષિત રોકાણ માટે હંમેશા TP1–TP6 માં ફાઇનલ પ્લોટ (FP) અને કલેક્ટર NA મંજૂરી ધરાવતી જમીન જ પસંદ કરવી જોઈએ.</p>`,
};

const DEC1_HI = {
  title_hi: 'धोलेरा न्यूज़ 1 दिसंबर 2026: जमीन के दाम, टाटा फैब और एक्सप्रेसवे अपडेट',
  content_hi: `<p class="lead"><strong>धोलेरा न्यूज़ 1 दिसंबर 2026 (26 नवंबर – 1 दिसंबर समेकित लाइव रिपोर्ट):</strong> गुजरात की प्रमुख ग्रीनफील्ड स्मार्ट सिटी धोलेरा SIR में दिसंबर की शुरुआत के साथ औद्योगिक और रियल एस्टेट गति नई ऊंचाई पर पहुंच गई है। टाटा इलेक्ट्रॉनिक्स के ₹91,526 करोड़ के सेमीकंडक्टर फैब और उसके 66-हेक्टेयर SEZ, 109 किमी अहमदाबाद–धोलेरा एक्सप्रेसवे से 45 मिनट की सीधी कनेक्टिविटी तथा नवागाम इंटरनेशनल एयरपोर्ट की तैयारियों के कारण TP1 और TP2 के कलेक्टर NA प्लॉट्स में भारी निवेश देखा जा रहा है।</p>

<h2>धोलेरा SIR लाइव माइलस्टोन लॉग (26 नवंबर – 1 दिसंबर 2026)</h2>
<ul>
  <li><strong>26 नवंबर:</strong> TP1 और TP2 में क्लियर-टाइटल फाइनल प्लॉट्स (FP) के लिए फास्ट-ट्रैक कलेक्टर NA रजिस्ट्री कैंप शुरू।</li>
  <li><strong>27–29 नवंबर:</strong> टाटा सेमीकंडक्टर क्लीनरूम वाइब्रेशन आइसोलेशन प्लिंथ, लिथोग्राफी फाउंडेशन और नवागाम एयरपोर्ट रनवे लाइटिंग परीक्षण पूरे।</li>
  <li><strong>30 नवंबर – 1 दिसंबर:</strong> 66-हेक्टेयर सेमीकंडक्टर SEZ में सप्लाई-चेन कंपनियों का विस्तार और अहमदाबाद–धोलेरा एक्सप्रेसवे पर 40–45 मिनट के सफर से साइट विजिट में तेज उछाल।</li>
</ul>

<h2>दिसंबर 2026 धोलेरा प्लॉट रेट मैट्रिक्स (TP1, TP2 व एक्सप्रेसवे)</h2>
<div class="table-responsive my-6">
  <table class="table-auto w-full border-collapse border border-slate-300 text-left text-sm">
    <thead class="bg-slate-100">
      <tr>
        <th class="border border-slate-300 p-3">टाउन प्लानिंग ज़ोन</th>
        <th class="border border-slate-300 p-3">दिसंबर 2026 रेट (₹ / वर्ग गज)</th>
        <th class="border border-slate-300 p-3">ज़ोनिंग और सुविधाएं</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP1 रेजिडेंशियल (गेटेड कलेक्टर NA)</td>
        <td class="border border-slate-300 p-3">₹8,800 – ₹14,800</td>
        <td class="border border-slate-300 p-3">अंडरग्राउंड यूटिलिटीज, FSI 1.8–2.5</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">TP2 इंडस्ट्रियल (टाटा फैब बेल्ट)</td>
        <td class="border border-slate-300 p-3">₹13,500 – ₹20,500</td>
        <td class="border border-slate-300 p-3">400kV पावर, CETP लाइन और वेयरहाउसिंग</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">एक्सप्रेसवे कमर्शियल कॉरिडोर</td>
        <td class="border border-slate-300 p-3">₹16,800 – ₹27,500</td>
        <td class="border border-slate-300 p-3">हाई-डेंसिटी कमर्शियल (FSI 5.0 तक), 70m रोड फ्रंटेज</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-3 font-semibold">नवागाम एयरपोर्ट व एरोसिटी</td>
        <td class="border border-slate-300 p-3">₹14,800 – ₹23,500</td>
        <td class="border border-slate-300 p-3">हॉस्पिटैलिटी, एयर कार्गो व लॉजिस्टिक्स</td>
      </tr>
    </tbody>
  </table>
</div>
<p>आधिकारिक सेक्टर और रोड चौड़ाई देखने के लिए हमारी <a href="/tp-maps">धोलेरा TP मैप्स डायरेक्टरी</a> और <a href="/projects">वेरिफाइड धोलेरा प्रोजेक्ट्स</a> देखें।</p>

<h2>जमीन खरीदने से पहले 5 जरूरी कानूनी जांच</h2>
<ol>
  <li><strong>DSIRDA फाइनल प्लॉट (F-Form) जांच:</strong> <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> के आधिकारिक मानचित्र में फाइनल प्लॉट नंबर सत्यापित करें।</li>
  <li><strong>कलेक्टर NA और प्लान पास:</strong> सेक्शन 65 के तहत रेजिडेंशियल/कमर्शियल NA ऑर्डर की कॉपी जांचें।</li>
  <li><strong>7/12 रिकॉर्ड और 30-वर्षीय टाइटल सर्च:</strong> सुनिश्चित करें कि जमीन पर कोई कानूनी विवाद या बैंक ऋण नहीं है।</li>
  <li><strong>साइट पर बाउंड्री स्टोन और रोड कनेक्टिविटी:</strong> मौके पर जाकर पक्के पत्थर और सड़क की जांच करें।</li>
  <li><strong>डायरेक्ट रजिस्टर्ड सेल डीड (दस्तावेज):</strong> पारदर्शी बैंकिंग पेमेंट के साथ तुरंत रजिस्ट्री कराएं।</li>
</ol>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) से सीधा संपर्क करें</h3>
  <p class="text-slate-300 text-sm mb-4">धोलेरा SIR TP1 और TP2 में क्लियर-टाइटल कलेक्टर NA प्लॉट्स की सही कीमत और 7/12 दस्तावेजों के लिए सीधे संपर्क करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मुझे%20दिसंबर%202026%20धोलेरा%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp पर रेट पाएं</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ): धोलेरा न्यूज़ 1 दिसंबर 2026</h2>
<h3>दिसंबर 2026 में धोलेरा प्लॉट रेट क्या हैं?</h3>
<p>TP1 रेजिडेंशियल कलेक्टर NA प्लॉट्स ₹8,800–₹14,800/वर्ग गज, TP2 इंडस्ट्रियल ₹13,500–₹20,500/वर्ग गज और एक्सप्रेसवे कमर्शियल ₹16,800–₹27,500/वर्ग गज के बीच हैं।</p>
<h3>अहमदाबाद से धोलेरा एक्सप्रेसवे द्वारा कितना समय लगता है?</h3>
<p>109 किमी 6-लेन एक्सप्रेसवे से अहमदाबाद (सरदार पटेल रिंग रोड) से धोलेरा SIR मात्र 40–45 मिनट में पहुंचा जा सकता है।</p>
<h3>क्या TP स्कीम के बाहर की कृषि भूमि खरीदना सुरक्षित है?</h3>
<p>रिटेल निवेशकों को केवल TP1–TP6 के भीतर DSIRDA स्वीकृत फाइनल प्लॉट और कलेक्टर NA भूमि ही खरीदनी चाहिए।</p>`,
};

const NOV_JOURNEY_GU = {
  title_gu: 'ધોલેરા નવેમ્બર 2026 સંપૂર્ણ સફર: દિવાળી, બેસતું વર્ષ, લાભ પાંચમ મુહૂર્ત અને નવા સમાચાર',
  content_gu: `<p class="lead"><strong>ધોલેરા નવેમ્બર 2026 (1 નવેમ્બર થી 30 નવેમ્બર સંપૂર્ણ સફર):</strong> ગુજરાતના રિયલ એસ્ટેટ ઇતિહાસમાં નવેમ્બર 2026 અત્યંત મહત્વનો મહિનો રહ્યો છે. 1 નવેમ્બરના ટાઇટલ વેરિફિકેશનથી શરૂ થઈને <strong>દિવાળી (9 નવેમ્બર)</strong>, <strong>ગુજરાતી નવું વર્ષ / બેસતું વર્ષ (11 નવેમ્બર)</strong> અને <strong>લાભ પાંચમ મુહૂર્ત (14 નવેમ્બર)</strong> ના શુભ બુકિંગ્સ બાદ મહિનાના ઉત્તરાર્ધમાં ટાટા સેમિકન્ડક્ટર ફેબ અને અમદાવાદ–ધોલેરા એક્સપ્રેસવેના મોટા સમાચારોએ ધોલેરાના પ્લોટ્સમાં અભૂતપૂર્વ તેજી લાવી દીધી.</p>

<h2>તબક્કો 1 અને 2 (1–14 નવેમ્બર): દિવાળી, બેસતું વર્ષ અને લાભ પાંચમ મુહૂર્તની તેજી</h2>
<p>ગુજરાતી વેપારીઓ અને NRI પરિવારો માટે દિવાળી અને બેસતું વર્ષ નવા રોકાણનો શ્રેષ્ઠ સમય હોય છે. 9 નવેમ્બરે દિવાળી, 11 નવેમ્બરે બેસતું વર્ષ અને 14 નવેમ્બરે <strong>લાભ પાંચમ મુહૂર્તે</strong> TP1 અને એક્સપ્રેસવે કોરિડોરમાં કલેક્ટર NA પ્લોટ્સના સૌથી વધુ દસ્તાવેજ નોંધાયા. ખરીદદારોએ <a href="/tp-maps">ધોલેરા TP મેપ્સ</a> તપાસીને સ્પષ્ટ 7/12 ટાઇટલ પ્લોટ્સ પસંદ કર્યા.</p>

<h2>તબક્કો 3 અને 4 (15–30 નવેમ્બર): ટાટા ફેબ, એક્સપ્રેસવે અને એરપોર્ટ સમાચાર</h2>
<ul>
  <li><strong>15–22 નવેમ્બર:</strong> TP2 માં ટાટા સેમિકન્ડક્ટર ફેબના 66-હેક્ટર SEZ અને ક્લીનરૂમ માળખાની ગતિથી ઔદ્યોગિક માંગમાં ઉછાળો.</li>
  <li><strong>23–26 નવેમ્બર:</strong> એક્સપ્રેસવે સેફ્ટી ઓડિટ, નવાગામ એરપોર્ટ ATC ટાવર હેન્ડઓવર અને TP1 સ્માર્ટ કેનાલ પ્રેશર ટેસ્ટિંગ સફળ.</li>
  <li><strong>27–30 નવેમ્બર:</strong> લિથોગ્રાફી ફાઉન્ડેશન, 45 મિનિટ એક્સપ્રેસવે કનેક્ટિવિટી અને કલેક્ટર NA રજિસ્ટ્રેશન કેમ્પથી ડિસેમ્બર પહેલાં જ ભાવમાં મજબૂતી.</li>
</ul>

<p>વધુ રોકાણ વિશ્લેષણ માટે અમારી <a href="/investment-guide">ધોલેરા ઇન્વેસ્ટમેન્ટ ગાઇડ</a> અને <a href="/projects">વેરિફાઇડ પ્રોજેક્ટ્સ</a> જુઓ. <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DICDL</a> અને <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> ના નિયમો અનુસાર હંમેશા NA અને F-Form ચકાસીને જ રોકાણ કરો.</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">નરેશ ગોહેલ (+91 82004 48270) — ડાયરેક્ટ ધોલેરા એડવાઇઝરી</h3>
  <p class="text-slate-300 text-sm mb-4">લાભ પાંચમ ચૂકી ગયા હોવ કે ડિસેમ્બરમાં રોકાણ કરવાનું વિચારી રહ્યા હોવ — TP1 અને TP2 ના ક્લિયર-ટાઇટલ કલેક્ટર NA પ્લોટ્સ માટે સીધો સંપર્ક કરો.</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 કૉલ +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=નમસ્તે%20નરેશભાઈ,%20મેં%20નવેમ્બર%202026%20જર્ની%20બ્લોગ%20વાંચ્યો%20અને%20પ્લોટ%20માહિતી%20જોઈએ%20છે." target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp કરો</a>
  </div>
</div>

<h2>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</h2>
<h3>નવેમ્બર 2026 માં દિવાળી અને લાભ પાંચમે ધોલેરામાં કેમ ભારે બુકિંગ થયું?</h3>
<p>શુભ મુહૂર્ત સાથે અમદાવાદ–ધોલેરા એક્સપ્રેસવે અને ટાટા સેમિકન્ડક્ટર ફેબની જમીની પ્રગતિએ રોકાણકારોનો વિશ્વાસ અનેકગણો વધાર્યો.</p>
<h3>શું ડિસેમ્બરમાં પણ ધોલેરા પ્લોટ ખરીદવા યોગ્ય છે?</h3>
<p>હા, સેમિકન્ડક્ટર ફેબ અને એરપોર્ટનું વ્યાવસાયિક સંચાલન શરૂ થાય તે પહેલાં TP1–TP2 ના કલેક્ટર NA પ્લોટ્સમાં પ્રવેશ કરવો લાંબા ગાળાના વળતર માટે ઉત્તમ તક છે.</p>`,
};

const NOV_JOURNEY_HI = {
  title_hi: 'धोलेरा नवंबर 2026 पूरा सफर: दिवाली, गुजराती नववर्ष, लाभ पांचम मुहूर्त और बड़ी खबरें',
  content_hi: `<p class="lead"><strong>धोलेरा नवंबर 2026 (1 नवंबर से 30 नवंबर संपूर्ण सफर):</strong> गुजरात रियल एस्टेट के लिए नवंबर 2026 ऐतिहासिक बदलाव का महीना साबित हुआ। 1 नवंबर को कानूनी टाइटल जांच से शुरू होकर <strong>दिवाली (9 नवंबर)</strong>, <strong>गुजराती नववर्ष / बेस्तु वर्ष (11 नवंबर)</strong> और <strong>लाभ पांचम मुहूर्त (14 नवंबर)</strong> की रिकॉर्ड बुकिंग के बाद महीने के दूसरे हिस्से में टाटा सेमीकंडक्टर फैब और अहमदाबाद–धोलेरा एक्सप्रेसवे की खबरों ने बाजार को नई रफ्तार दी।</p>

<h2>फेज 1 व 2 (1–14 नवंबर): दिवाली, बेस्तु वर्ष और लाभ पांचम मुहूर्त बूम</h2>
<p>9 नवंबर को दिवाली, 11 नवंबर को गुजराती नववर्ष (बेस्तु वर्ष) और 14 नवंबर को <strong>लाभ पांचम मुहूर्त</strong> पर व्यापारिक परिवारों और NRI निवेशकों ने TP1 व एक्सप्रेसवे कॉरिडोर में बड़ी संख्या में कलेक्टर NA प्लॉट्स की रजिस्ट्री करवाई। खरीदारों ने <a href="/tp-maps">धोलेरा TP मैप्स</a> के जरिए फाइनल प्लॉट सत्यापित किए।</p>

<h2>फेज 3 व 4 (15–30 नवंबर): सेमीकंडक्टर फैब, एक्सप्रेसवे और एयरपोर्ट अपडेट</h2>
<ul>
  <li><strong>15–22 नवंबर:</strong> TP2 में टाटा सेमीकंडक्टर फैब के 66-हेक्टेयर SEZ और इंडस्ट्रियल कॉरिडोर में तेज मांग।</li>
  <li><strong>23–26 नवंबर:</strong> एक्सप्रेसवे सेफ्टी ऑडिट, नवागाम एयरपोर्ट ATC टावर हैंडओवर और TP1 स्मार्ट कैनाल टेस्टिंग सफल।</li>
  <li><strong>27–30 नवंबर:</strong> क्लीनरूम टूलिंग कैलिब्रेशन, 45 मिनट एक्सप्रेसवे कनेक्टिविटी और कलेक्टर NA कैंप से दिसंबर से पहले दामों में मजबूती।</li>
</ul>

<p>संपूर्ण रिटर्न विश्लेषण के लिए हमारी <a href="/investment-guide">धोलेरा इन्वेस्टमेंट गाइड</a> और <a href="/projects">वेरिफाइड प्रोजेक्ट्स</a> देखें। <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DICDL</a> और <a href="https://dholera.gujarat.gov.in" target="_blank" rel="noopener noreferrer">DSIRDA</a> के अनुसार हमेशा NA और F-Form की पुष्टि करें।</p>

<div class="my-8 p-6 bg-slate-900 text-white rounded-2xl border border-amber-500/40 shadow-xl">
  <h3 class="text-2xl font-bold text-white mb-2">नरेश गोहेल (+91 82004 48270) — डायरेक्ट धोलेरा एडवाइजरी</h3>
  <p class="text-slate-300 text-sm mb-4">TP1 और TP2 में क्लियर-टाइटल कलेक्टर NA प्लॉट्स के दिसंबर रेट और 7/12 दस्तावेजों के लिए सीधे संपर्क करें।</p>
  <div class="flex flex-wrap gap-4">
    <a href="tel:+918200448270" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 text-slate-950 font-bold text-sm rounded-xl">📞 कॉल +91 82004 48270</a>
    <a href="https://wa.me/918200448270?text=नमस्ते%20नरेश%20जी,%20मैंने%20नवंबर%202026%20जर्नी%20ब्लॉग%20पढ़ा%20और%20प्लॉट%20रेट%20चाहिए।" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-bold text-sm rounded-xl">💬 WhatsApp करें</a>
  </div>
</div>

<h2>अक्सर पूछे जाने वाले प्रश्न (FAQ)</h2>
<h3>नवंबर 2026 में दिवाली और लाभ पांचम पर धोलेरा में इतनी बुकिंग क्यों हुई?</h3>
<p>शुभ मुहूर्त के साथ अहमदाबाद–धोलेरा एक्सप्रेसवे और टाटा सेमीकंडक्टर फैब की जमीनी प्रगति ने निवेशकों का भरोसा मजबूत किया।</p>
<h3>क्या दिसंबर में भी धोलेरा प्लॉट खरीदना सही है?</h3>
<p>जी हां, सेमीकंडक्टर प्लांट और एयरपोर्ट शुरू होने से पहले TP1–TP2 के कलेक्टर NA प्लॉट्स खरीदना दीर्घकालिक लाभ के लिए बेहतर विकल्प है।</p>`,
};

async function run() {
  try {
    await sequelize.authenticate();
    console.log('[DB] Connected.');

    // 1. Consolidate redundant Nov 26-29 daily clones (set published = 0 so sitemap & /blogs stay clean; Next.js handles 301 redirects)
    const [affected] = await Update.update(
      { published: false },
      { where: { slug: REDUNDANT_CLONE_SLUGS } }
    );
    console.log(`[1/3] Consolidated (unpublished for 301 redirect) ${affected} redundant daily clone(s).`);

    // 2. Upgrade Dec 1 Live Tracker with Nov 26-29 consolidated log + Gujarati & Hindi translations
    const dec1Post = await Update.findOne({ where: { slug: DEC1_SLUG } });
    if (dec1Post) {
      let updatedContent = dec1Post.content;
      const novConsolidationBlock = `
<div class="my-6 p-5 bg-slate-50 border border-slate-200 rounded-xl">
  <h3 class="font-bold text-slate-900 text-base mb-2">📌 Consolidated Live Tracker (26 Nov – 1 Dec 2026 Milestone Archive)</h3>
  <ul class="list-disc pl-5 space-y-1 text-sm text-slate-700">
    <li><strong>26 Nov 2026:</strong> Fast-track Collector NA single-window registration desks activated for demarcated TP1 & TP2 Final Plots.</li>
    <li><strong>27 Nov 2026:</strong> Precision cleanroom lithography foundation alignment initiated at Tata Electronics' TP2 fab complex.</li>
    <li><strong>28 Nov 2026:</strong> Active vibration isolation plinths passed compliance; NHAI freight staging verified 42-min Ahmedabad transit.</li>
    <li><strong>29 Nov 2026:</strong> First specialized cleanroom handling equipment shipments arrived; Navagam Airport Runway 1 lighting calibrated.</li>
    <li><strong>30 Nov – 1 Dec 2026:</strong> 66-hectare semiconductor SEZ supplier mobilization and heightened December Collector NA investor registrations.</li>
  </ul>
</div>`;

      if (!updatedContent.includes('Consolidated Live Tracker (26 Nov')) {
        updatedContent = updatedContent.replace(
          '<h2>Dholera News 1 December 2026 Land Rates:',
          `${novConsolidationBlock}\n\n<h2>Dholera News 1 December 2026 Land Rates:`
        );
      }

      await dec1Post.update({
        content: updatedContent,
        ...DEC1_GU,
        ...DEC1_HI,
      });
      console.log(`[2/3] Updated Dec 1 Live Tracker (ID ${dec1Post.id}) with Nov 26-29 consolidation + gu/hi translations.`);
    } else {
      console.warn(`[!] Could not find Dec 1 post with slug ${DEC1_SLUG}`);
    }

    // 3. Populate Gujarati & Hindi translations on November Full Journey blog
    const novJourneyPost = await Update.findOne({ where: { slug: NOV_JOURNEY_SLUG } });
    if (novJourneyPost) {
      await novJourneyPost.update({
        ...NOV_JOURNEY_GU,
        ...NOV_JOURNEY_HI,
      });
      console.log(`[3/3] Populated gu/hi translations on Nov Full Journey blog (ID ${novJourneyPost.id}).`);
    } else {
      console.warn(`[!] Could not find Nov Journey post with slug ${NOV_JOURNEY_SLUG}`);
    }

    console.log('\n[SUCCESS] Consolidation & localization complete!');
  } catch (err) {
    console.error('[ERROR]', err);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

run();
