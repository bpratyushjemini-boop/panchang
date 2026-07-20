import { Festival, Translation } from "../types/panchang";
import { calculatePanchang } from "./panchang";

// Static database of major festivals in 2026
export const STATIC_FESTIVALS_2026: Omit<Festival, "date">[] = [
  {
    id: "new-year",
    name: { en: "New Year's Day", hi: "नव वर्ष दिवस" },
    type: "holiday",
    description: {
      en: "The first day of the Gregorian calendar year, celebrated worldwide.",
      hi: "ग्रेगोरियन कैलेंडर वर्ष का पहला दिन, जिसे दुनिया भर में मनाया जाता है।",
    },
    significance: {
      en: "Marks a fresh beginning, resolution making, and global celebration.",
      hi: "एक नई शुरुआत, संकल्प लेने और वैश्विक उत्सव का प्रतीक है।",
    },
    rituals: [
      { en: "New Year countdown and resolutions", hi: "नए साल की उलटी गिनती और संकल्प" },
      { en: "Social gatherings and family dinners", hi: "सामाजिक सभाएं और पारिवारिक रात्रिभोज" },
    ],
    color: "#3B82F6",
  },
  {
    id: "makar-sankranti",
    name: { en: "Makar Sankranti", hi: "मकर संक्रांति" },
    type: "festival",
    description: {
      en: "A major harvest festival celebrating the Sun's transition into Capricorn (Makara).",
      hi: "सूर्य के मकर राशि में प्रवेश करने का एक प्रमुख फसल उत्सव।",
    },
    significance: {
      en: "Marks the end of winter solstice and start of longer days (Uttarayan).",
      hi: "शीतकालीन संक्रांति के अंत और लंबे दिनों की शुरुआत (उत्तरायण) का प्रतीक है।",
    },
    rituals: [
      { en: "Holy bath in sacred rivers", hi: "पवित्र नदियों में स्नान" },
      { en: "Kite flying", hi: "पतंग उड़ाना" },
      { en: "Eating Til-Gul (sesame and jaggery sweets)", hi: "तिल-गुड़ का सेवन" },
    ],
    muhurta: "08:15 AM to 05:45 PM",
    color: "#F97316",
  },
  {
    id: "vasant-panchami",
    name: { en: "Vasant Panchami", hi: "बसंत पंचमी" },
    type: "festival",
    description: {
      en: "Festival dedicated to Goddess Saraswati, the deity of knowledge, music, and art.",
      hi: "ज्ञान, संगीत और कला की देवी सरस्वती को समर्पित त्योहार।",
    },
    significance: {
      en: "Preparation for the arrival of spring (Vasant).",
      hi: "वसंत ऋतु के आगमन की तैयारी का प्रतीक।",
    },
    rituals: [
      { en: "Saraswati Puja & wearing yellow clothes", hi: "सरस्वती पूजा और पीले वस्त्र धारण करना" },
      { en: "Initiating children into education (Akshar Abhyasam)", hi: "बच्चों का अक्षर अभ्यास / विद्यारंभ" },
    ],
    muhurta: "07:12 AM to 12:35 PM",
    color: "#EAB308",
  },
  {
    id: "republic-day",
    name: { en: "Republic Day", hi: "गणतंत्र दिवस" },
    type: "holiday",
    description: {
      en: "Commemorates the date on which the Constitution of India came into effect in 1950.",
      hi: "1950 में भारत के संविधान के लागू होने की तिथि का स्मरण कराता है।",
    },
    significance: {
      en: "Celebrates India's transition to an independent democratic republic.",
      hi: "एक स्वतंत्र लोकतांत्रिक गणराज्य में भारत के परिवर्तन का जश्न मनाता है।",
    },
    rituals: [
      { en: "Attending flag hoisting ceremony", hi: "ध्वजारोहण समारोह में भाग लेना" },
      { en: "Watching the Republic Day Parade", hi: "गणतंत्र दिवस परेड देखना" },
    ],
    color: "#10B981",
  },
  {
    id: "maha-shivratri",
    name: { en: "Maha Shivratri", hi: "महाशिवरात्रि" },
    type: "festival",
    description: {
      en: "A major festival in honor of Lord Shiva, celebrating the solemn union of Shiva and Parvati.",
      hi: "भगवान शिव के सम्मान में मनाया जाने वाला एक प्रमुख त्योहार, जो शिव और पार्वती के विवाह का प्रतीक है।",
    },
    significance: {
      en: "Overcoming darkness and ignorance in life and the world.",
      hi: "जीवन और जगत में अंधकार और अज्ञानता पर विजय पाने का प्रतीक।",
    },
    rituals: [
      { en: "All-night vigil (Jagaran) and meditation", hi: "रात भर जागरण और ध्यान" },
      { en: "Abhishekam of Shiva Linga with milk and water", hi: "शिवलिंग का दूध और जल से अभिषेक" },
      { en: "Chanting 'Om Namah Shivaya'", hi: "'ॐ नमः शिवाय' का जाप" },
    ],
    muhurta: "12:09 AM to 01:01 AM (Nishita Kaal Puja)",
    pujaVidhi: {
      en: "Perform Puja in four quarters of the night using Bilva leaves, water, milk, and honey while chanting stotrams.",
      hi: "रात के चारों प्रहर में बिल्व पत्र, जल, दूध और शहद से पूजा करें और शिव स्तोत्रों का पाठ करें।",
    },
    color: "#6366F1",
  },
  {
    id: "holi",
    name: { en: "Holi", hi: "होली" },
    type: "festival",
    description: {
      en: "The festival of colors, celebrating the eternal love of Radha-Krishna and victory of good over evil.",
      hi: "रंगों का त्योहार, जो राधा-कृष्ण के शाश्वत प्रेम और बुराई पर अच्छाई की जीत का जश्न मनाता है।",
    },
    significance: {
      en: "Welcoming spring and the season of hope, joy, and playfulness.",
      hi: "वसंत ऋतु का स्वागत और आशा, खुशी और चंचलता के मौसम का आगमन।",
    },
    rituals: [
      { en: "Holika Dahan (bonfire) on the eve", hi: "एक शाम पहले होलिका दहन" },
      { en: "Playing with Gulal and wet colors", hi: "गुलाल और गीले रंगों से खेलना" },
      { en: "Distributing Gujiya (sweet dumplings)", hi: "गुझिया बांटना और खाना" },
    ],
    muhurta: "06:22 PM to 08:48 PM (Holika Dahan)",
    color: "#EC4899",
  },
  {
    id: "rama-navami",
    name: { en: "Rama Navami", hi: "राम नवमी" },
    type: "festival",
    description: {
      en: "Celebrates the birth of Lord Rama, the seventh avatar of Lord Vishnu.",
      hi: "भगवान विष्णु के सातवें अवतार, भगवान राम के जन्मोत्सव का प्रतीक।",
    },
    significance: {
      en: "Commemorates the descent of righteousness (Dharma) on Earth.",
      hi: "पृथ्वी पर धर्म और मर्यादा के अवतरण का स्मरण कराता है।",
    },
    rituals: [
      { en: "Reciting Ramayana and Ram Raksha Stotra", hi: "रामायण और राम रक्षा स्तोत्र का पाठ" },
      { en: "Bhajan, Kirtan, and offering panakam", hi: "भजन, कीर्तन और पनाकम का वितरण" },
      { en: "Shobha Yatra of Lord Rama", hi: "भगवान राम की शोभा यात्रा" },
    ],
    muhurta: "11:13 AM to 01:42 PM",
    color: "#EF4444",
  },
  {
    id: "mahavir-jayanti",
    name: { en: "Mahavir Jayanti", hi: "महावीर जयंती" },
    type: "holiday",
    description: {
      en: "One of the most important religious festivals for Jains, celebrating the birth of Lord Mahavira.",
      hi: "जैन धर्म के सबसे महत्वपूर्ण त्योहारों में से एक, जो भगवान महावीर के जन्मोत्सव का प्रतीक है।",
    },
    significance: {
      en: "Promotes peace, non-violence (Ahimsa), and spiritual harmony.",
      hi: "शांति, अहिंसा और आध्यात्मिक सद्भाव को बढ़ावा देता है।",
    },
    rituals: [
      { en: "Abhisheka of Lord Mahavira's idol", hi: "भगवान महावीर की मूर्ति का अभिषेक" },
      { en: "Rallies/parades displaying teachings of Jainism", hi: "जैन धर्म की शिक्षाओं को प्रदर्शित करने वाली रथयात्रा" },
    ],
    color: "#10B981",
  },
  {
    id: "hanuman-jayanti",
    name: { en: "Hanuman Jayanti", hi: "हनुमान जयंती" },
    type: "festival",
    description: {
      en: "Celebrates the birth of Lord Hanuman, the monkey god and epitome of devotion.",
      hi: "भगवान हनुमान, वानर देवता और भक्ति के प्रतीक के जन्मोत्सव का उत्सव।",
    },
    significance: {
      en: "Symbolizes strength, devotion, protection, and loyalty.",
      hi: "शक्ति, भक्ति, सुरक्षा और निष्ठा का प्रतीक।",
    },
    rituals: [
      { en: "Chanting Hanuman Chalisa multiple times", hi: "हनुमान चालीसा का पाठ" },
      { en: "Visiting Hanuman temples and offering vermillion (Sindoor)", hi: "हनुमान मंदिर जाना और सिन्दूर चढ़ाना" },
    ],
    color: "#F97316",
  },
  {
    id: "raksha-bandhan",
    name: { en: "Raksha Bandhan", hi: "रक्षा बंधन" },
    type: "festival",
    description: {
      en: "Celebrates the sacred bond of love and protection between brothers and sisters.",
      hi: "भाई और बहन के बीच प्यार और सुरक्षा के पवित्र बंधन का उत्सव।",
    },
    significance: {
      en: "Sisters tie a thread on brothers' wrists, who promise protection and support.",
      hi: "बहनें भाइयों की कलाई पर रक्षा सूत्र बांधती हैं, और भाई सुरक्षा का वचन देते हैं।",
    },
    rituals: [
      { en: "Tying Rakhi and performing Aarti", hi: "राखी बांधना और आरती करना" },
      { en: "Exchanging gifts and sweets", hi: "उपहार और मिठाई का आदान-प्रदान" },
    ],
    muhurta: "05:50 AM to 06:40 PM",
    color: "#F97316",
  },
  {
    id: "janmashtami",
    name: { en: "Krishna Janmashtami", hi: "कृष्णा जन्माष्टमी" },
    type: "festival",
    description: {
      en: "Celebrates the birth of Lord Krishna, the eighth avatar of Lord Vishnu.",
      hi: "भगवान विष्णु के आठवें अवतार भगवान कृष्ण के जन्मोत्सव का उत्सव।",
    },
    significance: {
      en: "Establishment of righteousness and destruction of evil (Kamsa).",
      hi: "धर्म की स्थापना और कंस जैसी आसुरी शक्तियों के विनाश का प्रतीक।",
    },
    rituals: [
      { en: "Fasting until midnight (birth hour)", hi: "आधी रात (जन्मोत्सव) तक व्रत रखना" },
      { en: "Decorating Baby Krishna (Ladoo Gopal) in cradles", hi: "झूले में बाल कृष्ण (लड्डू गोपाल) का श्रृंगार" },
      { en: "Dahi Handi celebrations on the next day", hi: "अगले दिन दही हांडी उत्सव" },
    ],
    muhurta: "11:58 PM to 12:44 AM (Midnight Puja)",
    color: "#8B5CF6",
  },
  {
    id: "ganesh-chaturthi",
    name: { en: "Ganesh Chaturthi", hi: "गणेश चतुर्थी" },
    type: "festival",
    description: {
      en: "Welcomes the arrival of Lord Ganesha to Earth from Kailash Parvat.",
      hi: "कैलाश पर्वत से पृथ्वी पर भगवान गणेश के आगमन का स्वागत करता है।",
    },
    significance: {
      en: "Celebrates the remover of obstacles (Vighnaharta) and patron of wisdom.",
      hi: "विघ्नहर्ता और बुद्धि के संरक्षक भगवान गणेश की आराधना का प्रतीक।",
    },
    rituals: [
      { en: "Installation of Ganesha idols at home/pandals", hi: "घरों/पंडालों में गणेश प्रतिमा की स्थापना" },
      { en: "Offering Modak (Ganesha's favorite sweet)", hi: "मोदक का भोग लगाना" },
      { en: "Ganesh Visarjan (immersion) on the final day", hi: "अंतिम दिन गणेश विसर्जन" },
    ],
    muhurta: "11:02 AM to 01:31 PM",
    color: "#EF4444",
  },
  {
    id: "gandhi-jayanti",
    name: { en: "Gandhi Jayanti", hi: "गांधी जयंती" },
    type: "holiday",
    description: {
      en: "Marks the birthday of Mahatma Gandhi, the Father of the Nation.",
      hi: "राष्ट्रपिता महात्मा गांधी के जन्मदिवस का प्रतीक।",
    },
    significance: {
      en: "Promotes the ideals of non-violence, truth, and peace.",
      hi: "अहिंसा, सत्य और शांति के आदर्शों को बढ़ावा देता है।",
    },
    rituals: [
      { en: "Prayer services and tributes at Raj Ghat", hi: "राजघाट पर प्रार्थना सभा और श्रद्धांजलि" },
      { en: "Community service and spinning wheel demonstrations", hi: "सामुदायिक सेवा और सूत कताई" },
    ],
    color: "#6B7280",
  },
  {
    id: "dussehra",
    name: { en: "Dussehra / Vijayadashami", hi: "दशहरा / विजयादशमी" },
    type: "festival",
    description: {
      en: "Celebrates Lord Rama's victory over Ravana and Durga's victory over Mahishasura.",
      hi: "रावण पर भगवान राम की और महिषासुर पर देवी दुर्गा की विजय का उत्सव।",
    },
    significance: {
      en: "Victory of Good over Evil (Dharma over Adharma).",
      hi: "बुराई पर अच्छाई (अधर्म पर धर्म) की जीत का प्रतीक।",
    },
    rituals: [
      { en: "Burning effigies of Ravana, Kumbhakarna, and Meghnada", hi: "रावण, कुंभकर्ण और मेघनाद के पुतलों का दहन" },
      { en: "Shastra Puja (worship of tools/weapons)", hi: "शस्त्र पूजा" },
      { en: "Sowing barley seeds (wheatgrass rituals)", hi: "जौ बोने की रस्म" },
    ],
    muhurta: "01:58 PM to 02:44 PM",
    color: "#EF4444",
  },
  {
    id: "karwa-chauth",
    name: { en: "Karwa Chauth", hi: "करवा चौथ" },
    type: "vrat",
    description: {
      en: "A day-long fast observed by married Hindu women for the safety and longevity of their husbands.",
      hi: "विवाहित महिलाओं द्वारा पति की सुरक्षा और लंबी आयु के लिए रखा जाने वाला एक दिवसीय निर्जला व्रत।",
    },
    significance: {
      en: "Expresses deep marital love, devotion, and community bonding.",
      hi: "दाम्पत्य प्रेम, समर्पण और पारिवारिक संबंधों का प्रतीक।",
    },
    rituals: [
      { en: "Nirjala (waterless) fast from sunrise to moonrise", hi: "सूर्योदय से चंद्रोदय तक निर्जला व्रत" },
      { en: "Sargi intake before dawn", hi: "भोर से पहले सरगी ग्रहण करना" },
      { en: "Worship of Karwa Mata and viewing moon through sieve", hi: "करवा माता की पूजा और छलनी से चांद देखना" },
    ],
    muhurta: "05:40 PM to 06:56 PM (Puja Muhurta)",
    color: "#EC4899",
  },
  {
    id: "diwali",
    name: { en: "Diwali / Deepavali", hi: "दिवाली / दीपावली" },
    type: "festival",
    description: {
      en: "The festival of lights, celebrating Lord Rama's return to Ayodhya and welcoming Goddess Lakshmi.",
      hi: "दीपों का त्योहार, जो भगवान राम की अयोध्या वापसी और देवी लक्ष्मी के स्वागत का प्रतीक है।",
    },
    significance: {
      en: "Celebrates spiritual victory of light over darkness, knowledge over ignorance.",
      hi: "अंधकार पर प्रकाश और अज्ञान पर ज्ञान की आध्यात्मिक विजय का प्रतीक।",
    },
    rituals: [
      { en: "Lighting clay lamps (diyas) and candles", hi: "मिट्टी के दीये और मोमबत्तियां जलाना" },
      { en: "Lakshmi Puja in the evening", hi: "शाम को लक्ष्मी पूजन" },
      { en: "Decorating with Rangoli and distributing sweets", hi: "रंगोली बनाना और मिठाइयां बांटना" },
    ],
    muhurta: "05:57 PM to 07:53 PM (Lakshmi Puja)",
    pujaVidhi: {
      en: "Clean puja room, install idols of Ganesha and Lakshmi, light a main oil diya, offer flowers, sweets (Kheer), and perform Aarti.",
      hi: "पूजा घर को साफ करें, गणेश और लक्ष्मी की मूर्तियां स्थापित करें, एक मुख्य तेल का दीया जलाएं, फूल और खीर चढ़ाएं और आरती करें।",
    },
    color: "#F97316",
  },
  {
    id: "guru-nanak-jayanti",
    name: { en: "Guru Nanak Jayanti", hi: "गुरु नानक जयंती" },
    type: "holiday",
    description: {
      en: "Celebrates the birth anniversary of Guru Nanak Dev Ji, the founder of Sikhism.",
      hi: "सिख धर्म के संस्थापक गुरु नानक देव जी की जयंती का उत्सव।",
    },
    significance: {
      en: "Promotes unity, selfless service, and equality of all mankind.",
      hi: "एकता, निस्वार्थ सेवा और संपूर्ण मानव जाति की समानता को बढ़ावा देता है।",
    },
    rituals: [
      { en: "Akhand Path (reading Holy Scripture)", hi: "अखंड पाठ (गुरु ग्रंथ साहिब का पाठ)" },
      { en: "Nagarkirtan processions", hi: "नगर कीर्तन जुलूस" },
      { en: "Langar (community kitchen meals)", hi: "लंगर (सामुदायिक रसोई भोजन)" },
    ],
    color: "#10B981",
  },
  {
    id: "christmas",
    name: { en: "Christmas", hi: "क्रिसमस" },
    type: "holiday",
    description: {
      en: "An annual festival commemorating the birth of Jesus Christ, celebrated globally.",
      hi: "ईसा मसीह के जन्म का स्मरण कराने वाला एक वार्षिक उत्सव, जिसे विश्व स्तर पर मनाया जाता है।",
    },
    significance: {
      en: "Promotes goodwill, sharing, love, and family reunions.",
      hi: "सद्भावना, साझा करने, प्रेम और पारिवारिक पुनर्मिलन को बढ़ावा देता है।",
    },
    rituals: [
      { en: "Decorating Christmas Tree", hi: "क्रिसमस ट्री को सजाना" },
      { en: "Midnight Mass at church", hi: "चर्च में आधी रात की प्रार्थना" },
      { en: "Gift exchange and sharing feasts", hi: "उपहारों का आदान-प्रदान और दावतें" },
    ],
    color: "#EF4444",
  },
];

// Mapping year 2026 dates to static festival IDs
export const FESTIVAL_DATES_2026: Record<string, string> = {
  "2026-01-01": "new-year",
  "2026-01-14": "makar-sankranti",
  "2026-01-22": "vasant-panchami",
  "2026-01-26": "republic-day",
  "2026-02-15": "maha-shivratri",
  "2026-03-03": "holi",
  "2026-03-27": "rama-navami",
  "2026-03-31": "mahavir-jayanti",
  "2026-04-02": "hanuman-jayanti",
  "2026-08-28": "raksha-bandhan",
  "2026-09-03": "janmashtami",
  "2026-09-15": "ganesh-chaturthi",
  "2026-10-02": "gandhi-jayanti",
  "2026-10-20": "dussehra",
  "2026-10-28": "karwa-chauth",
  "2026-11-08": "diwali",
  "2026-11-24": "guru-nanak-jayanti",
  "2026-12-25": "christmas",
};

/**
 * Returns a list of all festivals for a specific Gregorian Date,
 * incorporating both static holiday maps and dynamically calculated Vrats.
 */
export function getFestivalsForDate(date: Date, location: any): Festival[] {
  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  const dateStr = `${y}-${m}-${d}`;
  const list: Festival[] = [];

  // 1. Check static database for 2026
  const staticId = FESTIVAL_DATES_2026[dateStr];
  if (staticId) {
    const found = STATIC_FESTIVALS_2026.find((f) => f.id === staticId);
    if (found) {
      list.push({ ...found, date: dateStr } as Festival);
    }
  }

  // 2. Perform dynamic Panchang calculations to append Vrats
  const panchang = calculatePanchang(date, location);
  const tithiVal = panchang.tithi.value || 0; // 1 to 30

  // Ekadashi: Tithi 11 (Shukla Ekadashi) and Tithi 26 (Krishna Ekadashi)
  if (tithiVal === 11 || tithiVal === 26) {
    const isShukla = tithiVal === 11;
    list.push({
      id: `ekadashi-${dateStr}`,
      name: {
        en: `${isShukla ? "Shukla" : "Krishna"} Ekadashi Vrat`,
        hi: `${isShukla ? "शुक्ल" : "कृष्ण"} एकादशी व्रत`,
      },
      date: dateStr,
      type: "vrat",
      description: {
        en: "An auspicious day dedicated to Lord Vishnu, observed by keeping a fast.",
        hi: "भगवान विष्णु को समर्पित एक अत्यंत शुभ दिन, जिसे व्रत रखकर मनाया जाता है।",
      },
      significance: {
        en: "Cleanses the mind and body, and burns sins of the past.",
        hi: "मन और शरीर को शुद्ध करता है, और पापों का नाश करता है।",
      },
      rituals: [
        { en: "Strict waterless or fruit fast", hi: "निर्जला या फलाहार व्रत" },
        { en: "Worshipping Lord Vishnu and reciting Vishnu Sahasranama", hi: "भगवान विष्णु की पूजा और सहस्रनाम का पाठ" },
      ],
      color: "#8B5CF6",
    });
  }

  // Pradosh Vrat: Tithi 13 (Shukla Trayodashi) and Tithi 28 (Krishna Trayodashi)
  if (tithiVal === 13 || tithiVal === 28) {
    const isShukla = tithiVal === 13;
    list.push({
      id: `pradosh-${dateStr}`,
      name: {
        en: `${isShukla ? "Shukla" : "Krishna"} Pradosh Vrat`,
        hi: `${isShukla ? "शुक्ल" : "कृष्ण"} प्रदोष व्रत`,
      },
      date: dateStr,
      type: "vrat",
      description: {
        en: "A bi-weekly fast dedicated to Lord Shiva and Goddess Parvati, observed during twilight.",
        hi: "भगवान शिव और देवी पार्वती को समर्पित एक द्वि-साप्ताहिक व्रत, जो संध्याकाल में रखा जाता है।",
      },
      significance: {
        en: "Brings health, wealth, peace, and spiritual liberation.",
        hi: "स्वास्थ्य, समृद्धि, शांति और आध्यात्मिक मुक्ति प्रदान करता है।",
      },
      rituals: [
        { en: "Fasting from sunrise to sunset", hi: "सूर्योदय से सूर्यास्त तक उपवास" },
        { en: "Perform Shiva Puja during Pradosh Kaal (evening twilight)", hi: "प्रदोष काल (संध्याकाल) में शिव पूजा" },
      ],
      color: "#6366F1",
    });
  }

  // Sankashti / Vinayaka Chaturthi:
  // Shukla 4 (Tithi 4) is Vinayaka Chaturthi
  // Krishna 4 (Tithi 19) is Sankashti Chaturthi
  if (tithiVal === 4 || tithiVal === 19) {
    const isShukla = tithiVal === 4;
    list.push({
      id: `chaturthi-${dateStr}`,
      name: {
        en: isShukla ? "Vinayaka Chaturthi" : "Sankashti Chaturthi",
        hi: isShukla ? "विनायक चतुर्थी" : "संकष्टी चतुर्थी",
      },
      date: dateStr,
      type: "vrat",
      description: {
        en: "An auspicious monthly fasting day dedicated to Lord Ganesha.",
        hi: "भगवान गणेश को समर्पित एक शुभ मासिक उपवास का दिन।",
      },
      significance: {
        en: "Removes obstacles, grants wisdom, and fulfills worldly desires.",
        hi: "बाधाओं को दूर करता है, बुद्धि प्रदान करता है और मनोकामनाएं पूर्ण करता है।",
      },
      rituals: [
        { en: "Fast during the day", hi: "दिन में उपवास रखना" },
        { en: "Ganesha Puja and reciting Ganesha Atharvashirsha", hi: "गणेश पूजा और अथर्वशीर्ष का पाठ" },
        { en: "Breaking fast after viewing the moon (for Sankashti)", hi: "चंद्र दर्शन के बाद व्रत खोलना (संकष्टी के लिए)" },
      ],
      color: "#EF4444",
    });
  }

  // Purnima: Tithi 15
  if (tithiVal === 15) {
    list.push({
      id: `purnima-${dateStr}`,
      name: { en: "Purnima Vrat / Satyanarayan Puja", hi: "पूर्णिमा व्रत / सत्यनारायण पूजा" },
      date: dateStr,
      type: "vrat",
      description: {
        en: "Full Moon day, highly auspicious for worship, fasting, and spiritual discourse.",
        hi: "पूर्णिमा का दिन, जो पूजा, व्रत और धार्मिक अनुष्ठान के लिए अत्यंत शुभ है।",
      },
      significance: {
        en: "Invokes positive lunar energy, prosperity, and mental clarity.",
        hi: "सकारात्मक चंद्र ऊर्जा, समृद्धि और मानसिक शांति प्रदान करता है।",
      },
      rituals: [
        { en: "Satyanarayan Vrat and Katha path", hi: "सत्यनारायण व्रत और कथा का पाठ" },
        { en: "Evening Arghya to the Full Moon", hi: "शाम को पूर्ण चंद्रमा को अर्घ्य देना" },
      ],
      color: "#F59E0B",
    });
  }

  // Amavasya: Tithi 30
  if (tithiVal === 30) {
    list.push({
      id: `amavasya-${dateStr}`,
      name: { en: "Amavasya (New Moon)", hi: "अमावस्या" },
      date: dateStr,
      type: "vrat",
      description: {
        en: "New Moon day, dedicated to ancestor worship (Pitru Puja) and charity.",
        hi: "अमावस्या का दिन, जो पितृ पूजा और दान के लिए विशेष रूप से समर्पित है।",
      },
      significance: {
        en: "Provides peace to departed ancestors and clears karmic debts.",
        hi: "दिवंगत पूर्वजों को शांति प्रदान करता है और कर्म ऋणों से मुक्ति दिलाता है।",
      },
      rituals: [
        { en: "Tarpan & Pitru Puja", hi: "तर्पण और पितृ तर्पण" },
        { en: "Donating food and clothes to the needy", hi: "जरूरतमंदों को भोजन और वस्त्र दान करना" },
      ],
      color: "#1F2937",
    });
  }

  return list;
}

/**
 * Returns all festivals for a given year grouped by month (1 to 12).
 */
export function getAllFestivalsForYear(year: number, location: any): Record<number, Festival[]> {
  const result: Record<number, Festival[]> = {};
  for (let m = 1; m <= 12; m++) {
    result[m] = [];
  }

  // Generate for all 365 days of the year (specifically 2026)
  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);
  const curr = new Date(startDate);

  while (curr <= endDate) {
    const fests = getFestivalsForDate(new Date(curr), location);
    if (fests.length > 0) {
      const month = curr.getMonth() + 1;
      result[month].push(...fests);
    }
    curr.setDate(curr.getDate() + 1);
  }

  return result;
}
