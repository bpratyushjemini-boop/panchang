import { Festival, Translation } from "../types/panchang";
import { calculatePanchang } from "./panchang";
import { parseISO, format } from "date-fns";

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

  // Calculate real panchang parameters for this date
  const panchang = calculatePanchang(date, location);
  const tithiVal = panchang.tithi.value || 0; // 1 to 30
  const maasVal = panchang.maas.value || 0;   // 1 to 12

  // 1. Makar Sankranti: Solar transition into Capricorn (Sun sign = Capricorn in January)
  // Historically falls around Jan 14/15.
  if (date.getMonth() === 0 && panchang.sunSign.name === "Capricorn") {
    if (date.getDate() === 14) {
      list.push({
        id: `makar-sankranti-${y}`,
        name: { en: "Makar Sankranti", hi: "मकर संक्रांति" },
        date: dateStr,
        type: "festival",
        description: {
          en: "A major harvest festival celebrating the Sun's transition into Capricorn (Makara).",
          hi: "सूर्य के मकर राशि में प्रवेश करने का एक प्रमुख फसल उत्सव।"
        },
        significance: {
          en: "Marks the end of winter solstice and start of longer days (Uttarayan).",
          hi: "शीतकालीन संक्रांति के अंत और लंबे दिनों की शुरुआत (उत्तरायण) का प्रतीक है।"
        },
        rituals: [
          { en: "Holy bath in sacred rivers", hi: "पवित्र नदियों में स्नान" },
          { en: "Kite flying", hi: "पतंग उड़ाना" },
          { en: "Eating Til-Gul (sesame and jaggery sweets)", hi: "तिल-गुड़ का सेवन" }
        ],
        muhurta: "08:15 AM to 05:45 PM",
        color: "#F97316"
      });
    }
  }

  // 2. Ram Navami: Chaitra Shukla Navami (Maas: 1, Tithi: 9)
  if (maasVal === 1 && tithiVal === 9) {
    list.push({
      id: `rama-navami-${y}`,
      name: { en: "Rama Navami", hi: "राम नवमी" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Celebrates the birth of Lord Rama, the seventh avatar of Lord Vishnu.",
        hi: "भगवान विष्णु के सातवें अवतार, भगवान राम के जन्मोत्सव का प्रतीक।"
      },
      significance: {
        en: "Commemorates the descent of righteousness (Dharma) on Earth.",
        hi: "पृथ्वी पर धर्म और मर्यादा के अवतरण का स्मरण कराता है।"
      },
      rituals: [
        { en: "Reciting Ramayana and Ram Raksha Stotra", hi: "रामायण और राम रक्षा स्तोत्र का पाठ" },
        { en: "Bhajan, Kirtan, and offering panakam", hi: "भजन, कीर्तन और पनाकम का वितरण" }
      ],
      muhurta: "11:13 AM to 01:42 PM",
      color: "#EF4444"
    });
  }

  // 3. Hanuman Jayanti: Chaitra Shukla Purnima (Maas: 1, Tithi: 15)
  if (maasVal === 1 && tithiVal === 15) {
    list.push({
      id: `hanuman-jayanti-${y}`,
      name: { en: "Hanuman Jayanti", hi: "हनुमान जयंती" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Celebrates the birth of Lord Hanuman, the monkey god and epitome of devotion.",
        hi: "भगवान हनुमान, वानर देवता और भक्ति के प्रतीक के जन्मोत्सव का उत्सव।"
      },
      significance: {
        en: "Symbolizes strength, devotion, protection, and loyalty.",
        hi: "शक्ति, भक्ति, सुरक्षा और निष्ठा का प्रतीक।"
      },
      rituals: [
        { en: "Chanting Hanuman Chalisa multiple times", hi: "हनुमान चालीसा का पाठ" },
        { en: "Visiting Hanuman temples and offering vermillion", hi: "हनुमान मंदिर जाना और सिन्दूर चढ़ाना" }
      ],
      color: "#F97316"
    });
  }

  // 4. Guru Purnima: Ashadha Shukla Purnima (Maas: 4, Tithi: 15)
  if (maasVal === 4 && tithiVal === 15) {
    list.push({
      id: `guru-purnima-${y}`,
      name: { en: "Guru Purnima", hi: "गुरु पूर्णिमा" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Honors spiritual and academic teachers (Gurus), commemorating Sage Vyasa's birth.",
        hi: "आध्यात्मिक और शैक्षणिक गुरुओं के सम्मान का दिन, जो महर्षि वेदव्यास के जन्मोत्सव का प्रतीक है।"
      },
      significance: {
        en: "Expresses gratitude to guides who lead us from ignorance to light.",
        hi: "अज्ञानता से प्रकाश की ओर ले जाने वाले मार्गदर्शकों के प्रति आभार व्यक्त करने का दिन।"
      },
      rituals: [
        { en: "Guru Puja and offering prayers", hi: "गुरु पूजा और वंदना करना" },
        { en: "Seeking blessings from elders and teachers", hi: "बड़ों और गुरुओं से आशीर्वाद प्राप्त करना" }
      ],
      color: "#F59E0B"
    });
  }

  // 5. Raksha Bandhan: Shravana Shukla Purnima (Maas: 5, Tithi: 15)
  if (maasVal === 5 && tithiVal === 15) {
    list.push({
      id: `raksha-bandhan-${y}`,
      name: { en: "Raksha Bandhan", hi: "रक्षा बंधन" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Celebrates the sacred bond of love and protection between brothers and sisters.",
        hi: "भाई और बहन के बीच प्यार और सुरक्षा के पवित्र बंधन का उत्सव।"
      },
      significance: {
        en: "Sisters tie a thread on brothers' wrists, who promise protection and support.",
        hi: "बहनें भाइयों की कलाई पर रक्षा सूत्र बांधती हैं, और भाई सुरक्षा का वचन देते हैं।"
      },
      rituals: [
        { en: "Tying Rakhi and performing Aarti", hi: "राखी बांधना और आरती करना" },
        { en: "Exchanging gifts and sweets", hi: "उपहार और मिठाई का आदान-प्रदान" }
      ],
      muhurta: "05:50 AM to 06:40 PM",
      color: "#F97316"
    });
  }

  // 6. Janmashtami: Bhadrapada Krishna Ashtami (Maas: 6, Tithi: 23)
  if (maasVal === 6 && tithiVal === 23) {
    list.push({
      id: `janmashtami-${y}`,
      name: { en: "Krishna Janmashtami", hi: "कृष्णा जन्माष्टमी" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Celebrates the birth of Lord Krishna, the eighth avatar of Lord Vishnu.",
        hi: "भगवान विष्णु के आठवें अवतार भगवान कृष्ण के जन्मोत्सव का उत्सव।"
      },
      significance: {
        en: "Establishment of righteousness and destruction of evil (Kamsa).",
        hi: "धर्म की स्थापना और कंस जैसी आसुरी शक्तियों के विनाश का प्रतीक।"
      },
      rituals: [
        { en: "Fasting until midnight (birth hour)", hi: "आधी रात (जन्मोत्सव) तक व्रत रखना" },
        { en: "Decorating Baby Krishna (Ladoo Gopal) in cradles", hi: "झूले में बाल कृष्ण का श्रृंगार" }
      ],
      muhurta: "11:58 PM to 12:44 AM (Midnight)",
      color: "#8B5CF6"
    });
  }

  // 7. Ganesh Chaturthi: Bhadrapada Shukla Chaturthi (Maas: 6, Tithi: 4)
  if (maasVal === 6 && tithiVal === 4) {
    list.push({
      id: `ganesh-chaturthi-${y}`,
      name: { en: "Ganesh Chaturthi", hi: "गणेश चतुर्थी" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Welcomes the arrival of Lord Ganesha to Earth from Kailash Parvat.",
        hi: "कैलाश पर्वत से पृथ्वी पर भगवान गणेश के आगमन का स्वागत करता है।"
      },
      significance: {
        en: "Celebrates the remover of obstacles (Vighnaharta) and patron of wisdom.",
        hi: "विघ्नहर्ता और बुद्धि के संरक्षक भगवान गणेश की आराधना का प्रतीक।"
      },
      rituals: [
        { en: "Installation of Ganesha idols at home/pandals", hi: "घरों/पंडालों में गणेश प्रतिमा की स्थापना" },
        { en: "Offering Modak (Ganesha's favorite sweet)", hi: "मोदक का भोग लगाना" }
      ],
      muhurta: "11:02 AM to 01:31 PM",
      color: "#EF4444"
    });
  }

  // 8. Sharad Navratri Begins: Ashwin Shukla Pratipada (Maas: 7, Tithi: 1)
  if (maasVal === 7 && tithiVal === 1) {
    list.push({
      id: `navratri-begins-${y}`,
      name: { en: "Sharad Navratri Begins", hi: "शारदीय नवरात्रि प्रारंभ" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Marks the beginning of nine nights of worship dedicated to Goddess Durga and her nine forms.",
        hi: "देवी दुर्गा और उनके नौ रूपों को समर्पित नौ रातों के पावन आराधना पर्व की शुरुआत।"
      },
      significance: {
        en: "Invokes feminine cosmic energy (Shakti) and represents purification.",
        hi: "स्त्री स्वरूपा ब्रह्मांडीय ऊर्जा (शक्ति) का आह्वान और आंतरिक शुद्धि का प्रतीक।"
      },
      rituals: [
        { en: "Ghatasthapana (installation of sacred pot)", hi: "घटस्थापना / कलश स्थापना" },
        { en: "Sowing barley seeds and lighting Akhand Jyoti", hi: "जौ बोना और अखंड ज्योति जलाना" }
      ],
      color: "#F59E0B"
    });
  }

  // 9. Dussehra: Ashwin Shukla Dashami (Maas: 7, Tithi: 10)
  if (maasVal === 7 && tithiVal === 10) {
    list.push({
      id: `dussehra-${y}`,
      name: { en: "Dussehra / Vijayadashami", hi: "दशहरा / विजयादशमी" },
      date: dateStr,
      type: "festival",
      description: {
        en: "Celebrates Lord Rama's victory over Ravana and Durga's victory over Mahishasura.",
        hi: "रावण पर भगवान राम की और महिषासुर पर देवी दुर्गा की विजय का उत्सव।"
      },
      significance: {
        en: "Victory of Good over Evil (Dharma over Adharma).",
        hi: "बुराई पर अच्छाई (अधर्म पर धर्म) की जीत का प्रतीक।"
      },
      rituals: [
        { en: "Burning effigies of Ravana", hi: "रावण के पुतलों का दहन" },
        { en: "Shastra Puja (worship of tools/weapons)", hi: "शस्त्र पूजा" }
      ],
      muhurta: "01:58 PM to 02:44 PM",
      color: "#EF4444"
    });
  }

  // 10. Karva Chauth: Kartika Krishna Chaturthi (Maas: 8, Tithi: 19)
  if (maasVal === 8 && tithiVal === 19) {
    list.push({
      id: `karwa-chauth-${y}`,
      name: { en: "Karwa Chauth", hi: "करवा चौथ" },
      date: dateStr,
      type: "vrat",
      description: {
        en: "A day-long fast observed by married Hindu women for the safety and longevity of their husbands.",
        hi: "विवाहित महिलाओं द्वारा पति की सुरक्षा और लंबी आयु के लिए रखा जाने वाला एक दिवसीय निर्जला व्रत।"
      },
      significance: {
        en: "Expresses deep marital love, devotion, and community bonding.",
        hi: "दाम्पत्य प्रेम, समर्पण और पारिवारिक संबंधों का प्रतीक।"
      },
      rituals: [
        { en: "Nirjala (waterless) fast from sunrise to moonrise", hi: "सूर्योदय से चंद्रोदय तक निर्जला व्रत" },
        { en: "Worship of Karwa Mata and viewing moon through sieve", hi: "करवा माता की पूजा और छलनी से चांद देखना" }
      ],
      muhurta: "05:40 PM to 06:56 PM",
      color: "#EC4899"
    });
  }

  // 11. Diwali: Kartika Amavasya (Maas: 8, Tithi: 30)
  if (maasVal === 8 && tithiVal === 30) {
    list.push({
      id: `diwali-${y}`,
      name: { en: "Diwali / Deepavali", hi: "दिवाली / दीपावली" },
      date: dateStr,
      type: "festival",
      description: {
        en: "The festival of lights, celebrating Lord Rama's return to Ayodhya and welcoming Goddess Lakshmi.",
        hi: "दीपों का त्योहार, जो भगवान राम की अयोध्या वापसी और देवी लक्ष्मी के स्वागत का प्रतीक है।"
      },
      significance: {
        en: "Celebrates spiritual victory of light over darkness, knowledge over ignorance.",
        hi: "अंधकार पर प्रकाश और अज्ञान पर ज्ञान की आध्यात्मिक विजय का प्रतीक।"
      },
      rituals: [
        { en: "Lighting clay lamps (diyas) and candles", hi: "दीये जलाना" },
        { en: "Lakshmi Puja in the evening", hi: "शाम को लक्ष्मी पूजन" }
      ],
      muhurta: "05:57 PM to 07:53 PM",
      color: "#F97316"
    });
  }

  // 12. Maha Shivratri: Phalguna Krishna Chaturdashi (Maas: 12, Tithi: 29)
  if (maasVal === 12 && tithiVal === 29) {
    list.push({
      id: `maha-shivratri-${y}`,
      name: { en: "Maha Shivratri", hi: "महाशिवरात्रि" },
      date: dateStr,
      type: "festival",
      description: {
        en: "A major festival in honor of Lord Shiva, celebrating the solemn union of Shiva and Parvati.",
        hi: "भगवान शिव के सम्मान में मनाया जाने वाला एक प्रमुख त्योहार, जो शिव और पार्वती के विवाह का प्रतीक है।"
      },
      significance: {
        en: "Overcoming darkness and ignorance in life and the world.",
        hi: "जीवन और जगत में अंधकार और अज्ञानता पर विजय पाने का प्रतीक।"
      },
      rituals: [
        { en: "All-night vigil (Jagaran) and meditation", hi: "रात भर जागरण और ध्यान" },
        { en: "Abhishekam of Shiva Linga with milk and water", hi: "शिवलिंग का दूध और जल से अभिषेक" }
      ],
      muhurta: "12:09 AM to 01:01 AM",
      color: "#6366F1"
    });
  }

  // 13. Holi: Phalguna Shukla Purnima (Maas: 12, Tithi: 15)
  if (maasVal === 12 && tithiVal === 15) {
    list.push({
      id: `holi-${y}`,
      name: { en: "Holi", hi: "होली" },
      date: dateStr,
      type: "festival",
      description: {
        en: "The festival of colors, celebrating the eternal love of Radha-Krishna and victory of good over evil.",
        hi: "रंगों का त्योहार, जो राधा-कृष्ण के शाश्वत प्रेम और बुराई पर अच्छाई की जीत का जश्न मनाता है।"
      },
      significance: {
        en: "Welcoming spring and the season of hope, joy, and playfulness.",
        hi: "वसंत ऋतु का स्वागत और आशा, खुशी और चंचलता के मौसम का आगमन।"
      },
      rituals: [
        { en: "Holika Dahan (bonfire) on the eve", hi: "एक शाम पहले होलिका दहन" },
        { en: "Playing with Gulal and wet colors", hi: "गुलाल और गीले रंगों से खेलना" }
      ],
      muhurta: "06:22 PM to 08:48 PM",
      color: "#EC4899"
    });
  }

  // 14. Ekadashi (Tithi 11 or 26)
  if (tithiVal === 11 || tithiVal === 26) {
    const isShukla = tithiVal === 11;
    list.push({
      id: `ekadashi-${dateStr}`,
      name: {
        en: `${isShukla ? "Shukla" : "Krishna"} Ekadashi Vrat`,
        hi: `${isShukla ? "शुक्ल" : "कृष्ण"} एकादशी व्रत`
      },
      date: dateStr,
      type: "vrat",
      description: {
        en: "An auspicious day dedicated to Lord Vishnu, observed by keeping a fast.",
        hi: "भगवान विष्णु को समर्पित एक अत्यंत शुभ दिन, जिसे व्रत रखकर मनाया जाता है।"
      },
      significance: {
        en: "Cleanses the mind and body, and burns sins of the past.",
        hi: "मन और शरीर को शुद्ध करता है, और पापों का नाश करता है।"
      },
      rituals: [
        { en: "Strict waterless or fruit fast", hi: "निर्जला या फलाहार व्रत" },
        { en: "Worshipping Lord Vishnu and reciting Vishnu Sahasranama", hi: "भगवान विष्णु की पूजा और सहस्रनाम का पाठ" }
      ],
      color: "#8B5CF6"
    });
  }

  // 15. Purnima Vrat (Tithi 15) - Only add if not already flagged by Guru Purnima or Raksha Bandhan or Holi
  if (tithiVal === 15 && !list.some(f => f.id.startsWith("guru-") || f.id.startsWith("raksha-") || f.id.startsWith("holi-"))) {
    list.push({
      id: `purnima-${dateStr}`,
      name: { en: "Purnima Vrat", hi: "पूर्णिमा व्रत" },
      date: dateStr,
      type: "vrat",
      description: {
        en: "Full Moon day, highly auspicious for worship, fasting, and spiritual discourse.",
        hi: "पूर्णिमा का दिन, जो पूजा, व्रत और धार्मिक अनुष्ठान के लिए अत्यंत शुभ है।"
      },
      significance: {
        en: "Invokes positive lunar energy, prosperity, and mental clarity.",
        hi: "सकारात्मक चंद्र ऊर्जा, समृद्धि और मानसिक शांति प्रदान करता है।"
      },
      rituals: [
        { en: "Satyanarayan Vrat and Katha path", hi: "सत्यनारायण व्रत और कथा का पाठ" },
        { en: "Evening Arghya to the Full Moon", hi: "शाम को पूर्ण चंद्रमा को अर्घ्य देना" }
      ],
      color: "#F59E0B"
    });
  }

  // 16. Amavasya (Tithi 30) - Only add if not already flagged by Diwali
  if (tithiVal === 30 && !list.some(f => f.id.startsWith("diwali-"))) {
    list.push({
      id: `amavasya-${dateStr}`,
      name: { en: "Amavasya (New Moon)", hi: "अमावस्या" },
      date: dateStr,
      type: "vrat",
      description: {
        en: "New Moon day, dedicated to ancestor worship (Pitru Puja) and charity.",
        hi: "अमावस्या का दिन, जो पितृ पूजा और दान के लिए विशेष रूप से समर्पित है।"
      },
      significance: {
        en: "Provides peace to departed ancestors and clears karmic debts.",
        hi: "दिवंगत पूर्वजों को शांति प्रदान करता है और कर्म ऋणों से मुक्ति दिलाता है।"
      },
      rituals: [
        { en: "Tarpan & Pitru Puja", hi: "तर्पण और पितृ तर्पण" },
        { en: "Donating food and clothes to the needy", hi: "जरूरतमंदों को भोजन और वस्त्र दान करना" }
      ],
      color: "#1F2937"
    });
  }

  // Standard static holidays (Greogorian calendar milestones)
  if (date.getMonth() === 0 && date.getDate() === 1) {
    list.push({
      id: `new-year-${y}`,
      name: { en: "New Year's Day", hi: "नव वर्ष दिवस" },
      date: dateStr,
      type: "holiday",
      description: {
        en: "The first day of the Gregorian calendar year, celebrated worldwide.",
        hi: "ग्रेगोरियन कैलेंडर वर्ष का पहला दिन, जिसे दुनिया भर में मनाया जाता है।"
      },
      significance: {
        en: "Marks a fresh beginning, resolution making, and global celebration.",
        hi: "एक नई शुरुआत, संकल्प लेने और वैश्विक उत्सव का प्रतीक है।"
      },
      rituals: [
        { en: "New Year countdown and resolutions", hi: "नए साल की उलटी गिनती और संकल्प" }
      ],
      color: "#3B82F6"
    });
  }
  if (date.getMonth() === 0 && date.getDate() === 26) {
    list.push({
      id: `republic-day-${y}`,
      name: { en: "Republic Day", hi: "गणतंत्र दिवस" },
      date: dateStr,
      type: "holiday",
      description: {
        en: "Commemorates the date on which the Constitution of India came into effect in 1950.",
        hi: "1950 में भारत के संविधान के लागू होने की तिथि का स्मरण कराता है।"
      },
      significance: {
        en: "Celebrates India's transition to an independent democratic republic.",
        hi: "एक स्वतंत्र लोकतांत्रिक गणराज्य में भारत के परिवर्तन का जश्न मनाता है।"
      },
      rituals: [
        { en: "Attending flag hoisting ceremony", hi: "ध्वजारोहण समारोह में भाग लेना" }
      ],
      color: "#10B981"
    });
  }
  if (date.getMonth() === 9 && date.getDate() === 2) {
    list.push({
      id: `gandhi-jayanti-${y}`,
      name: { en: "Gandhi Jayanti", hi: "गांधी जयंती" },
      date: dateStr,
      type: "holiday",
      description: {
        en: "Marks the birthday of Mahatma Gandhi, the Father of the Nation.",
        hi: "राष्ट्रपिता महात्मा गांधी के जन्मदिवस का प्रतीक।"
      },
      significance: {
        en: "Promotes the ideals of non-violence, truth, and peace.",
        hi: "अहिंसा, सत्य और शांति के आदर्शों को बढ़ावा देता है।"
      },
      rituals: [
        { en: "Prayer services and tributes at Raj Ghat", hi: "राजघाट पर प्रार्थना सभा और श्रद्धांजलि" }
      ],
      color: "#6B7280"
    });
  }
  if (date.getMonth() === 11 && date.getDate() === 25) {
    list.push({
      id: `christmas-${y}`,
      name: { en: "Christmas", hi: "क्रिसमस" },
      date: dateStr,
      type: "holiday",
      description: {
        en: "An annual festival commemorating the birth of Jesus Christ, celebrated globally.",
        hi: "ईसा मसीह के जन्म का स्मरण कराने वाला एक वार्षिक उत्सव, जिसे विश्व स्तर पर मनाया जाता है।"
      },
      significance: {
        en: "Promotes goodwill, sharing, love, and family reunions.",
        hi: "सद्भावना, साझा करने, प्रेम और पारिवारिक पुनर्मिलन को बढ़ावा देता है।"
      },
      rituals: [
        { en: "Decorating Christmas Tree", hi: "क्रिसमस ट्री को सजाना" }
      ],
      color: "#EF4444"
    });
  }

  return list;
}

/**
 * Dynamic upcoming festival scanner.
 * Scans the next 60 days starting from `startDate` and returns calculated festivals.
 */
export function getUpcomingFestivals(
  startDate: Date,
  location: any,
  count = 3
): (Festival & { daysRemaining: number })[] {
  const list: (Festival & { daysRemaining: number })[] = [];
  const curr = new Date(startDate);
  curr.setHours(12, 0, 0, 0); // avoid timezone skips

  for (let i = 0; i < 60; i++) {
    const fests = getFestivalsForDate(new Date(curr), location);
    for (const f of fests) {
      // Calculate day difference
      const msDiff = curr.getTime() - startDate.getTime();
      const daysRemaining = Math.ceil(msDiff / (1000 * 60 * 60 * 24));
      
      // Prevent duplicates
      if (!list.some((existing) => existing.name.en === f.name.en)) {
        list.push({
          ...f,
          daysRemaining: daysRemaining >= 0 ? daysRemaining : 0
        });
      }
      
      if (list.length >= count) {
        return list;
      }
    }
    curr.setDate(curr.getDate() + 1);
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

  const startDate = new Date(year, 0, 1);
  const endDate = new Date(year, 11, 31);
  const curr = new Date(startDate);
  curr.setHours(12, 0, 0, 0);

  while (curr <= endDate) {
    const fests = getFestivalsForDate(new Date(curr), location);
    for (const f of fests) {
      // Group unique events by month
      const month = curr.getMonth() + 1;
      if (!result[month].some((existing) => existing.name.en === f.name.en)) {
        result[month].push(f);
      }
    }
    curr.setDate(curr.getDate() + 1);
  }

  return result;
}
