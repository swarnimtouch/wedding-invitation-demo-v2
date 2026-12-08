(function () {
  const root = document.documentElement;
  const body = document.body;
  const reduce = false;
  root.classList.add("js");
  body.classList.add("locked");

  /* ========================================================================
     1. MULTILINGUAL GUJARATI SHAADI DICTIONARY (EN / GU / HI)
        Couple: Devansh & Kavya | Dates: 12-14 Feb 2027 | Venue: Vadodara
     ======================================================================== */
  const translations = {
    en: {
      code: "EN",
      pageTitle: "Devansh Weds Kavya · Rose Garden Wedding Invitation",
      gateTitle: "Shubh Vivah",
      gateSub: "You are invited",
      gateTap: "Tap the door to open",
      gateLoader: "Loading · please wait",
      scrollLabel: "Scroll",
      togetherLabel: "Together with their families",
      groomName: "Devansh",
      brideName: "Kavya",
      groomParents: "<b>Son of</b>Shri Mahendrabhai Patel &amp; Smt. Bhavnaben Patel",
      brideParents: "<b>Daughter of</b>Shri Sureshbhai Desai &amp; Smt. Dakshaben Desai",
      inviteLine: "joyfully invite you to bless the Shubh Lagna of",
      bgDate: "Save the Date",
      saveDateKicker: "Save the date",
      saveDateTitle: "Let It Bloom",
      bloomWeekday: "Sunday",
      bloomMonth: "February",
      bloomMuhurat: "Hast Melap at 5:15 pm · Laxmi Vilas",
      bloomHoldPrompt: "Press &amp; hold the rose",
      bloomHolding: "Keep holding… it’s blooming",
      bloomDone: "See you on Sunday, 14 February 2027",
      cdDays: "days",
      cdHours: "hrs",
      cdMins: "min",
      cdSecs: "sec",
      addToCalendar: "Add to calendar",
      bgCelebrate: "Celebrate",
      festKicker: "Swipe through the celebrations",
      festTitle: "Manglik Prasang",
      dressCodeLabel: "Dress code",
      ev1When: "Fri · 12 Feb · 9:30 am",
      ev1Title: "Ganesh Sthapana",
      ev1Place: "Courtyard Chowk, Laxmi Vilas",
      ev1Dress: "Bandhani &amp; Kesariya",
      ev2When: "Fri · 12 Feb · 3:30 pm",
      ev2Title: "Haldi &amp; Pithi",
      ev2Place: "Champa Lawn, Laxmi Vilas",
      ev2Dress: "Haldi yellow &amp; floral white",
      ev3When: "Sat · 13 Feb · 11:30 am",
      ev3Title: "Mehendi &amp; Mameru",
      ev3Place: "Darbar Veranda, Laxmi Vilas",
      ev3Dress: "Emerald green &amp; rani pink",
      ev4When: "Sat · 13 Feb · 7:30 pm",
      ev4Title: "Sangeet &amp; Garba",
      ev4Place: "Noor Bagh Pavilion, Vadodara",
      ev4Dress: "Chaniya choli &amp; kediya",
      ev5When: "Sun · 14 Feb · 4:00 pm",
      ev5Title: "Jaan &amp; Varmala",
      ev5Place: "Royal Gateway, Laxmi Vilas",
      ev5Dress: "Pastel safas &amp; heritage silk",
      ev6When: "Sun · 14 Feb · 5:15 pm",
      ev6Title: "Hast Melap &amp; Fera",
      ev6Place: "Lotus Mandap, Laxmi Vilas",
      ev6Dress: "Panetar &amp; gharcholu",
      swipeFunctions: "Swipe to see every function",
      bgMemories: "Pre-Wedding",
      storyKicker: "Captured in Love",
      storyTitle: "Pre-Wedding",
      cap1: "Golden Hour Glow",
      cap2: "Walks &amp; Whispers",
      cap3: "Heart to Heart",
      cap4: "Stolen Glances",
      cap5: "Forever Begins",
      cap6: "Two Souls, One Promise",
      swipeMore: "Swipe to see more",
      bgReception: "Reception",
      recKicker: "You are invited to the",
      recTitle: "Swaruchi Bhojan",
      recDate: "Sunday, 14 February 2027",
      recTime: "8:30 pm onwards · Feast &amp; Ashirwad",
      recPlace: "Royal Banquet, Laxmi Vilas Gardens",
      recDress: "Dress code: traditional silk &amp; formals",
      bgCity: "Vadodara",
      mapKicker: "Where the celebrations unfold",
      mapTitle: "Shubh Lagna Sthal",
      mapTagName: "Laxmi Vilas Gardens",
      mapTagSub: "Tap to open in Maps",
      venueName: "Laxmi Vilas Heritage Gardens",
      venueAddr: "J.N. Marg, Moti Baug, Vadodara, Gujarat 390001",
      getDirections: "Get directions",
      copyAddr: "Copy address",
      copiedNotice: "Address copied",
      bgForever: "Forever",
      rsvpKicker: "Saharsh Pratyuttar",
      rsvpTitle: "We Look Forward to Welcoming You",
      rsvpPlaceholder: "Your full name",
      rsvpYes: "Joyfully Attending",
      rsvpNo: "Unable to Attend",
      rsvpYesReply: "With elders’ blessings, we look forward to welcoming you, {name}!",
      rsvpNoReply: "Thank you for your warm blessings, {name}. You will be missed.",
      byeFamily: "Snehadhin · Patel &amp; Desai Parivar",
      byeKids: "“Chalo, Devansh bhaiya ke lagan me!” — Aarohi, Vihaan &amp; Heer"
    },
    gu: {
      code: "GU",
      pageTitle: "દેવાંશ અને કાવ્યા — શુભ લગ્ન કંકોત્રી",
      gateTitle: "શુભ વિવાહ",
      gateSub: "સહકુટુંબ પધારવા આમંત્રણ",
      gateTap: "દરવાજા પર ટેપ કરી ખોલો",
      gateLoader: "લોડ થઈ રહ્યું છે · કૃપા કરી રાહ જુઓ",
      scrollLabel: "નીચે સ્ક્રોલ કરો",
      togetherLabel: "શ્રી કુળદેવી માતા તથા વડીલોના આશીર્વાદ સહ",
      groomName: "દેવાંશ",
      brideName: "કાવ્યા",
      groomParents: "<b>સુપુત્ર</b>શ્રી મહેન્દ્રભાઈ પટેલ અને શ્રીમતી ભાવનાબેન પટેલ",
      brideParents: "<b>સુપુત્રી</b>શ્રી સુરેશભાઈ દેસાઈ અને શ્રીમતી દક્ષાબેન દેસાઈ",
      inviteLine: "ના આંગણે શુભ લગ્ન પ્રસંગે પધારવા ભાવભર્યું આમંત્રણ",
      bgDate: "શુભ તિથિ",
      saveDateKicker: "શુભ તિથિ નોંધી લેશો",
      saveDateTitle: "શુભ મુહૂર્ત",
      bloomWeekday: "રવિવાર",
      bloomMonth: "ફેબ્રુઆરી",
      bloomMuhurat: "હસ્ત મેળાપ સાંજે 5:15 · લક્ષ્મી વિલાસ",
      bloomHoldPrompt: "તારીખ જોવા ગુલાબ દબાવી રાખો",
      bloomHolding: "દબાવી રાખો… ખીલી રહ્યું છે",
      bloomDone: "રવિવાર, 14 ફેબ્રુઆરી 2027 ના રોજ મળીશું",
      cdDays: "દિવસ",
      cdHours: "કલાક",
      cdMins: "મિનિટ",
      cdSecs: "સેકન્ડ",
      addToCalendar: "કેલેન્ડરમાં ઉમેરો",
      bgCelebrate: "માંગલિક",
      festKicker: "પ્રસંગો જોવા સ્વાઈપ કરો",
      festTitle: "માંગલિક પ્રસંગો",
      dressCodeLabel: "પરિધાન",
      ev1When: "શુક્ર · 12 ફેબ્રુ · સવારે 9:30",
      ev1Title: "ગણેશ સ્થાપના",
      ev1Place: "કોર્ટયાર્ડ ચોક, લક્ષ્મી વિલાસ",
      ev1Dress: "બાંધણી અને કેસરિયા",
      ev2When: "શુક્ર · 12 ફેબ્રુ · બપોરે 3:30",
      ev2Title: "હલ્દી અને પીઠી",
      ev2Place: "ચંપા લૉન, લક્ષ્મી વિલાસ",
      ev2Dress: "પીળા અને સફેદ વસ્ત્રો",
      ev3When: "શનિ · 13 ફેબ્રુ · સવારે 11:30",
      ev3Title: "મહેંદી અને મામેરું",
      ev3Place: "દરબાર વરંડા, લક્ષ્મી વિલાસ",
      ev3Dress: "લીલા અને રાણી ગુલાબી",
      ev4When: "શનિ · 13 ફેબ્રુ · સાંજે 7:30",
      ev4Title: "સંગીત અને રાસ-ગરબા",
      ev4Place: "નૂર બાગ પેવેલિયન, વડોદરા",
      ev4Dress: "ચણિયા ચોળી અને કેડિયું",
      ev5When: "રવિ · 14 ફેબ્રુ · સાંજે 4:00",
      ev5Title: "જાન આગમન અને વરમાળા",
      ev5Place: "રોયલ ગેટવે, લક્ષ્મી વિલાસ",
      ev5Dress: "પેસ્ટલ સાફા અને સિલ્ક",
      ev6When: "રવિ · 14 ફેબ્રુ · સાંજે 5:15",
      ev6Title: "હસ્ત મેળાપ અને મંગળ ફેરા",
      ev6Place: "કમળ મંડપ, લક્ષ્મી વિલાસ",
      ev6Dress: "પાનેતર અને ઘરચોળું",
      swipeFunctions: "દરેક પ્રસંગ જોવા સ્વાઈપ કરો",
      bgMemories: "પ્રી-વેડિંગ",
      storyKicker: "પ્રેમની પળો",
      storyTitle: "પ્રી-વેડિંગ",
      cap1: "સોનેરી સાંજનો સંગ",
      cap2: "પ્રેમભરી વાતો",
      cap3: "દિલથી દિલ સુધી",
      cap4: "મીઠી નજરો",
      cap5: "હંમેશની શરૂઆત",
      cap6: "બે દિલ, એક વચન",
      swipeMore: "વધુ જોવા સ્વાઈપ કરો",
      bgReception: "ભોજન",
      recKicker: "આપ સપરિવાર આમંત્રિત છો",
      recTitle: "સ્વરુચિ ભોજન",
      recDate: "રવિવાર, 14 ફેબ્રુઆરી 2027",
      recTime: "રાત્રે 8:30 થી · ભોજન અને શુભાશીર્વાદ",
      recPlace: "રોયલ બેન્ક્વેટ, લક્ષ્મી વિલાસ ગાર્ડન્સ",
      recDress: "પરિધાન: પરંપરાગત સિલ્ક અને ફોર્મલ્સ",
      bgCity: "વડોદરા",
      mapKicker: "જ્યાં શુભ પ્રસંગો ઉજવાશે",
      mapTitle: "શુભ લગ્ન સ્થળ",
      mapTagName: "લક્ષ્મી વિલાસ ગાર્ડન્સ",
      mapTagSub: "મેપ્સમાં જોવા ટેપ કરો",
      venueName: "લક્ષ્મી વિલાસ હેરિટેજ ગાર્ડન્સ",
      venueAddr: "જે.એન. માર્ગ, મોતી બાગ, વડોદરા, ગુજરાત 390001",
      getDirections: "દિશા નિર્દેશ મેળવો",
      copyAddr: "સરનામું કૉપિ કરો",
      copiedNotice: "સરનામું કૉપિ થઈ ગયું",
      bgForever: "સદાકાળ",
      rsvpKicker: "સહર્ષ પ્રત્યુત્તર",
      rsvpTitle: "આપના સ્નેહભર્યા આગમનની પ્રતીક્ષા",
      rsvpPlaceholder: "આપનું પૂરું નામ",
      rsvpYes: "હા, સહકુટુંબ પધારીશું",
      rsvpNo: "આવી શકીશું નહીં",
      rsvpYesReply: "વડીલોના આશીર્વાદ સહ આપનું સ્વાગત કરવા આતુર છીએ, {name}!",
      rsvpNoReply: "આપના સ્નેહભર્યા આશીર્વાદ બદલ ખૂબ ખૂબ આભાર, {name}.",
      byeFamily: "સ્નેહાધીન · પટેલ અને દેસાઈ પરિવાર",
      byeKids: "“દેવાંશ ભૈયાના લગનમાં જરૂર આવજો!” — આરોહી, વિહાન અને હીર"
    },
    hi: {
      code: "HI",
      pageTitle: "देवांश एवं काव्या — शुभ लग्न पत्रिका",
      gateTitle: "शुभ विवाह",
      gateSub: "सपरिवार सादर आमंत्रण",
      gateTap: "दरवाज़े पर टैप कर खोलें",
      gateLoader: "लोड हो रहा है · कृपया प्रतीक्षा करें",
      scrollLabel: "नीचे स्क्रॉल करें",
      togetherLabel: "कुलदेवी माँ एवं बड़ों के आशीर्वाद सहित",
      groomName: "देवांश",
      brideName: "काव्या",
      groomParents: "<b>सुपुत्र</b>श्री महेन्द्रभाई पटेल एवं श्रीमती भावनाबेन पटेल",
      brideParents: "<b>सुपुत्री</b>श्री सुरेशभाई देसाई एवं श्रीमती दक्षाबेन देसाई",
      inviteLine: "के पावन शुभ विवाह प्रसंग में पधारने का स्नेहपूर्ण आमंत्रण",
      bgDate: "शुभ तिथि",
      saveDateKicker: "शुभ तिथि सहेजें",
      saveDateTitle: "शुभ मुहूर्त",
      bloomWeekday: "रविवार",
      bloomMonth: "फ़रवरी",
      bloomMuhurat: "हस्त मिलाप शाम 5:15 · लक्ष्मी विलास",
      bloomHoldPrompt: "तिथि देखने के लिए गुलाब दबाए रखें",
      bloomHolding: "दबाए रखें… खिल रहा है",
      bloomDone: "रविवार, 14 फ़रवरी 2027 को मिलते हैं",
      cdDays: "दिन",
      cdHours: "घंटे",
      cdMins: "मिनट",
      cdSecs: "सेकंड",
      addToCalendar: "कैलेंडर में जोड़ें",
      bgCelebrate: "उत्सव",
      festKicker: "सभी समारोह देखने के लिए स्वाइप करें",
      festTitle: "मांगलिक प्रसंग",
      dressCodeLabel: "परिधान",
      ev1When: "शुक्र · 12 फ़र · सुबह 9:30",
      ev1Title: "गणेश स्थापना",
      ev1Place: "कोर्टयार्ड चौक, लक्ष्मी विलास",
      ev1Dress: "बांधनी एवं केसरिया",
      ev2When: "शुक्र · 12 फ़र · दोपहर 3:30",
      ev2Title: "हल्दी एवं पीठी",
      ev2Place: "चंपा लॉन, लक्ष्मी विलास",
      ev2Dress: "हल्दी पीला एवं श्वेत",
      ev3When: "शनि · 13 फ़र · सुबह 11:30",
      ev3Title: "मेहंदी एवं मामेरु",
      ev3Place: "दरबार वरांडा, लक्ष्मी विलास",
      ev3Dress: "हरा एवं रानी गुलाबी",
      ev4When: "शनि · 13 फ़र · शाम 7:30",
      ev4Title: "संगीत एवं रास-गरबा",
      ev4Place: "नूर बाग़ पवेलियन, वडोदरा",
      ev4Dress: "चनिया चोली एवं केडिया",
      ev5When: "रवि · 14 फ़र · शाम 4:00",
      ev5Title: "जान आगमन एवं वरमाला",
      ev5Place: "रॉयल गेटवे, लक्ष्मी विलास",
      ev5Dress: "पेस्टल साफ़ा एवं सिल्क",
      ev6When: "रवि · 14 फ़र · शाम 5:15",
      ev6Title: "हस्त मिलाप एवं मंगल फेरे",
      ev6Place: "कमल मंडप, लक्ष्मी विलास",
      ev6Dress: "पानेतर एवं घरचोलु",
      swipeFunctions: "हर प्रसंग देखने के लिए स्वाइप करें",
      bgMemories: "प्री-वेडिंग",
      storyKicker: "प्यार के पल",
      storyTitle: "प्री-वेडिंग",
      cap1: "सुनहरी शाम का संग",
      cap2: "प्यार भरी बातें",
      cap3: "दिल से दिल तक",
      cap4: "मीठी नज़रें",
      cap5: "हमेशा की शुरुआत",
      cap6: "दो दिल, एक वादा",
      swipeMore: "और देखने के लिए स्वाइप करें",
      bgReception: "प्रीतिभोज",
      recKicker: "आप सपरिवार सादर आमंत्रित हैं",
      recTitle: "स्वरुचि भोज",
      recDate: "रविवार, 14 फ़रवरी 2027",
      recTime: "रात 8:30 से · प्रीतिभोज एवं शुभाशीष",
      recPlace: "रॉयल बैंक्वेट, लक्ष्मी विलास गार्डन्स",
      recDress: "परिधान: पारंपरिक सिल्क एवं फ़ॉर्मल्स",
      bgCity: "वडोदरा",
      mapKicker: "जहाँ शुभ प्रसंग मनाए जाएँगे",
      mapTitle: "शुभ विवाह स्थल",
      mapTagName: "लक्ष्मी विलास गार्डन्स",
      mapTagSub: "मैप्स में खोलने के लिए टैप करें",
      venueName: "लक्ष्मी विलास हेरिटेज गार्डन्स",
      venueAddr: "जे.एन. मार्ग, मोती बाग़, वडोदरा, गुजरात 390001",
      getDirections: "लोकेशन देखें",
      copyAddr: "पता कॉपी करें",
      copiedNotice: "पता कॉपी हो गया",
      bgForever: "सदैव",
      rsvpKicker: "सहर्ष प्रत्युत्तर",
      rsvpTitle: "आपके सपरिवार आगमन की प्रतीक्षा",
      rsvpPlaceholder: "आपका पूरा नाम",
      rsvpYes: "हाँ, सपरिवार पधारेंगे",
      rsvpNo: "नहीं आ पाएँगे",
      rsvpYesReply: "बड़ों के आशीर्वाद से आपके स्वागत की प्रतीक्षा है, {name}!",
      rsvpNoReply: "आपके स्नेहमय आशीर्वाद के लिए हृदय से धन्यवाद, {name}.",
      byeFamily: "स्नेहाधीन · पटेल एवं देसाई परिवार",
      byeKids: "“देवांश भैया की शादी में ज़रूर आना!” — आरोही, विहान एवं हीर"
    }
  };

  let currentLang = "en";
  let bloomDoneState = false;
  let bloomStartedState = false;

  /* ========================================================================
     2. 3D ROSES, CLIP-ART SCENES & BOTANICAL LAYERS
     ======================================================================== */
  let seed = 5;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  const defs = document.getElementById("fdefs");
  function petal(R, w) {
    return (
      "M0 0C" +
      -w * R * 0.9 +
      " " +
      -R * 0.22 +
      " " +
      -w * R +
      " " +
      -R * 0.86 +
      " " +
      -w * R * 0.32 +
      " " +
      -R * 0.98 +
      "Q0 " +
      -R * 1.05 +
      " " +
      w * R * 0.32 +
      " " +
      -R * 0.98 +
      "C" +
      w * R +
      " " +
      -R * 0.86 +
      " " +
      w * R * 0.9 +
      " " +
      -R * 0.22 +
      " 0 0Z"
    );
  }

  const IMG = {};
  const FILT =
    '<defs><filter id="pshadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.3" flood-color="#5a2a20" flood-opacity=".28"/></filter><filter id="sh" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter><radialGradient id="hl" cx=".32" cy=".28" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="euc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d3dccb"/><stop offset="1" stop-color="#8fa185"/></linearGradient><linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a9ba95"/><stop offset="1" stop-color="#5f7553"/></linearGradient></defs>';

  function toURI(vb, b) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '">' + b + "</svg>");
  }

  function roseSym(id, c) {
    const g =
      '<linearGradient id="' +
      id +
      'g1" x1=".5" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="' +
      c[2] +
      '"/><stop offset=".55" stop-color="' +
      c[1] +
      '"/><stop offset="1" stop-color="' +
      c[0] +
      '"/></linearGradient>' +
      '<linearGradient id="' +
      id +
      'g2" x1=".5" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="' +
      c[3] +
      '"/><stop offset=".6" stop-color="' +
      c[2] +
      '"/><stop offset="1" stop-color="' +
      c[1] +
      '"/></linearGradient>' +
      '<radialGradient id="' +
      id +
      'c"><stop offset="0" stop-color="' +
      c[3] +
      '"/><stop offset="1" stop-color="' +
      c[2] +
      '"/></radialGradient>';
    let s = '<symbol id="' + id + '" viewBox="-52 -52 104 104">';
    [
      [6, 47, 0.8, "g1"],
      [5, 39, 0.76, "g1"],
      [5, 30, 0.72, "g1"],
      [4, 21, 0.7, "g2"],
      [3, 13, 0.72, "g2"]
    ].forEach(function (l) {
      s += '<g filter="url(#pshadow)">';
      const off = rnd() * 60;
      for (let i = 0; i < l[0]; i++) {
        const a = off + (i * 360) / l[0] + rnd() * 10;
        s += '<path d="' + petal(l[1] * (0.92 + rnd() * 0.12), l[2]) + '" transform="rotate(' + a.toFixed(1) + ')" fill="url(#' + id + l[3] + ')" stroke="rgba(255,255,255,.45)" stroke-width=".5"/>';
      }
      s += "</g>";
    });
    s +=
      '<circle r="6.5" fill="url(#' +
      id +
      'c)"/><g fill="none" stroke="' +
      c[3] +
      '" stroke-width="1" opacity=".7"><path d="M-4 1a4 4 0 0 1 8 0"/><path d="M-2.5-2a3 3 0 0 1 5 3"/><path d="M3 3a5 5 0 0 1-7 0"/></g><circle r="48" fill="url(#hl)"/></symbol>';
    defs.insertAdjacentHTML("beforeend", g + s);
    IMG[id] = toURI(
      "-56 -56 112 118",
      FILT + "<defs>" + g + '</defs><ellipse cx="2" cy="8" rx="40" ry="34" fill="rgba(90,40,40,.22)" filter="url(#sh)"/>' + s.replace('<symbol id="' + id + '" viewBox="-52 -52 104 104">', "").replace("</symbol>", "")
    );
  }

  roseSym("r-blush", ["#fff0f3", "#f7c9d4", "#e48ea3", "#b3506a"]);
  roseSym("r-ivory", ["#fffefa", "#f7eedf", "#e3cfb1", "#b99b70"]);
  roseSym("r-peach", ["#fff2ee", "#fbd3cc", "#f0a096", "#c4645c"]);
  roseSym("r-wine", ["#f6c6d0", "#d0647e", "#9c2443", "#5e0f26"]);

  defs.insertAdjacentHTML(
    "beforeend",
    '<linearGradient id="budg" x1=".5" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="#b9606a"/><stop offset="1" stop-color="#f8d6d0"/></linearGradient><symbol id="bud" viewBox="-20 -40 40 50"><path d="M0 8C-12 0-12-22 0-34 12-22 12 0 0 8z" fill="url(#budg)" filter="url(#pshadow)"/><path d="M0 8C-9 2-12-8-10-14 -4-8 0-2 0 8zM0 8C9 2 12-8 10-14 4-8 0-2 0 8z" fill="#7f9a6a"/></symbol>'
  );
  IMG.bud = toURI(
    "-20 -40 40 50",
    FILT +
      '<defs><linearGradient id="budg" x1=".5" y1="1" x2=".5" y2="0"><stop offset="0" stop-color="#b9606a"/><stop offset="1" stop-color="#f8d6d0"/></linearGradient></defs><path d="M0 8C-12 0-12-22 0-34 12-22 12 0 0 8z" fill="url(#budg)" filter="url(#pshadow)"/><path d="M0 8C-9 2-12-8-10-14 -4-8 0-2 0 8zM0 8C9 2 12-8 10-14 4-8 0-2 0 8z" fill="#7f9a6a"/>'
  );

  const SC = {};
  (function () {
    function S(b1, b2, inner, vb) {
      return toURI(
        vb || "0 0 260 380",
        '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' +
          b1 +
          '"/><stop offset="1" stop-color="' +
          b2 +
          '"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>' +
          inner
      );
    }
    function bokeh(n, cols, y0, y1, w) {
      let s = "";
      for (let i = 0; i < n; i++) {
        s += '<circle cx="' + (rnd() * (w || 260)).toFixed(0) + '" cy="' + (y0 + rnd() * (y1 - y0)).toFixed(0) + '" r="' + (3 + rnd() * 9).toFixed(1) + '" fill="' + cols[i % cols.length] + '" opacity="' + (0.35 + rnd() * 0.5).toFixed(2) + '"/>';
      }
      return s;
    }
    function toran(y, w) {
      let s = "";
      w = w || 260;
      for (let x = 0; x <= w; x += 12) {
        const yy = y + Math.sin((x / w) * Math.PI) * 16;
        s += '<circle cx="' + x + '" cy="' + yy.toFixed(0) + '" r="6" fill="' + (x % 24 ? "#f39c12" : "#f7c948") + '"/>';
      }
      for (let x2 = 20; x2 < w; x2 += 48) {
        for (let k = 0; k < 5; k++) s += '<circle cx="' + x2 + '" cy="' + (y + 10 + k * 10) + '" r="4.5" fill="' + (k % 2 ? "#e67e22" : "#f4d03f") + '"/>';
        s += '<path d="M' + (x2 - 5) + " " + (y + 60) + 'l5 10 5-10z" fill="#5f8a3a"/>';
      }
      return s;
    }
    function diya(x, y) {
      return '<circle cx="' + x + '" cy="' + (y - 12) + '" r="22" fill="url(#gl)"/><path d="M' + (x - 12) + " " + y + 'q12 10 24 0z" fill="#b5651d"/><path d="M' + x + " " + (y - 2) + 'c-4-5-4-10 0-14 4 4 4 9 0 14z" fill="#ffcf4a"/>';
    }
    function woman(x, y, s, c, arms) {
      const h = y - 46 * s;
      const a =
        arms === "up"
          ? "M" + (x - 5 * s) + " " + (h + 16 * s) + "L" + (x - 16 * s) + " " + (h - 2 * s) + "M" + (x + 5 * s) + " " + (h + 16 * s) + "L" + (x + 16 * s) + " " + (h - 2 * s)
          : "M" + (x - 5 * s) + " " + (h + 16 * s) + "L" + (x - 20 * s) + " " + (h + 20 * s) + "M" + (x + 5 * s) + " " + (h + 16 * s) + "L" + (x + 14 * s) + " " + (h + 2 * s);
      return (
        '<circle cx="' + x + '" cy="' + h + '" r="' + 6 * s + '" fill="#6b4226"/><path d="M' + (x - 5 * s) + " " + (h + 8 * s) + "h" + 10 * s + "l2 " + 14 * s + "h-" + 14 * s + 'z" fill="' + c + '"/><path d="M' + (x - 6 * s) + " " + (h + 21 * s) + "L" + (x - 18 * s) + " " + y + "Q" + x + " " + (y + 6 * s) + " " + (x + 18 * s) + " " + y + "L" + (x + 6 * s) + " " + (h + 21 * s) + 'z" fill="' + c + '"/><path d="' + a + '" stroke="#c68a5c" stroke-width="' + 2.6 * s + '" stroke-linecap="round"/><path d="M' + (x - 8 * s) + " " + (h + 10 * s) + "q-6 " + 20 * s + " 2 " + 34 * s + '" stroke="#f9e79f" stroke-width="' + 2 * s + '" fill="none" opacity=".8"/>'
      );
    }
    function man(x, y, s, c, t, arms) {
      const h = y - 50 * s;
      const a =
        arms === "up"
          ? "M" + (x - 6 * s) + " " + (h + 14 * s) + "L" + (x - 16 * s) + " " + (h - 4 * s) + "M" + (x + 6 * s) + " " + (h + 14 * s) + "L" + (x + 16 * s) + " " + (h - 4 * s)
          : "M" + (x - 6 * s) + " " + (h + 14 * s) + "L" + (x - 12 * s) + " " + (h + 30 * s) + "M" + (x + 6 * s) + " " + (h + 14 * s) + "L" + (x + 12 * s) + " " + (h + 30 * s);
      return (
        '<circle cx="' + x + '" cy="' + h + '" r="' + 6 * s + '" fill="#6b4226"/><ellipse cx="' + x + '" cy="' + (h - 5 * s) + '" rx="' + 7.5 * s + '" ry="' + 4.5 * s + '" fill="' + t + '"/><path d="M' + (x - 7 * s) + " " + (h + 8 * s) + "h" + 14 * s + "l2 " + 28 * s + "h-" + 18 * s + 'z" fill="' + c + '"/><path d="M' + (x - 4 * s) + " " + (h + 36 * s) + "v" + (y - h - 36 * s) + "M" + (x + 4 * s) + " " + (h + 36 * s) + "v" + (y - h - 36 * s) + '" stroke="#f2e6d0" stroke-width="' + 4 * s + '"/><path d="' + a + '" stroke="#c68a5c" stroke-width="' + 2.8 * s + '" stroke-linecap="round"/>'
      );
    }
    function hand(x, y, rot) {
      let s = '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')"><path d="M-30 40v-40c0-6 8-6 8 0v-30c0-6 9-6 9 0v-6c0-6 9-6 9 0v6c0-6 9-6 9 0v34c0-6 8-6 8 0v30c0 22-10 40-22 40s-21-14-21-34z" fill="#f0c8a0"/>';
      s += '<g fill="none" stroke="#7a3e1d" stroke-width="1.6"><circle cx="-4" cy="26" r="10"/><circle cx="-4" cy="26" r="4"/><path d="M-18 46q14 10 28 0M-16 54q12 8 24 0"/>';
      [-26, -17, -8, 1].forEach(function (fx) {
        s += '<path d="M' + fx + " -10v-12M" + (fx - 2) + ' -2h6"/>';
      });
      s += "</g>";
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * 6.28;
        s += '<circle cx="' + (-4 + Math.cos(a) * 15).toFixed(1) + '" cy="' + (26 + Math.sin(a) * 15).toFixed(1) + '" r="1.6" fill="#7a3e1d"/>';
      }
      return s + "</g>";
    }
    function rangoli(x, y, r) {
      const cols = ["#e74c3c", "#f1c40f", "#27ae60", "#8e44ad", "#e67e22"];
      let s = "";
      for (let i = 4; i > 0; i--) s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (r * i) / 4 + '" ry="' + ((r * i) / 4) * 0.42 + '" fill="' + cols[i % 5] + '"/>';
      return s;
    }
    function kalash(x, y, c) {
      return (
        '<path d="M' + (x - 12) + " " + (y - 26) + 'c-10 6-12 18-6 24h36c6-6 4-18-6-24z" fill="' + c + '"/><rect x="' + (x - 9) + '" y="' + (y - 30) + '" width="18" height="6" fill="#b5651d"/><circle cx="' + x + '" cy="' + (y - 38) + '" r="8" fill="#a0522d"/><path d="M' + x + " " + (y - 34) + "c-8-8-18-8-22-4M" + x + " " + (y - 34) + 'c8-8 18-8 22-4" stroke="#5f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M' + (x - 16) + " " + (y - 14) + 'h32" stroke="#f1c40f" stroke-width="3"/>'
      );
    }

    SC.sangeet = S(
      "#2a1240",
      "#a1357a",
      '<path d="M40 0L-20 300h120z" fill="#fff" opacity=".12"/><path d="M220 0L160 300h120z" fill="#fff" opacity=".12"/><path d="M130 0L80 300h100z" fill="#ffd6f0" opacity=".14"/>' +
        bokeh(26, ["#ff7eb6", "#ffd166", "#7ee8fa", "#c39bff"], 10, 220) +
        '<circle cx="130" cy="44" r="20" fill="#d9d9ef"/><path d="M110 44h40M130 24v40M114 34h32M114 54h32" stroke="#8a8ab0"/><ellipse cx="130" cy="330" rx="140" ry="40" fill="#5a1d4f"/>' +
        woman(48, 320, 1.5, "#e84393", "up") +
        man(96, 326, 1.45, "#2e86de", "#f1c40f", "up") +
        woman(140, 328, 1.7, "#f5b041", "side") +
        man(186, 326, 1.45, "#16a085", "#e74c3c", "side") +
        woman(226, 320, 1.5, "#9b59b6", "up") +
        '<path d="M60 120a5 4 0 1 1-.1 0zM65 120V98l10 4v6l-10-4" fill="#ffd166"/><path d="M200 140a5 4 0 1 1-.1 0zM205 140V118l10 4v6l-10-4" fill="#ff7eb6"/>'
    );
    SC.haldi = S(
      "#fff6c7",
      "#f2b630",
      toran(6) +
        '<path d="M0 90Q65 140 130 90T260 90V170H0z" fill="#f7dc6f"/><path d="M20 90v120M240 90v120" stroke="#f39c12" stroke-width="6"/>' +
        bokeh(14, ["#fff", "#f7dc6f", "#f39c12"], 100, 240) +
        '<rect x="70" y="250" width="120" height="34" rx="8" fill="#f4d03f"/><rect x="66" y="244" width="128" height="10" rx="5" fill="#e67e22"/>' +
        woman(130, 260, 1.4, "#f1c40f", "side") +
        '<ellipse cx="50" cy="320" rx="26" ry="9" fill="#c0392b"/><ellipse cx="50" cy="316" rx="22" ry="6" fill="#f1c40f"/><ellipse cx="210" cy="324" rx="26" ry="9" fill="#c0392b"/><ellipse cx="210" cy="320" rx="22" ry="6" fill="#f1c40f"/>' +
        bokeh(20, ["#e67e22", "#f39c12"], 300, 380)
    );
    SC.mehendi = S(
      "#f1f7e8",
      "#a9c98c",
      bokeh(16, ["#fff", "#d4e8b8", "#8fb36b"], 0, 380) + '<path d="M0 0c60 40 30 90 90 110M260 0c-60 40-30 90-90 110" stroke="#5f8a3a" stroke-width="5" fill="none"/>' + hand(90, 200, -14) + hand(175, 210, 12)
    );
    SC.pujan = S(
      "#ffe3b8",
      "#d35400",
      toran(6) + '<rect x="40" y="200" width="180" height="70" fill="#c0392b"/><rect x="40" y="200" width="180" height="10" fill="#f1c40f"/>' + kalash(130, 200, "#e1a43a") + diya(70, 196) + diya(190, 196) + diya(100, 290) + diya(160, 290) + rangoli(130, 340, 60) + bokeh(14, ["#ffd166", "#fff3c4"], 60, 180)
    );
    SC.ghat = S(
      "#ffe9d2",
      "#b9572b",
      toran(6) + bokeh(16, ["#ffd166", "#fff3c4"], 80, 200) + kalash(70, 280, "#b8693a") + kalash(130, 290, "#c0703f") + kalash(190, 280, "#b8693a") + diya(70, 236) + diya(130, 246) + diya(190, 236) + rangoli(130, 350, 70)
    );
    SC.pheras = S(
      "#1e0a1c",
      "#8a1f3d",
      bokeh(30, ["#fff7d6", "#ffd166"], 0, 150) +
        '<path d="M20 60h220" stroke="#d4a84b" stroke-width="6"/><path d="M20 60q55 40 110 0t110 0" fill="#f6e7d0" opacity=".85"/><path d="M30 60v240M230 60v240M80 60v240M180 60v240" stroke="#d4a84b" stroke-width="5"/><path d="M30 60q-10 120 10 240M230 60q10 120-10 240" stroke="#fff" stroke-width="10" opacity=".35" fill="none"/><circle cx="130" cy="280" r="60" fill="url(#gl)"/><path d="M110 300h40l-6-10h-28z" fill="#8a5a2b"/><path d="M130 292c-12-8-14-22-4-34 2 8 6 10 8 6 8 10 8 22-4 28z" fill="#f39c12"/>' +
        woman(76, 330, 1.6, "#c0392b", "side") +
        man(186, 330, 1.6, "#f5e6c8", "#c0392b", "side") +
        bokeh(18, ["#ffd166"], 300, 380)
    );
  })();
  document.querySelectorAll("[data-scene]").forEach(function (im) {
    im.src = SC[im.dataset.scene];
  });

  function sprig(x, y, ang, len) {
    let s = '<g transform="translate(' + x + " " + y + ") rotate(" + ang + ')"><path d="M0 0Q6 ' + -len / 2 + " 0 " + -len + '" stroke="#8b9b7f" stroke-width="1.2" fill="none"/>';
    for (let t = 0.15; t < 1; t += 0.14) {
      const yy = -len * t;
      const r = 9 - 6 * t;
      s +=
        '<ellipse cx="' + (t * 5 + r * 0.9).toFixed(1) + '" cy="' + yy.toFixed(1) + '" rx="' + r.toFixed(1) + '" ry="' + (r * 0.82).toFixed(1) + '" fill="url(#euc)" stroke="rgba(255,255,255,.5)" stroke-width=".5" transform="rotate(-20 ' + (t * 5).toFixed(1) + " " + yy.toFixed(1) + ')"/>' +
        '<ellipse cx="' + (t * 5 - r * 0.9).toFixed(1) + '" cy="' + (yy - 4).toFixed(1) + '" rx="' + r.toFixed(1) + '" ry="' + (r * 0.82).toFixed(1) + '" fill="url(#euc)" stroke="rgba(255,255,255,.5)" stroke-width=".5" transform="rotate(20 ' + (t * 5).toFixed(1) + " " + (yy - 4).toFixed(1) + ')"/>';
    }
    return s + "</g>";
  }
  function leaf(x, y, ang, len) {
    return (
      '<g transform="translate(' + x + " " + y + ") rotate(" + ang + ')"><path d="M0 0C' + len * 0.32 + " " + -len * 0.3 + " " + len * 0.22 + " " + -len * 0.8 + " 0 " + -len + "C" + -len * 0.22 + " " + -len * 0.8 + " " + -len * 0.32 + " " + -len * 0.3 + ' 0 0Z" fill="url(#lf)"/><path d="M0 0V' + -len * 0.92 + '" stroke="#c9d4bc" stroke-width=".6" opacity=".7"/></g>'
    );
  }
  function gyp(x, y) {
    let s = "";
    for (let i = 0; i < 9; i++) {
      const a = rnd() * 6.28;
      const d = 3 + rnd() * 13;
      const px = x + Math.cos(a) * d;
      const py = y + Math.sin(a) * d;
      s += '<path d="M' + x + " " + (y + 12) + "L" + px.toFixed(1) + " " + py.toFixed(1) + '" stroke="#a4b293" stroke-width=".4"/><circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + (1.5 + rnd() * 1.2).toFixed(1) + '" fill="#fffdf8" stroke="#e7dccb" stroke-width=".4"/>';
    }
    return s;
  }

  const V = {
    a: {
      g: function () {
        return sprig(10, 10, 140, 130) + sprig(10, 10, 112, 150) + sprig(6, 6, 165, 110) + leaf(60, 40, 120, 46) + leaf(40, 80, 160, 40) + leaf(90, 30, 95, 40) + gyp(130, 70) + gyp(70, 130);
      },
      b: [[34, 30, 118, "r-blush", 22], [70, 20, 80, "r-ivory", 28], [20, 66, 78, "r-wine", 30], [62, 56, 40, "bud", 10], [10, 8, 130, "r-ivory", 18, "near"], [90, 42, 46, "r-peach", 30, "far"]]
    },
    b: {
      g: function () {
        return sprig(8, 8, 125, 140) + sprig(8, 8, 150, 120) + leaf(70, 30, 110, 44) + leaf(30, 70, 170, 40) + gyp(100, 90) + gyp(120, 40);
      },
      b: [[30, 34, 110, "r-ivory", 20], [66, 24, 74, "r-blush", 26], [24, 70, 64, "r-wine", 30], [66, 62, 34, "bud", 8], [90, 20, 40, "r-peach", 30, "far"]]
    },
    c: {
      g: function () {
        return sprig(8, 8, 135, 120) + leaf(50, 40, 130, 40) + gyp(80, 60);
      },
      b: [[34, 32, 86, "r-blush", 22], [66, 26, 52, "r-ivory", 28], [26, 66, 44, "bud", 10]]
    },
    d: {
      g: function () {
        return sprig(8, 8, 120, 110) + sprig(8, 8, 155, 100) + leaf(60, 30, 105, 36) + gyp(60, 80);
      },
      b: [[36, 36, 80, "r-wine", 22], [68, 30, 50, "r-blush", 28], [30, 68, 36, "bud", 6]]
    },
    e: {
      g: function () {
        return sprig(6, 6, 135, 150) + sprig(6, 6, 110, 110) + leaf(40, 60, 150, 40) + gyp(90, 90);
      },
      b: [[30, 30, 70, "r-ivory", 20], [54, 52, 62, "r-blush", 26], [78, 70, 40, "bud", 8]]
    }
  };

  const GREEN = {};
  function sym(id, vb, style, cls) {
    const p = vb.split(" ");
    return (
      '<svg class="' +
      (cls || "") +
      '" viewBox="' +
      vb +
      '" style="' +
      style +
      '" aria-hidden="true"><use href="#' +
      id +
      '" x="' +
      p[0] +
      '" y="' +
      p[1] +
      '" width="' +
      p[2] +
      '" height="' +
      p[3] +
      '"/></svg>'
    );
  }
  function ensureGreenSym(gk, v) {
    if (!GREEN[gk]) {
      const gSvg = v.g();
      GREEN[gk] = toURI("-40 -40 280 280", FILT + gSvg);
      defs.insertAdjacentHTML("beforeend", '<symbol id="gr-' + gk + '" viewBox="-40 -40 280 280">' + gSvg + "</symbol>");
    }
  }
  function fillFlowers() {
    document.querySelectorAll(".fl").forEach(function (c) {
      if (c.dataset.done) return;
      c.dataset.done = 1;
      const v = V[c.dataset.v] || V.a;
      const gk = c.dataset.v;
      ensureGreenSym(gk, v);
      let h = '<div class="cw" style="animation-delay:-' + (rnd() * 6).toFixed(1) + 's"><div class="flip">' + sym("gr-" + gk, "-40 -40 280 280", "inset:-20%;width:140%;height:140%", "greens");
      v.b.forEach(function (b) {
        const vb = b[3] === "bud" ? "-20 -40 40 50" : "-52 -52 104 104";
        h += '<div class="bloom ' + (b[5] || "") + '" style="left:' + b[0] + "%;top:" + b[1] + "%;width:" + b[2] / 2 + "%;height:" + b[2] / 2 + '%"><div class="b3d" style="--rx:' + b[4] + "deg;--bd:" + (5 + rnd() * 3).toFixed(1) + "s;animation-delay:-" + (rnd() * 5).toFixed(1) + 's">' + sym(b[3], vb, "") + "</div></div>";
      });
      c.innerHTML = h + "</div></div>";
    });
  }

  function sceneFlowers(id, items) {
    const L = document.getElementById(id);
    let h = "";
    items.forEach(function (it) {
      h += '<div class="fl ' + it[0] + '" data-v="' + it[1] + '" style="--s:' + it[2] + "px;--o:" + it[3] + "px" + (it[4] ? ";--y:" + it[4] : "") + '"></div>';
    });
    L.innerHTML = h;
  }
  sceneFlowers("far", [["tr", "c", 190, -40], ["bl", "d", 200, -50], ["ml", "e", 170, 0, "30%"], ["mr", "e", 160, 0, "62%"]]);
  sceneFlowers("near", [["tl", "a", 360, -110], ["br", "b", 360, -110]]);
  const far = document.getElementById("far");
  for (let i = 0; i < 12; i++) {
    const d = document.createElement("i");
    d.className = "bokeh";
    const sz = 20 + rnd() * 70;
    d.style.cssText = "width:" + sz + "px;height:" + sz + "px;left:" + rnd() * 100 + "%;top:" + rnd() * 100 + "%;opacity:" + (0.3 + rnd() * 0.5).toFixed(2) + ";--t:" + (8 + rnd() * 8).toFixed(1) + "s;--dx:" + (rnd() * 60 - 30).toFixed(0) + "px;--dy:" + (rnd() * 60 - 30).toFixed(0) + "px";
    far.appendChild(d);
  }
  fillFlowers();

  const ROSES = ["r-blush", "r-ivory", "r-wine", "r-peach"];
  const strings = [];
  document.querySelectorAll(".hang").forEach(function (h, hi) {
    const n = +(h.dataset.n || 4);
    const xs = [];
    for (let k = 0; k < n; k++) {
      const side = k % 2 ? 1 : 0;
      const x = side ? 88 + rnd() * 9 : 3 + rnd() * 9;
      xs.push(x);
    }
    xs.forEach(function (x, k) {
      const len = Math.round(26 + rnd() * 70);
      const rs = Math.round(24 + rnd() * 12);
      const dl = (k * 0.18).toFixed(2);
      const s = document.createElement("div");
      s.className = "str";
      s.style.left = x + "%";
      s.style.setProperty("--len", len + "px");
      let html = '<span class="line" style="--dl:' + dl + 's"></span>';
      for (let y = 12; y < len - 6; y += 13) {
        html += '<span class="bead' + (((y / 13) | 0) % 3 === 2 ? " p" : "") + '" style="top:' + (y - 4) + "px;transition-delay:" + (+dl + 0.3 + y / 220).toFixed(2) + 's"></span>';
      }
      html += '<span class="rose" style="--rs:' + rs + "px;top:" + (len - rs * 0.35) + "px;transition-delay:" + (+dl + 0.8).toFixed(2) + 's"><img alt="" src="' + IMG[ROSES[(hi + k) % 4]] + '"></span>';
      s.innerHTML = html;
      h.appendChild(s);
      strings.push({ el: s, a: 0, v: 0, ph: rnd() * 6, len: len, host: h.parentNode });
    });
  });

  (function buildDwarArt() {
    // Helper: Marigold / Mogra bloom
    function flower(cx, cy, r, type) {
      const pal =
        type === "o"
          ? ["#ff9f1a", "#e66700", "#ffd166"]
          : type === "y"
          ? ["#ffd53d", "#f0a500", "#fff4b8"]
          : type === "r"
          ? ["#d92b5a", "#8f1236", "#ff8fab"]
          : ["#ffffff", "#efe3cc", "#fff8dc"];
      let s = '<g transform="translate(' + cx.toFixed(1) + " " + cy.toFixed(1) + ')">';
      const n = type === "w" ? 8 : 10;
      for (let i = 0; i < n; i++) {
        const a = (i * 360) / n;
        s += '<ellipse cx="0" cy="' + (-r * 0.52).toFixed(1) + '" rx="' + (r * 0.34).toFixed(1) + '" ry="' + (r * 0.56).toFixed(1) + '" fill="' + pal[0] + '" stroke="' + pal[1] + '" stroke-width=".4" transform="rotate(' + a + ')"/>';
      }
      s += '<circle r="' + (r * 0.34).toFixed(1) + '" fill="' + pal[2] + '" stroke="' + pal[1] + '" stroke-width=".4"/></g>';
      return s;
    }

    // Helper: Hanging Brass Temple Bell (Outer <g> holds position, inner <g> swings)
    function bell(x, y, scale, cls) {
      return (
        '<g transform="translate(' + x + " " + y + ") scale(" + scale + ')">' +
        '<g class="dwar-bell ' + (cls || "") + '">' +
        '<line x1="0" y1="0" x2="0" y2="26" stroke="#c89438" stroke-width="1.6"/>' +
        '<circle cx="0" cy="27" r="2.6" fill="#f7da8c" stroke="#8a5a14" stroke-width=".7"/>' +
        '<path d="M-4 29 Q-9 43 -13 48 L13 48 Q9 43 4 29 Z" fill="url(#dw-brass)" stroke="#7c4f10" stroke-width=".9"/>' +
        '<ellipse cx="0" cy="48" rx="13" ry="2.8" fill="#8f5d15"/>' +
        '<circle cx="0" cy="50" r="3" fill="#f5d27a" stroke="#7c4f10" stroke-width=".7"/>' +
        "</g></g>"
      );
    }

    // 1) Maroon Door Panels: Gold Border, Studs, Garba Dancer & Lotus Motif
    document.querySelectorAll(".dface .d-art").forEach(function (box) {
      const isRight = box.dataset.side === "r";
      const flip = isRight ? ' transform="translate(106 0) scale(-1 1)"' : "";
      let dots = "";
      for (let y = 78; y <= 292; y += 11) {
        dots += '<circle cx="11" cy="' + y + '" r="1.3" fill="#f0ca78" opacity=".85"/>';
      }
      box.innerHTML =
        '<svg viewBox="0 0 106 336" preserveAspectRatio="none" aria-hidden="true"><g' +
        flip +
        ">" +
        // Outer & inner golden panel trim
        '<rect x="5" y="6" width="96" height="324" fill="none" stroke="#e4bc6a" stroke-width="1.4" opacity=".85"/>' +
        '<rect x="9" y="10" width="88" height="316" fill="none" stroke="#c79542" stroke-width=".8" opacity=".65"/>' +
        // Vertical dot line & upper diamond studs
        dots +
        '<path d="M56 76 l3 4 -3 4 -3-4z M36 126 l3.2 4.2 -3.2 4.2 -3.2-4.2z" fill="#f4d489" stroke="#9d6d22" stroke-width=".5"/>' +
        // Gold Foil Garba / Dandiya Dancer (mirrored on right door)
        '<g fill="none" stroke="#f0c874" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity=".92" transform="translate(10 185) scale(0.95)">' +
        // Head & Bun
        '<circle cx="42" cy="14" r="5.5"/><circle cx="35" cy="12" r="2.6"/>' +
        // Torso / Choli
        '<path d="M40 20 L34 38 L50 38 L46 20 Z"/>' +
        // Swirling Chaniya (Skirt) + pleats
        '<path d="M34 38 C24 58 14 78 14 90 Q38 100 66 86 C58 72 54 54 50 38 Z"/>' +
        '<path d="M38 38 C32 58 26 78 24 91 M44 38 C42 60 40 78 40 93 M47 38 C50 58 54 74 56 89" opacity=".75"/>' +
        '<path d="M16 84 Q38 93 64 81" stroke-dasharray="2 2"/>' +
        // Flowing Odhni / Dupatta
        '<path d="M46 22 C58 28 60 44 54 58" opacity=".85"/>' +
        // Arms & Dandiya Sticks
        '<path d="M45 24 L59 16 L66 6"/><path d="M38 24 L28 16 L32 4"/>' +
        '<line x1="63" y1="2" x2="72" y2="20" stroke="#ffe49e" stroke-width="1.8"/>' +
        '<line x1="26" y1="0" x2="40" y2="14" stroke="#ffe49e" stroke-width="1.8"/>' +
        // Feet
        '<path d="M32 93 L28 102 L34 103 M48 92 L53 101 L59 100"/>' +
        "</g>" +
        // Bottom Ornate Golden Lotus & Scroll Border
        '<g fill="none" stroke="#ecc470" stroke-width="1.2" opacity=".9">' +
        '<path d="M12 318 H94 M12 323 H94"/>' +
        '<path d="M52 318 C42 308 42 296 52 288 C62 296 62 308 52 318 Z" fill="rgba(236,196,112,.14)"/>' +
        '<path d="M52 318 C36 312 30 302 36 294 C44 298 48 308 52 318 Z"/>' +
        '<path d="M52 318 C68 312 74 302 68 294 C60 298 56 308 52 318 Z"/>' +
        '<path d="M22 318 C16 310 20 300 28 302 C28 310 26 314 22 318 Z M82 318 C88 310 84 300 76 302 C76 310 78 314 82 318 Z"/>' +
        "</g>" +
        "</g></svg>";
    });

    // 2) Carved Golden Pediment, Pillars, Spiral Garlands, Top Toran & Bells
    const frame = document.getElementById("dwarFrame");
    let topGarland = "";
    const types = ["o", "y", "w", "o", "y"];
    // Green mango leaves behind top garland
    for (let x = 22; x <= 346; x += 14) {
      topGarland +=
        '<ellipse cx="' + x + '" cy="92" rx="7" ry="13" fill="#4f7a28" transform="rotate(' + ((x % 28 ? -28 : 28)) + " " + x + ' 92)"/>' +
        '<ellipse cx="' + x + '" cy="112" rx="6" ry="12" fill="#3f6620" transform="rotate(' + ((x % 28 ? 22 : -22)) + " " + x + ' 112)"/>';
    }
    // Lush double-row marigold & mogra horizontal toran
    for (let i = 0; i <= 20; i++) {
      const x = 24 + i * 16;
      const yOff = Math.sin((i / 20) * Math.PI) * 5;
      topGarland += flower(x, 96 + (i % 2) * 6 - yOff, 10.5, types[i % 5]);
      if (i < 20) topGarland += flower(x + 8, 108 - (i % 2) * 5, 9.5, types[(i + 2) % 5]);
    }
    // Center big marigold centerpiece
    topGarland += flower(184, 102, 14, "o") + flower(184, 102, 7.5, "y");

    // Inner hanging mogra tassels + scalloped toran under lintel
    let innerToran = "";
    [106, 134, 160, 184, 208, 234, 262].forEach(function (tx, idx) {
      const len = idx === 3 ? 44 : idx % 2 === 0 ? 52 : 38;
      innerToran += '<line x1="' + tx + '" y1="112" x2="' + tx + '" y2="' + (112 + len) + '" stroke="#e8dcc0" stroke-width="1.2"/>';
      for (let yy = 120; yy < 112 + len - 6; yy += 8) {
        innerToran += '<circle cx="' + tx + '" cy="' + yy + '" r="3.4" fill="#fffdf8" stroke="#e0cfa8" stroke-width=".4"/>';
      }
      innerToran += flower(tx, 112 + len, 6, idx % 2 ? "y" : "o");
    });

    // Outer left & right long hanging mogra + rose latkans + bells
    let sideLatkans = "";
    [28, 42, 326, 340].forEach(function (lx, idx) {
      const isOuter = idx === 0 || idx === 3;
      const len = isOuter ? 96 : 118;
      sideLatkans += '<line x1="' + lx + '" y1="110" x2="' + lx + '" y2="' + (110 + len) + '" stroke="#e8dcc0" stroke-width="1.3"/>';
      for (let yy = 120; yy < 110 + len - 12; yy += 9) {
        sideLatkans += '<circle cx="' + lx + '" cy="' + yy + '" r="3.8" fill="#fffdf8" stroke="#e0cfa8" stroke-width=".4"/>';
      }
      if (isOuter) {
        sideLatkans += flower(lx, 110 + len - 4, 8, "r");
      } else {
        sideLatkans += bell(lx, 110 + len - 28, 0.72, idx > 1 ? "b2" : "");
      }
    });

    // Spiral marigold & mogra garlands wrapped around Left & Right pillars
    function pillarWrap(px) {
      let w = "";
      const bands = [
        [152, "y"],
        [164, "o"],
        [204, "w"],
        [216, "o"],
        [262, "y"],
        [274, "w"],
        [324, "w"],
        [336, "o"]
      ];
      bands.forEach(function (b) {
        const y0 = b[0];
        const t = b[1];
        for (let k = 0; k < 5; k++) {
          w += flower(px + 4 + k * 8.5, y0 + k * 3.2, 6.2, t);
        }
      });
      return w;
    }

    frame.innerHTML =
      '<svg viewBox="0 0 368 468" aria-hidden="true">' +
      "<defs>" +
      '<linearGradient id="dw-gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c621c"/><stop offset=".28" stop-color="#e8b85c"/><stop offset=".5" stop-color="#ffe093"/><stop offset=".75" stop-color="#d4983a"/><stop offset="1" stop-color="#874f14"/></linearGradient>' +
      '<linearGradient id="dw-ped" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7cf75"/><stop offset=".55" stop-color="#c9852c"/><stop offset="1" stop-color="#8b4e13"/></linearGradient>' +
      '<linearGradient id="dw-brass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5212"/><stop offset=".32" stop-color="#f6d57a"/><stop offset=".6" stop-color="#d79c36"/><stop offset="1" stop-color="#7c470c"/></linearGradient>' +
      "</defs>" +
      // Top Carved Wooden Arch Pediment
      '<path d="M74 96 C95 62 128 54 156 38 L184 12 L212 38 C240 54 273 62 294 96 Z" fill="url(#dw-ped)" stroke="#7c4610" stroke-width="2"/>' +
      '<path d="M98 92 C116 68 140 60 162 46 L184 25 L206 46 C228 60 252 68 270 92 Z" fill="none" stroke="#ffe49d" stroke-width="1.4" opacity=".85"/>' +
      '<circle cx="184" cy="56" r="11" fill="#a8641b" stroke="#ffe194" stroke-width="1.3"/>' +
      '<circle cx="184" cy="56" r="5" fill="#ffe194"/>' +
      // Top Beam / Lintel
      '<rect x="44" y="88" width="280" height="22" rx="3" fill="url(#dw-ped)" stroke="#7c4610" stroke-width="1.5"/>' +
      // Left Carved Pillar (Stambh)
      '<rect x="48" y="110" width="38" height="332" fill="url(#dw-gold)" stroke="#7c4610" stroke-width="1.4"/>' +
      '<rect x="42" y="408" width="50" height="44" rx="2" fill="url(#dw-ped)" stroke="#7c4610" stroke-width="1.5"/>' +
      '<rect x="48" y="414" width="38" height="32" fill="none" stroke="#ffe194" stroke-width="1" opacity=".8"/>' +
      '<line x1="60" y1="114" x2="60" y2="404" stroke="#854c12" stroke-width="1.2" opacity=".6"/>' +
      '<line x1="74" y1="114" x2="74" y2="404" stroke="#ffe399" stroke-width="1.1" opacity=".55"/>' +
      // Right Carved Pillar (Stambh)
      '<rect x="282" y="110" width="38" height="332" fill="url(#dw-gold)" stroke="#7c4610" stroke-width="1.4"/>' +
      '<rect x="276" y="408" width="50" height="44" rx="2" fill="url(#dw-ped)" stroke="#7c4610" stroke-width="1.5"/>' +
      '<rect x="282" y="414" width="38" height="32" fill="none" stroke="#ffe194" stroke-width="1" opacity=".8"/>' +
      '<line x1="294" y1="114" x2="294" y2="404" stroke="#ffe399" stroke-width="1.1" opacity=".55"/>' +
      '<line x1="308" y1="114" x2="308" y2="404" stroke="#854c12" stroke-width="1.2" opacity=".6"/>' +
      // Inner Hanging Brass Bells (Left & Right inside doorway)
      bell(96, 110, 0.92, "") +
      bell(272, 110, 0.92, "b2") +
      // Flower Wraps, Inner Toran, Side Latkans & Top Garland
      pillarWrap(46) +
      pillarWrap(280) +
      innerToran +
      sideLatkans +
      topGarland +
      "</svg>";

    // 3) Left & Right Brass Mangal Kalash with Swastika
    function kalashSVG() {
      let baseFl = "";
      for (let i = 0; i < 7; i++) {
        baseFl += flower(16 + i * 11, 128 + (i % 2 ? 3 : -2), 7.5, i % 2 ? "o" : "y");
      }
      return (
        '<svg viewBox="0 0 98 146" aria-hidden="true">' +
        "<defs>" +
        '<radialGradient id="dw-pot" cx="35%" cy="32%" r="70%"><stop offset="0" stop-color="#fff0b3"/><stop offset=".35" stop-color="#e3a843"/><stop offset=".78" stop-color="#a86819"/><stop offset="1" stop-color="#6e3d09"/></radialGradient>' +
        '<radialGradient id="dw-coco" cx="38%" cy="30%" r="65%"><stop offset="0" stop-color="#b87e4d"/><stop offset=".6" stop-color="#875227"/><stop offset="1" stop-color="#522c10"/></radialGradient>' +
        "</defs>" +
        // Marigold base bed
        '<ellipse cx="49" cy="134" rx="40" ry="9" fill="#c95b00" opacity=".45"/>' +
        baseFl +
        // Green Mango Leaves behind coconut
        '<g fill="#5b8e32" stroke="#365c1a" stroke-width=".9">' +
        '<path d="M49 62 C30 56 12 42 8 30 C24 32 38 42 49 56 Z"/>' +
        '<path d="M49 62 C68 56 86 42 90 30 C74 32 60 42 49 56 Z"/>' +
        '<path d="M49 58 C34 44 26 24 26 14 C38 22 46 38 49 54 Z"/>' +
        '<path d="M49 58 C64 44 72 24 72 14 C60 22 52 38 49 54 Z"/>' +
        "</g>" +
        // Brown Coconut (Shrifal)
        '<ellipse cx="49" cy="36" rx="17" ry="22" fill="url(#dw-coco)" stroke="#4d280e" stroke-width="1"/>' +
        '<path d="M44 17 Q42 36 45 55 M52 16 Q56 36 53 55" stroke="#5c3112" stroke-width=".9" fill="none" opacity=".6"/>' +
        // Brass Kalash Pot
        '<path d="M31 60 L67 60 L62 70 C76 78 82 94 76 112 C72 122 61 128 49 128 C37 128 26 122 22 112 C16 94 22 78 36 70 Z" fill="url(#dw-pot)" stroke="#73420a" stroke-width="1.2"/>' +
        '<rect x="28" y="56" width="42" height="7" rx="3.5" fill="url(#dw-pot)" stroke="#73420a" stroke-width="1"/>' +
        // Red Swastika on Kalash
        '<g stroke="#9e1120" stroke-width="2.6" stroke-linecap="round" fill="none" transform="translate(49 98)">' +
        '<path d="M0-10 V10 M-10 0 H10 M0-10 H9 M10 0 V9 M0 10 H-9 M-10 0 V-9"/>' +
        '<circle cx="-5" cy="-5" r="1.1" fill="#9e1120" stroke="none"/><circle cx="5" cy="-5" r="1.1" fill="#9e1120" stroke="none"/>' +
        '<circle cx="-5" cy="5" r="1.1" fill="#9e1120" stroke="none"/><circle cx="5" cy="5" r="1.1" fill="#9e1120" stroke="none"/>' +
        "</g></svg>"
      );
    }
    document.getElementById("kalashL").innerHTML = kalashSVG();
    document.getElementById("kalashR").innerHTML = kalashSVG();

    // 4) Bottom Concentric Floral Rangoli Mat + Scattered Petals
    const rang = document.getElementById("dwarRangoli");
    let petals = "";
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const px = 150 + Math.cos(a) * 124;
      const py = 36 + Math.sin(a) * 23;
      petals += '<ellipse cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="6" ry="3" fill="' + (i % 2 ? "#f6a9b8" : "#fff4f7") + '"/>';
    }
    [
      [18, 44], [32, 54], [272, 48], [284, 38], [66, 62], [238, 60], [10, 32], [292, 52]
    ].forEach(function (pt, idx) {
      petals += '<ellipse cx="' + pt[0] + '" cy="' + pt[1] + '" rx="4.5" ry="2.2" fill="' + (idx % 2 ? "#b81d45" : "#e86485") + '" transform="rotate(' + (idx * 35) + " " + pt[0] + " " + pt[1] + ')"/>';
    });
    rang.innerHTML =
      '<svg viewBox="0 0 300 68" aria-hidden="true">' +
      petals +
      '<ellipse cx="150" cy="36" rx="118" ry="22" fill="#f7c8d2" stroke="#d85b7c" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<ellipse cx="150" cy="36" rx="102" ry="18.5" fill="#fffdf8" stroke="#f2b824" stroke-width="2.5" stroke-dasharray="5 3"/>' +
      '<ellipse cx="150" cy="36" rx="84" ry="15" fill="#ffd23f"/>' +
      '<ellipse cx="150" cy="36" rx="64" ry="11.5" fill="#b5193f"/>' +
      '<ellipse cx="150" cy="36" rx="44" ry="8" fill="#ff9f1a"/>' +
      '<ellipse cx="150" cy="36" rx="26" ry="5" fill="#fffdf8"/>' +
      '<ellipse cx="150" cy="36" rx="12" ry="2.6" fill="#d9264e"/>' +
      "</svg>";
  })();

  const scene = document.getElementById("scene");
  const bw = document.getElementById("bw");
  const nearL = document.getElementById("near");
  scene.addEventListener("pointermove", function (e) {
    if (scene.classList.contains("open")) return;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    nearL.style.transform = "translate(" + (-x * 30).toFixed(0) + "px," + (-y * 24).toFixed(0) + "px)";
    far.style.transform = "translate(" + (x * 12).toFixed(0) + "px," + (y * 10).toFixed(0) + "px)";
  });

  /* ========================================================================
     3. PETALS & CONFETTI CANVAS
     ======================================================================== */
  const pc = document.getElementById("petals");
  const px = pc.getContext("2d");
  const P = [];
  let running = false;
  let ambient = false;
  const pcol = [
    ["#fff2f5", "#eba3b4"],
    ["#fffdf8", "#ecd8c0"],
    ["#fbe0e6", "#c95b7a"]
  ];
  function sizeP() {
    const d = Math.min(window.devicePixelRatio || 1, 1.5);
    pc.width = innerWidth * d;
    pc.height = innerHeight * d;
    px.setTransform(d, 0, 0, d, 0, 0);
  }
  sizeP();
  addEventListener("resize", sizeP);

  const sprites = pcol.map(function (c) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 48;
    const x = cv.getContext("2d");
    const r = 22;
    x.translate(24, 24);
    const g = x.createRadialGradient(-r * 0.3, -r * 0.4, 1, 0, 0, r * 1.2);
    g.addColorStop(0, c[0]);
    g.addColorStop(1, c[1]);
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(0, -r);
    x.bezierCurveTo(r * 0.95, -r * 0.7, r * 0.75, r * 0.75, 0, r);
    x.bezierCurveTo(-r * 0.75, r * 0.75, -r * 0.95, -r * 0.7, 0, -r);
    x.fill();
    return cv;
  });

  function add(top) {
    const c = sprites[(Math.random() * 3) | 0];
    P.push({
      x: Math.random() * innerWidth,
      y: top ? -20 - Math.random() * innerHeight * 0.6 : -20,
      vx: (Math.random() - 0.5) * 0.5,
      vy: 0.6 + Math.random() * 1.1,
      r: 6 + Math.random() * 6,
      a: Math.random() * 6,
      va: (Math.random() - 0.5) * 0.06,
      c: c,
      w: Math.random() * 6,
      z: Math.random()
    });
  }

  const roseImgs = ["r-blush", "r-ivory", "r-wine", "r-peach", "bud"].map(function (id) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 64;
    const im = new Image();
    im.onload = function () {
      try {
        cv.getContext("2d").drawImage(im, 0, 0, 64, 64);
      } catch (_) {}
    };
    im.src = IMG[id];
    return cv;
  });

  const confetti = ["#b8925a", "#ecd6ab", "#8a1f3d", "#e08ea0"].map(function (c) {
    const cv = document.createElement("canvas");
    cv.width = 20;
    cv.height = 34;
    const x = cv.getContext("2d");
    x.fillStyle = c;
    x.fillRect(4, 0, 12, 34);
    return cv;
  });

  function fountain(cx, cy, n, dir, spread, speed) {
    for (let i = 0; i < n; i++) {
      const k = Math.random();
      let src;
      let r;
      if (k < 0.5) {
        src = sprites[(Math.random() * 3) | 0];
        r = 7 + Math.random() * 7;
      } else if (k < 0.82) {
        src = confetti[(Math.random() * 4) | 0];
        r = 5 + Math.random() * 4;
      } else {
        src = roseImgs[(Math.random() * 5) | 0];
        r = 11 + Math.random() * 9;
      }
      const ang = dir + (Math.random() - 0.5) * spread;
      const sp = speed * (0.55 + Math.random() * 0.6);
      P.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        g: 0.2 + Math.random() * 0.08,
        r: r,
        a: Math.random() * 6,
        va: (Math.random() - 0.5) * 0.25,
        c: src,
        w: Math.random() * 6,
        z: Math.random() * 0.6
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  function celebrate(cx, cy) {
    const vh = innerHeight;
    const vw = innerWidth;
    fountain(cx, cy, 60, -Math.PI / 2, Math.PI * 1.25, 14);
    setTimeout(function () {
      fountain(0, vh * 0.8, 28, -Math.PI / 3, 0.7, 17);
      fountain(vw, vh * 0.8, 28, (-Math.PI * 2) / 3, 0.7, 17);
    }, 280);
    setTimeout(function () {
      burst(26);
    }, 700);
  }

  function burst(n) {
    if (reduce) return;
    for (let i = 0; i < n; i++) add(true);
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  function tick() {
    px.clearRect(0, 0, innerWidth, innerHeight);
    if (ambient && P.length < 5 && Math.random() < 0.012) add(false);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.w += 0.022;
      p.a += p.va;
      if (p.g) {
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + p.g;
        if (p.vy > 2.4) {
          p.vy = 2.4;
          p.g = 0;
          p.vx *= 0.3;
        }
        p.x += p.vx;
        p.y += p.vy;
      } else {
        p.x += p.vx + Math.sin(p.w) * 0.6;
        p.y += p.vy;
      }
      if (p.y > innerHeight + 20) {
        P.splice(i, 1);
        continue;
      }
      px.save();
      px.translate(p.x, p.y);
      px.rotate(p.a);
      px.scale(Math.abs(Math.cos(p.w * 1.3)) * 0.7 + 0.3, 1);
      px.globalAlpha = p.z > 0.75 ? 0.55 : 1;
      px.drawImage(p.c, -p.r, -p.r, p.r * 2, p.r * 2);
      px.restore();
    }
    if (P.length || ambient) requestAnimationFrame(tick);
    else {
      running = false;
      px.clearRect(0, 0, innerWidth, innerHeight);
    }
  }

  /* ========================================================================
     4. BACKGROUND MUSIC
     ======================================================================== */
  const bgm = document.getElementById("bgm");
  const mb = document.getElementById("music");
  let on = false;
  let fadeT = null;

  function fadeTo(v, ms, done) {
    clearInterval(fadeT);
    const st = bgm.volume;
    const t0 = Date.now();
    fadeT = setInterval(function () {
      const k = Math.min(1, (Date.now() - t0) / ms);
      bgm.volume = st + (v - st) * k;
      if (k >= 1) {
        clearInterval(fadeT);
        done && done();
      }
    }, 50);
  }
  function startMusic() {
    try {
      bgm.volume = 0;
      const pr = bgm.play();
      on = true;
      setBtn();
      fadeTo(0.85, 2000);
      if (pr && pr.catch)
        pr.catch(function () {
          on = false;
          setBtn();
        });
    } catch (_) {}
  }
  function stopMusic() {
    on = false;
    setBtn();
    fadeTo(0, 600, function () {
      bgm.pause();
    });
  }
  function setBtn() {
    mb.classList.toggle("on", on);
    mb.setAttribute("aria-pressed", on);
    mb.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  mb.addEventListener("click", function () {
    on ? stopMusic() : startMusic();
  });

  /* ========================================================================
     5. FRONT PAGE SEQUENCE, LANGUAGE SWITCHER & ROSE GATE OPENER
     ======================================================================== */
  let frontCompleted = false;

  function later(fn, ms) {
    setTimeout(fn, reduce ? 0 : ms);
  }

  function segmentText(str) {
    if (currentLang === "gu" || currentLang === "hi") {
      // Keep Indic conjuncts & matras unbroken inside one clean span
      return [str];
    }
    return str.split("");
  }

  function typeName(el, startMs, cb) {
    const t = el.dataset.text || "";
    el.textContent = "";
    const parts = segmentText(t);
    const isIndic = currentLang === "gu" || currentLang === "hi";
    const spans = parts.map(function (c) {
      const s = document.createElement("span");
      s.className = isIndic ? "ch indic" : "ch";
      s.textContent = c;
      s.setAttribute("aria-hidden", "true");
      el.appendChild(s);
      return s;
    });
    later(function () {
      spans.forEach(function (s, i) {
        later(function () {
          s.classList.add("on");
        }, i * 140);
      });
      later(function () {
        cb && cb();
      }, spans.length * 140 + 350);
    }, startMs);
  }

  function renderStaticName(el) {
    const t = el.dataset.text || "";
    el.textContent = "";
    const s = document.createElement("span");
    s.className = "ch indic on";
    s.textContent = t;
    el.appendChild(s);
  }

  function frontSequence() {
    root.classList.add("opened");
    document.querySelectorAll(".ff .fl.grow").forEach(function (c, i) {
      setTimeout(function () {
        c.classList.add("on");
      }, reduce ? 0 : i * 120);
    });
    later(function () {
      document.getElementById("ffTop").classList.add("on");
    }, 900);
    document.querySelectorAll("#front .fade[data-t]").forEach(function (el) {
      later(function () {
        el.classList.add("on");
      }, +el.dataset.t * 1000);
    });
    typeName(document.getElementById("n1"), 1500, function () {
      later(function () {
        document.getElementById("amp").classList.add("on");
      }, 100);
      typeName(document.getElementById("n2"), 600, function () {
        later(function () {
          document.getElementById("p1").classList.add("on");
        }, 300);
        later(function () {
          document.getElementById("p2").classList.add("on");
        }, 900);
        later(function () {
          document.getElementById("inv").classList.add("on");
        }, 1600);
        later(function () {
          document.getElementById("arrow").classList.add("on");
          body.classList.remove("locked");
          mb.hidden = false;
          ambient = !reduce;
          frontCompleted = true;
          if (ambient && !running) {
            running = true;
            requestAnimationFrame(tick);
          }
        }, 2300);
      });
    });
  }

  addEventListener(
    "scroll",
    function () {
      if (scrollY > 60) document.getElementById("arrow").classList.remove("on");
    },
    { passive: true }
  );

  function fitFront() {
    root.style.setProperty("--vh100", innerHeight + "px");
    const f = document.getElementById("front");
    const fi = f.querySelector(".front-in");
    const cs = getComputedStyle(f);
    const avail = f.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 12;
    const h = fi.offsetHeight;
    const w = f.clientWidth - 40;
    const ww = fi.scrollWidth;
    const k = Math.min(1, avail / h, w / ww);
    fi.style.setProperty("--k", k.toFixed(3));
  }
  fitFront();
  addEventListener("resize", fitFront);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitFront);

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  let opened = false;
  function openBook(e) {
    if (e && e.target && e.target.closest("#langSwitcher")) return;
    if (opened || !scene.classList.contains("ready")) return;
    opened = true;
    window.scrollTo(0, 0);
    startMusic();
    scene.classList.add("open");

    setTimeout(function () {
      const z = Math.min(5.2, Math.max(innerWidth / 212, innerHeight / 340) * 1.12);
      bw.style.setProperty("--z", z.toFixed(2));
      scene.classList.add("swoosh");
    }, 1750);
    setTimeout(function () {
      window.scrollTo(0, 0);
      scene.classList.add("gone");
      frontSequence();
      setTimeout(function () {
        burst(22);
      }, 220);
    }, 2950);
    setTimeout(function () {
      scene.hidden = true;
    }, 3850);
  }
  function fitStage() {
    const k = Math.min(1, (innerWidth * 0.92) / 450, (innerHeight * 0.66) / 500);
    bw.style.setProperty("--k", k.toFixed(3));
  }
  fitStage();
  addEventListener("resize", fitStage);
  document.getElementById("book").addEventListener("click", openBook);

  /* ========================================================================
     6. LANGUAGE SWITCHER UI & LIVE TRANSLATION
     ======================================================================== */
  const langBtn = document.getElementById("langBtn");
  const langMenu = document.getElementById("langMenu");
  const langCodeEl = document.getElementById("langCode");

  function applyLanguage(lang, isInit) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    root.lang = lang;
    langCodeEl.textContent = isInit ? "Choose Language" : "Choose Language · " + dict.code;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    const n1 = document.getElementById("n1");
    const n2 = document.getElementById("n2");
    n1.dataset.text = dict.groomName;
    n1.setAttribute("aria-label", dict.groomName);
    n2.dataset.text = dict.brideName;
    n2.setAttribute("aria-label", dict.brideName);
    if (frontCompleted) {
      renderStaticName(n1);
      renderStaticName(n2);
    }

    const pulltip = document.getElementById("pulltip");
    if (pulltip) {
      if (bloomDoneState) pulltip.textContent = dict.bloomDone;
      else if (bloomStartedState) pulltip.textContent = dict.bloomHolding;
      else pulltip.innerHTML = dict.bloomHoldPrompt;
    }

    langMenu.querySelectorAll("button[data-lang]").forEach(function (btn) {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    requestAnimationFrame(fitFront);
  }

  langBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    const isOpen = langBtn.getAttribute("aria-expanded") === "true";
    langBtn.setAttribute("aria-expanded", String(!isOpen));
    langMenu.hidden = isOpen;
  });

  langMenu.addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-lang]");
    if (!btn) return;
    applyLanguage(btn.dataset.lang);
    langBtn.setAttribute("aria-expanded", "false");
    langMenu.hidden = true;
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest("#langSwitcher")) {
      langBtn.setAttribute("aria-expanded", "false");
      langMenu.hidden = true;
    }
  });

  applyLanguage("en", true);

  /* ========================================================================
     7. ASSET & FONT PRELOAD GATE
     ======================================================================== */
  if ("IntersectionObserver" in window) {
    const iop = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          e.target.classList.toggle("offscreen", !e.isIntersecting);
        });
      },
      { rootMargin: "250px 0px" }
    );
    document.querySelectorAll("main > section, main > header").forEach(function (el) {
      iop.observe(el);
    });
  }

  root.classList.add("warm");
  (function () {
    const imgs = [].slice.call(document.images);
    const uris = {};
    Object.keys(IMG).forEach(function (k) {
      uris[IMG[k]] = 1;
    });
    Object.keys(SC).forEach(function (k) {
      uris[SC[k]] = 1;
    });
    Object.keys(uris).forEach(function (u) {
      const im = new Image();
      im.src = u;
      imgs.push(im);
    });
    const waits = imgs.map(function (im) {
      return im.decode ? im.decode().catch(function () {}) : Promise.resolve();
    });
    if (document.fonts) {
      const _r = getComputedStyle(document.documentElement);
      const _fams = [getComputedStyle(document.querySelector(".name")).fontFamily, _r.getPropertyValue("--f-head"), _r.getPropertyValue("--f-body")];
      _fams.forEach(function (f) {
        ["400", "500", "600", "700", "italic 400", "italic 500"].forEach(function (w) {
          try {
            waits.push(document.fonts.load(w + " 40px " + f).catch(function () {}));
          } catch (_) {}
        });
      });
      if (document.fonts.ready) waits.push(document.fonts.ready);
    }
    waits.push(
      new Promise(function (res) {
        const a = document.getElementById("bgm");
        setTimeout(res, 1200);
        if (a.readyState >= 3) return res();
        a.addEventListener("canplaythrough", res, { once: true });
        a.addEventListener("error", res, { once: true });
        try {
          a.load();
        } catch (_) {
          res();
        }
      })
    );
    const _n = waits.length;
    let _k = 0;
    waits.forEach(function (w) {
      Promise.resolve(w).then(function () {
        _k++;
        if (window.__akp) __akp(_k / _n);
      });
    });
    let done = false;
    function go() {
      if (done) return;
      done = true;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          root.classList.remove("warm");
          scene.classList.add("ready");
          if (window.__akdone) __akdone();
        });
      });
    }
    Promise.all(waits).then(go);
    setTimeout(go, 2000);
  })();

  /* ========================================================================
     8. REVEAL ON SCROLL & HANGING FLOWERS SWING PHYSICS
     ======================================================================== */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add("on");
          if (el.id === "map") el.classList.add("go");
          io.unobserve(el);
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("section .rv,section .grow").forEach(function (el) {
      io.observe(el);
    });
    const ioh = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            ioh.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -25% 0px" }
    );
    document.querySelectorAll("section .hang").forEach(function (el) {
      ioh.observe(el);
    });
  } else {
    document.querySelectorAll(".rv,.grow,.hang").forEach(function (el) {
      el.classList.add("on");
    });
    document.getElementById("map").classList.add("go");
  }

  let lastY = scrollY;
  let vel = 0;
  const blocks = [].slice.call(document.querySelectorAll("#front, main section")).map(function (b) {
    return {
      el: b,
      fg: [].slice.call(b.querySelectorAll(":scope > .fl.fg")),
      back: [].slice.call(b.querySelectorAll(":scope > .fl.depth")),
      mid: [].slice.call(b.querySelectorAll(":scope > .fl:not(.fg):not(.depth)")),
      word: b.querySelector(":scope > .bgword"),
      vis: true
    };
  });
  let mx = 0;
  let my = 0;
  let dirty = true;
  addEventListener(
    "pointermove",
    function (e) {
      if (e.pointerType !== "mouse") return;
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
      dirty = true;
    },
    { passive: true }
  );
  addEventListener(
    "scroll",
    function () {
      dirty = true;
    },
    { passive: true }
  );
  addEventListener("resize", function () {
    dirty = true;
  });

  function depth() {
    if (!dirty) return;
    dirty = false;
    const vh = innerHeight;
    blocks.forEach(function (B) {
      const r = B.el.getBoundingClientRect();
      B.vis = !(r.bottom < -80 || r.top > vh + 80);
      if (!B.vis) return;
      const p = Math.max(-1.6, Math.min(1.6, (r.top + r.height / 2 - vh / 2) / vh));
      const pa = Math.abs(p);
      B.fg.forEach(function (e) {
        e.style.translate = (-mx * 26).toFixed(1) + "px " + (-p * 170 - my * 18).toFixed(1) + "px";
      });
      B.back.forEach(function (e) {
        e.style.translate = (mx * 8).toFixed(1) + "px " + (p * 90 + my * 6).toFixed(1) + "px";
      });
      B.mid.forEach(function (e) {
        e.style.translate = (-mx * 10).toFixed(1) + "px " + (-p * 30 - my * 8).toFixed(1) + "px";
      });
      if (B.word) B.word.style.transform = "translate(-50%,-50%) translate(" + (mx * 6).toFixed(1) + "px," + (p * 140).toFixed(1) + "px) scale(" + (1 + pa * 0.18).toFixed(3) + ")";
    });
  }
  depth();

  strings.forEach(function (s) {
    blocks.forEach(function (B) {
      if (B.el === s.host) s.blk = B;
    });
  });
  const ffB = document.getElementById("ffBack");
  const ffF = document.getElementById("ffFront");
  let fb = 0;
  let ff = 0;
  function swing(t) {
    if (!root.classList.contains("opened")) {
      requestAnimationFrame(swing);
      return;
    }
    const y = scrollY;
    vel = vel * 0.85 + (y - lastY) * 0.15;
    lastY = y;
    depth();
    const tb = Math.max(-18, Math.min(18, vel * 0.8));
    const tf = Math.max(-46, Math.min(46, -vel * 2.2));
    fb += (tb - fb) * 0.08;
    ff += (tf - ff) * 0.08;
    ffB.style.transform = "translateX(-50%) translate(" + (mx * 6).toFixed(1) + "px," + (fb + Math.sin(y / 500) * 8).toFixed(1) + "px)";
    ffF.style.transform = "translateX(-50%) translate(" + (-mx * 18).toFixed(1) + "px," + ff.toFixed(1) + "px)";
    strings.forEach(function (s) {
      if (s.blk && !s.blk.vis) return;
      const tgt = Math.max(-22, Math.min(22, -vel * 1.1 * (60 / s.len + 0.4))) + Math.sin(t / 1100 + s.ph) * 2.5;
      s.v += (tgt - s.a) * 0.05;
      s.v *= 0.92;
      s.a += s.v;
      s.el.style.transform = "rotate(" + s.a.toFixed(2) + "deg)";
    });
    requestAnimationFrame(swing);
  }
  if (!reduce) requestAnimationFrame(swing);

  /* ========================================================================
     9. LET IT BLOOM SAVE-THE-DATE & COUNTDOWN (14 FEB 2027, 5:15 PM IST)
     ======================================================================== */
  (function () {
    const rbox = document.getElementById("rbox");
    const hand = document.getElementById("hand");
    const tip = document.getElementById("pulltip");
    function finish() {
      if (bloomDoneState) return;
      bloomDoneState = true;
      hand.classList.add("off");
      tip.textContent = (translations[currentLang] || translations.en).bloomDone;
      const r = rbox.getBoundingClientRect();
      celebrate(r.left + r.width / 2, r.top + r.height * 0.45);
      document.getElementById("after").classList.add("on");
    }
    const blp = document.getElementById("blp");
    const prg = document.getElementById("prg");
    const hit = document.getElementById("rhit");
    let h = "";
    [
      [0, 10, 0, 0.36],
      [1, 8, 22, 0.18],
      [2, 6, 10, 0]
    ].forEach(function (L) {
      for (let i = 0; i < L[1]; i++) h += '<i class="bp l' + L[0] + '" data-a="' + (L[2] + (i * 360) / L[1]).toFixed(1) + '" data-d="' + L[3] + '"></i>';
    });
    blp.innerHTML = h + '<i class="bl-heart"></i>';
    const P = [].slice.call(blp.querySelectorAll(".bp"));
    const heart = blp.querySelector(".bl-heart");
    let o = 0;
    let hold = false;
    let last = 0;
    function draw() {
      rbox.style.setProperty("--o", o.toFixed(3));
      prg.style.strokeDashoffset = (358 * (1 - o)).toFixed(1);
      P.forEach(function (p) {
        const k = Math.max(0, Math.min(1, (o - p.dataset.d) / 0.64));
        const e = k * k * (3 - 2 * k);
        p.style.transform = "rotate(" + p.dataset.a + "deg) translateY(" + (-e * 74).toFixed(1) + "px) rotateX(" + (e * 72).toFixed(1) + "deg) scale(" + (1 + e * 0.4).toFixed(3) + ")";
        p.style.opacity = (1 - e).toFixed(3);
      });
      heart.style.opacity = Math.max(0, 1 - o * 2.6).toFixed(3);
      heart.style.transform = "scale(" + (1 - o * 0.7).toFixed(3) + ")";
    }
    function loop(t) {
      const dt = Math.min(120, t - last);
      last = t;
      o = Math.min(1, o + dt / (hold ? 1300 : 2600));
      draw();
      if (o >= 1) {
        finish();
        return;
      }
      requestAnimationFrame(loop);
    }
    function start() {
      hold = true;
      hand.classList.add("off");
      if (bloomDoneState) return;
      if (!bloomStartedState) {
        bloomStartedState = true;
        rbox.classList.add("go");
        tip.textContent = (translations[currentLang] || translations.en).bloomHolding;
        last = performance.now();
        requestAnimationFrame(loop);
      }
    }
    hit.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      start();
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (ev) {
      hit.addEventListener(ev, function () {
        hold = false;
      });
    });
    hit.addEventListener("contextmenu", function (e) {
      e.preventDefault();
    });
    hit.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        start();
        hold = false;
      }
    });
    draw();
  })();

  const target = new Date("2027-02-14T17:15:00+05:30").getTime();
  function pad(n) {
    return n < 10 ? "0" + n : "" + n;
  }
  function tc() {
    const s = Math.floor(Math.max(0, target - Date.now()) / 1000);
    document.getElementById("cd-d").textContent = Math.floor(s / 86400);
    document.getElementById("cd-h").textContent = pad(Math.floor((s % 86400) / 3600));
    document.getElementById("cd-m").textContent = pad(Math.floor((s % 3600) / 60));
    document.getElementById("cd-s").textContent = pad(s % 60);
  }
  tc();
  setInterval(tc, 1000);

  /* ========================================================================
     10. 3D SWIPE SPHERES, SPARKS, COPY ADDRESS & RSVP
     ======================================================================== */
  function makeSphere(spId, pdId, STEP, itemSel, autoMs) {
    const sp = document.getElementById(spId);
    const items = [].slice.call(sp.children);
    const n = items.length;
    const pd = document.getElementById(pdId);
    let pos = 0;
    let targetPos = 0;
    let dragging = false;
    let sx0 = 0;
    let sp0 = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;
    let moved = 0;
    let auto;
    let visible = false;
    items.forEach(function () {
      const d = document.createElement("i");
      pd.appendChild(d);
    });
    function wrap(d) {
      d = ((d % n) + n) % n;
      return d > n / 2 ? d - n : d;
    }
    function render() {
      const act = ((Math.round(pos) % n) + n) % n;
      items.forEach(function (el, i) {
        const d = wrap(i - pos);
        const ad = Math.abs(d);
        const c = Math.min(ad, 2.2);
        el.style.transform = "translateX(" + (d * STEP).toFixed(1) + "px) translateZ(" + (-c * 130).toFixed(1) + "px) rotateY(" + (-d * 32).toFixed(1) + "deg) scale(" + (1 - c * 0.13).toFixed(3) + ")";
        el.style.filter = ad < 0.04 ? "none" : "blur(" + (c * 3.2).toFixed(2) + "px) brightness(" + (1 - c * 0.06).toFixed(3) + ")";
        el.style.opacity = ad > 2.4 ? 0 : (1 - c * 0.2).toFixed(3);
        el.style.zIndex = 100 - Math.round(ad * 10);
        el.setAttribute("aria-hidden", ad < 0.5 ? "false" : "true");
      });
      for (let j = 0; j < n; j++) pd.children[j].classList.toggle("on", j === act);
    }
    function loop() {
      pos += (targetPos - pos) * (dragging ? 0.5 : 0.12);
      if (Math.abs(targetPos - pos) < 0.0005) pos = targetPos;
      render();
      requestAnimationFrame(loop);
    }
    sp.addEventListener("pointerdown", function (e) {
      dragging = true;
      moved = 0;
      sx0 = lastX = e.clientX;
      lastT = performance.now();
      sp0 = targetPos;
      v = 0;
      sp.classList.add("drag");
      try {
        sp.setPointerCapture(e.pointerId);
      } catch (_) {}
    });
    sp.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - sx0;
      moved = Math.max(moved, Math.abs(dx));
      v = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      targetPos = sp0 - dx / STEP;
    });
    function end(e) {
      if (!dragging) return;
      dragging = false;
      sp.classList.remove("drag");
      if (moved < 6 && e && e.target) {
        const it = e.target.closest(itemSel);
        if (it) {
          const d = Math.round(wrap(items.indexOf(it) - targetPos));
          targetPos = Math.round(targetPos) + d;
        }
      } else {
        const fl = -v * 0.6;
        const t2 = targetPos + Math.max(-0.6, Math.min(0.6, fl));
        const base = Math.round(sp0);
        const off = t2 - sp0;
        targetPos = Math.abs(off) < 0.25 ? base : off > 0 ? Math.max(Math.round(t2), base + 1) : Math.min(Math.round(t2), base - 1);
      }
      restart();
    }
    sp.addEventListener("pointerup", end);
    sp.addEventListener("pointercancel", end);
    function restart() {
      clearInterval(auto);
      auto = setInterval(function () {
        if (!dragging && visible) targetPos = Math.round(targetPos) + 1;
      }, autoMs);
    }
    if ("IntersectionObserver" in window)
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
      }).observe(sp);
    else visible = true;
    restart();
    render();
    requestAnimationFrame(loop);
  }
  makeSphere("sphere", "pdots", 150, ".sp-item", 3600);
  makeSphere("evsphere", "evdots", 176, ".ev-card", 4600);

  const spk = document.getElementById("sparks");
  for (let j = 0; j < 14; j++) {
    const s = document.createElement("i");
    s.style.left = rnd() * 100 + "%";
    s.style.top = rnd() * 100 + "%";
    s.style.animationDelay = (rnd() * 2.6).toFixed(2) + "s";
    s.style.scale = (0.5 + rnd()).toFixed(2);
    spk.appendChild(s);
  }

  document.getElementById("copy").addEventListener("click", function () {
    const dict = translations[currentLang] || translations.en;
    const addr = "Laxmi Vilas Heritage Gardens, J.N. Marg, Moti Baug, Vadodara, Gujarat 390001";
    const o = document.getElementById("copied");
    try {
      navigator.clipboard.writeText(addr).then(
        function () {
          o.textContent = dict.copiedNotice;
        },
        function () {
          o.textContent = addr;
        }
      );
    } catch (_) {
      o.textContent = addr;
    }
  });

  let choice = "yes";
  document.querySelectorAll("#rsvp button").forEach(function (b) {
    b.addEventListener("click", function () {
      choice = b.dataset.a;
    });
  });
  document.getElementById("rsvp").addEventListener("submit", function (e) {
    e.preventDefault();
    const dict = translations[currentLang] || translations.en;
    const n = document.getElementById("r-name").value.trim() || (currentLang === "gu" ? "મહેમાન" : currentLang === "hi" ? "अतिथि" : "Dear guest");
    this.hidden = true;
    const t = document.getElementById("thanks");
    t.hidden = false;
    t.textContent = (choice === "yes" ? dict.rsvpYesReply : dict.rsvpNoReply).replace("{name}", n);
    if (choice === "yes") burst(18);
  });
})();
