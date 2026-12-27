// AI Marathi & English Wedding Wishes + WhatsApp Message Generator

const MARATHI_WISHES = [
  (g, b) => `सप्तपदीच्या सात पावलांनी तुमच्या सहजीवनाची सुंदर सुरुवात होवो! ${g} आणि ${b} यांना मंगलमय वैवाहिक जीवनाच्या मनःपूर्वक शुभेच्छा! 🌸✨`,
  (g, b) => `संसाराच्या नव्या प्रवासात प्रेम, विश्वास आणि आनंदाची अखंड बरसात राहो. ${g} व ${b} यांचे सहजीवन सदा सुखसमृद्ध होवो हीच ईश्वरचरणी प्रार्थना! 🙏💛`,
  (g, b) => `नवदाम्पत्य ${g} आणि ${b} यांना सुखी, समृद्ध आणि आरोग्यदायी सहजीवनाच्या लाख-लाख शुभेच्छा! प्रत्येक क्षण उत्सवासारखा साजरा होवो! 🎊💐`,
  (g, b) => `दोघांची जोडी अशीच अखंड बहरत राहो, सुखाचे चांदणे सदैव तुमच्या अंगणात राहो! ${g} ♥ ${b} — शुभमंगलम्! 🪷✨`,
  (g, b) => `परमेश्वराच्या आशीर्वादाने तुमचे नवीन घर प्रेम, हास्य आणि समाधानाने भरून जावो. ${g} आणि ${b} यांना अनेक आशीर्वाद व शुभेच्छा! 🪔🌺`
];

const ENGLISH_WISHES = [
  (g, b) => `Wishing ${g} & ${b} a lifetime wrapped in warmth, laughter, and endless love. May your sacred union shine brighter every passing year! 🌸✨`,
  (g, b) => `Heartiest congratulations to the wonderful couple ${g} & ${b}! May your home always echo with joy, harmony, and cherished memories. 💐🥂`,
  (g, b) => `As you take the sacred seven steps together, may every dream you share blossom beautifully. Warmest blessings to ${g} & ${b}! 🪷💛`,
  (g, b) => `Here’s to a beautiful beginning and a lifetime of togetherness for ${g} & ${b}. So thrilled to celebrate your big day! 🎊❤️`
];

export function generateAiWish(lang = 'mr', groom = 'आदित्य देशमुख', bride = 'प्रिया कुलकर्णी') {
  const pool = lang === 'en' ? ENGLISH_WISHES : MARATHI_WISHES;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  return pick(groom, bride);
}

export function generateWhatsAppInvite({
  lang = 'mr',
  guestName = '',
  groom = 'आदित्य देशमुख',
  bride = 'प्रिया कुलकर्णी',
  dateText = 'रविवार, २४ जानेवारी २०२७',
  venue = 'पुणे',
  inviteUrl = window.location.href
}) {
  const greeting = guestName
    ? (lang === 'en' ? `Dear ${guestName},` : `सप्रेम नमस्कार ${guestName},`)
    : (lang === 'en' ? `Dear Family & Friends,` : `सप्रेम नमस्कार,`);

  if (lang === 'en') {
    return `🪷 *Wedding Invitation* 🪷\n\n${greeting}\n\nWith the blessings of our elders and Shree Ganesha, we joyfully invite you to celebrate the wedding of *${groom} & ${bride}*!\n\n📅 *Date:* ${dateText}\n📍 *Venue:* ${venue}\n\nOpen your personalized digital MangalPatrika for ceremonies, map & RSVP:\n👉 ${inviteUrl}\n\nWe warmly await your presence! 🙏✨`;
  }

  return `🪷 *|| श्री गणेशाय नमः || — शुभविवाह सस्नेह निमंत्रण* 🪷\n\n${greeting}\n\nआमच्या येथे *चि. ${groom}* व *चि. सौ. का. ${bride}* यांचा शुभविवाह सोहळा मोठ्या उत्साहात संपन्न होत आहे. या मंगल प्रसंगी आपण सहकुटुंब-सहपरिवार उपस्थित राहून वधू-वरांना शुभाशीर्वाद द्यावेत, ही नम्र विनंती!\n\n📅 *शुभ मुहूर्त:* ${dateText}\n📍 *स्थळ:* ${venue}\n\nविधी, स्थळ नकाशा आणि आपली उपस्थिती (RSVP) नोंदवण्यासाठी खालील डिजिटल मंगलपत्रिका उघडा:\n👉 ${inviteUrl}\n\nआपल्या आगमनाच्या प्रतीक्षेत! 🙏🌺`;
}
