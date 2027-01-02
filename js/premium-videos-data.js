// Premium Vertical 9:16 Video Invitations Catalog (Studio Art + Multi-Scene Cinematic Reels) — Starts ₹999/-

export const PREMIUM_CATEGORIES = [
  { id: 'all', nameMr: 'सर्व प्रीमियम व्हिडिओ (१८)', nameEn: 'All Video Styles (18)' },
  { id: 'with-caricature', nameMr: 'कॅरिकेचर व्हिडिओ (₹९९९+)', nameEn: 'With Caricature (₹999+)' },
  { id: 'caricature-portfolio', nameMr: 'शाही कस्टम कॅरिकेचर (₹१,०९९+)', nameEn: 'Royal Caricature (₹1,099+)' },
  { id: '3d-walkthrough', nameMr: '३D महाल वॉकथ्रू (₹१,४९९+)', nameEn: '3D Palace CGI (₹1,499+)' },
  { id: 'ai-cartoon', nameMr: 'AI कार्टून व दार उघडणारे (₹९९९+)', nameEn: 'AI Cartoon Reveals (₹999+)' }
];

const ART = {
  ganeshArch: './assets/prem-ganesh-arch.jpg',
  caricatureCouple: './assets/prem-caricature-couple.jpg',
  mandapMarigold: './assets/prem-mandap-marigold.jpg',
  southTemple: './assets/prem-south-temple.jpg',
  courtyard3d: './assets/prem-3d-courtyard.jpg',
  chandelier3d: './assets/prem-3d-chandelier.jpg',
  templeDoors: './assets/prem-temple-doors.jpg',
  shivArch: './assets/prem-shiv-arch.jpg'
};

export const PREMIUM_VIDEO_TEMPLATES = [
  // Category 1: WITH CARICATURE
  {
    slug: 'caricature-dr-floral-101',
    category: 'with-caricature',
    code: 'Design #101',
    price: 999,
    duration: '1:30',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.ganeshArch,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'गणेश वंदना व शाही कॅरिकेचर #१०१',
    nameEn: 'Ganesh Arch & Royal Caricature #101',
    badgeMr: '⭐ सर्वाधिक लोकप्रिय',
    badgeEn: '⭐ Best Seller',
    palette: { bg: '#f6efe6', primary: '#6b1228', accent: '#c9972c', gold: '#f5b841' },
    revealStyle: 'floral-arch',
    descMr: 'संगमरवरी कमानीवर बाळगणेश दर्शन, फुलांच्या वेली, ३D वर-वधू कॅरिकेचर आणि सप्तपदी मंडप दृश्य.',
    descEn: 'Carved marble Ganesha archway opening into Pixar-grade 3D couple caricature & royal mandap finale.',
    scenes: [
      { image: ART.ganeshArch, motion: 'ken-zoom-in', lightCard: true, tagMr: 'प्रवेश व गणेश वंदना', tagEn: 'Ganesh Invocation', titleMr: '|| वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ||', titleEn: '|| Shree Ganeshaya Namah ||' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: '३D कॅरिकेचर जोडी', tagEn: '3D Couple Caricature', titleMr: 'नवजीवन प्रवासाची मंगल सुरुवात', titleEn: 'And Then There Was Forever Together' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'विधी व मुहूर्त', tagEn: 'Ceremony & Muhurat', titleMr: 'हळद, संगीत व शुभविवाह सोहळा', titleEn: 'Haldi, Sangeet & Wedding Ceremony' },
      { image: ART.chandelier3d, motion: 'ken-zoom-out', lightCard: false, tagMr: 'स्वागत समारंभ', tagEn: 'Grand Reception', titleMr: 'स्नेहभोजन आणि हार्दिक आमंत्रण', titleEn: 'Cordially Inviting You & Your Family' }
    ]
  },
  {
    slug: 'caricature-marigold-mandap-105',
    category: 'with-caricature',
    code: 'Design #105',
    price: 999,
    duration: '1:25',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.mandapMarigold,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'झेंडू फुलांचा शाही मंडप कॅरिकेचर #१०५',
    nameEn: 'Marigold Dome Mandap Caricature #105',
    badgeMr: '🌼 झेंडू मंडप',
    badgeEn: '🌼 Mandap Theme',
    palette: { bg: '#fff5e6', primary: '#7c2d12', accent: '#f59e0b', gold: '#fbbf24' },
    revealStyle: 'mandap-dome',
    descMr: 'पिवळ्या-केशरी झेंडूच्या फुलांनी सजलेला घुमट, झुमरे, पारंपरिक वर-वधू कॅरिकेचर व सनई धून.',
    descEn: 'Golden marigold garlands draped over carved sandstone mandap dome with animated couple entry.',
    scenes: [
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'मंडप प्रवेश', tagEn: 'Mandap Entry', titleMr: '|| श्री गणेशाय नमः ||', titleEn: 'Welcome to the Auspicious Mandap' },
      { image: ART.ganeshArch, motion: 'ken-zoom-out', lightCard: true, tagMr: 'आमंत्रक परिवार', tagEn: 'Family Blessings', titleMr: 'सपरिवार स्नेहपूर्वक निमंत्रण', titleEn: 'With Blessings of Elders & Family' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'वर-वधू कॅरिकेचर', tagEn: 'Bride & Groom Avatar', titleMr: 'हसरे ३D कॅरिकेचर रूप व नावे', titleEn: 'Custom Illustrated Bride & Groom' },
      { image: ART.templeDoors, motion: 'ken-zoom-in', lightCard: false, tagMr: 'शुभ दिनाची आठवण', tagEn: 'Save The Date', titleMr: 'सप्तपदी, अक्षता व स्नेहभोजन', titleEn: 'Save the Date & Venue Details' }
    ]
  },
  {
    slug: 'caricature-south-temple-144',
    category: 'with-caricature',
    code: 'Design #144',
    price: 1099,
    duration: '1:30',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.southTemple,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'दक्षिण भारतीय गोपुरम मंदिर कॅरिकेचर #१४४',
    nameEn: 'South Indian Temple Gopuram #144',
    badgeMr: '🛕 मंदिर शैली',
    badgeEn: '🛕 Temple Heritage',
    palette: { bg: '#e6f6fa', primary: '#7c2d12', accent: '#0284c7', gold: '#f5b841' },
    revealStyle: 'temple-gopuram',
    descMr: 'हिरवी केळीची पाने, पवित्र जलतलाव व भव्य गोपुरम मंदिराची ३D अ‍ॅनिमेटेड कमान उघडणारी पत्रिका.',
    descEn: 'Grand South Indian temple gopuram flanked by banana palms over serene reflection pool.',
    scenes: [
      { image: ART.southTemple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'मंदिर प्रवेश', tagEn: 'Temple Gopuram', titleMr: '|| शुभम भवतु • श्री गणेशाय नमः ||', titleEn: 'Sacred Temple Bells Awakening' },
      { image: ART.ganeshArch, motion: 'ken-zoom-out', lightCard: true, tagMr: 'गणेश वंदना व मुहूर्त', tagEn: 'Muhurtham', titleMr: 'काशी यात्रा व मंगल वाद्य निनाद', titleEn: 'Kashi Yatra & Muhurtham Timing' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'जोडी कॅरिकेचर', tagEn: 'Couple Portrait', titleMr: 'पारंपरिक कांचीवरम व शाही जोडी', titleEn: 'Traditional Silk Couple Illustration' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'विवाह स्थळ', tagEn: 'Venue & Dining', titleMr: 'कल्याण मंडपम व स्नेहभोजन', titleEn: 'Kalyana Mandapam & Sadhya Feast' }
    ]
  },
  {
    slug: 'caricature-mughal-turquoise-007',
    category: 'with-caricature',
    code: 'Design #007',
    price: 999,
    duration: '1:20',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.templeDoors,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'नक्षीदार सूर्य-द्वार व शाही झरोखा #००७',
    nameEn: 'Carved Royal Palace Doors & Jharokha #007',
    badgeMr: '🦚 शाही द्वार',
    badgeEn: '🦚 Royal Gates',
    palette: { bg: '#ecfdf5', primary: '#0f766e', accent: '#0d9488', gold: '#fbbf24' },
    revealStyle: 'wooden-doors',
    descMr: 'सूर्यमंडल नक्षीदार किल्लेवजा लाकडी दरवाजे सुवर्ण प्रकाशात उघडणारी शाही अ‍ॅनिमेटेड व्हिडिओ पत्रिका.',
    descEn: 'Carved brass-studded temple palace doors parting in golden rays to reveal the wedding celebration.',
    scenes: [
      { image: ART.templeDoors, motion: 'ken-zoom-in', lightCard: false, tagMr: 'सुवर्ण द्वार प्रवेश', tagEn: 'Royal Doors Open', titleMr: 'नक्षीदार महाद्वार व सुवर्ण प्रकाश', titleEn: 'Opening the Carved Palace Gates' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'वर व वधू स्वागत', tagEn: 'Couple Showcase', titleMr: 'दोन राजघराण्यांचा शुभ संगम', titleEn: 'Royal Animated Couple Entry' },
      { image: ART.chandelier3d, motion: 'ken-zoom-in', lightCard: false, tagMr: 'संगीत व मेहंदी', tagEn: 'Sangeet & Mehendi', titleMr: 'संगीतमय सायंकाळ व नृत्य सोहळा', titleEn: 'Mehendi & Musical Sangeet Evening' },
      { image: ART.courtyard3d, motion: 'ken-zoom-out', lightCard: false, tagMr: 'शुभविवाह निमंत्रण', tagEn: 'Wedding Call', titleMr: 'सस्नेह निमंत्रण व शुभेच्छा', titleEn: 'Join Us for the Royal Celebration' }
    ]
  },
  {
    slug: 'caricature-pink-chandelier-118',
    category: 'with-caricature',
    code: 'Design #118',
    price: 1099,
    duration: '1:30',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.caricatureCouple,
    posterCoupleSub: ART.chandelier3d,
    nameMr: 'फ्लोरल कमान व कॅरिकेचर स्टोरी #११८',
    nameEn: 'Floral Palace Arch & Couple Story #118',
    badgeMr: '🌸 रोझ महाल',
    badgeEn: '🌸 Rose Mahal',
    palette: { bg: '#fdf2f8', primary: '#831843', accent: '#db2777', gold: '#f5b841' },
    revealStyle: 'floral-arch',
    descMr: 'गुलाबी-केशरी फुलांची महाल कमान, झगमगणारी रोषणाई आणि अस्सल ३D वर-वधू कॅरिकेचर व्हिडिओ.',
    descEn: 'Pastel floral palace arch with warm fairy lighting framing the bespoke 3D couple caricature.',
    scenes: [
      { image: ART.ganeshArch, motion: 'ken-zoom-in', lightCard: true, tagMr: 'मंगल आरंभ', tagEn: 'Blossom Opening', titleMr: '|| श्री गणेशाय नमः ||', titleEn: 'Lotus & Marble Arch Blessing' },
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'वर-वधू परिचय', tagEn: 'Couple Intro', titleMr: 'नववधू व वर — ३D कॅरिकेचर', titleEn: 'Luxury 3D Caricature Couple' },
      { image: ART.mandapMarigold, motion: 'ken-pan-up', lightCard: false, tagMr: 'कार्यक्रम वेळापत्रक', tagEn: 'Events Lineup', titleMr: 'मेहंदी • हळद • संगीत • विवाह', titleEn: 'All Wedding Events & Attire Guide' },
      { image: ART.chandelier3d, motion: 'ken-zoom-out', lightCard: false, tagMr: 'निमंत्रक परिवार', tagEn: 'RSVP & Hosts', titleMr: 'आपल्या आगमनाची वाट पाहत आहोत', titleEn: 'With Warm Regards from Both Families' }
    ]
  },

  // Category 2: ROYAL CARICATURE PORTFOLIO
  {
    slug: 'portfolio-ivory-wax-envelope',
    category: 'caricature-portfolio',
    code: 'Sample #63',
    price: 1099,
    duration: '1:25',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.ganeshArch,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'मार्बल फ्लोरल कमान व गणेश व्हिडिओ #६३',
    nameEn: 'Ivory Marble Floral Arch & Seal #63',
    badgeMr: '💌 शाही निमंत्रण',
    badgeEn: '💌 Ivory Seal Reveal',
    palette: { bg: '#faf6ef', primary: '#6b1228', accent: '#9f1239', gold: '#c9972c' },
    revealStyle: 'wax-envelope',
    descMr: 'एम्बॉस्ड आयव्हरी संगमरवरी कमान, गुलाब-मोगरा हारांसह श्री गणेशाचा पवित्र अ‍ॅनिमेटेड प्रवेश.',
    descEn: 'Carved ivory marble archway lined with jasmine & roses unveiling the couple & ceremony cards.',
    scenes: [
      { image: ART.ganeshArch, motion: 'ken-zoom-in', lightCard: true, tagMr: 'मंगल आरंभ', tagEn: 'Sacred Awakening', titleMr: 'शाही मोहरबंद निमंत्रण पत्रिका', titleEn: 'Soliciting Your Gracious Presence' },
      { image: ART.templeDoors, motion: 'ken-zoom-out', lightCard: false, tagMr: 'द्वार उघडते', tagEn: 'Doors Open', titleMr: 'सौख्य, समृद्धी व मंगलाशीर्वाद', titleEn: 'Golden Light & Rose Petals' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'मुख्य सोहळा व कॅरिकेचर', tagEn: 'Caricature Slide', titleMr: 'कस्टम जोडप्याचे ३D चित्र व विधी', titleEn: 'Custom Caricature & Pheras Schedule' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'स्थळ व स्वागत', tagEn: 'Reception & Map', titleMr: 'स्नेहभोजन व स्वागत समारंभ', titleEn: 'Grand Reception & Warm Welcome' }
    ]
  },
  {
    slug: 'portfolio-carved-temple-bells',
    category: 'caricature-portfolio',
    code: 'Sample #75',
    price: 1199,
    duration: '1:30',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.shivArch,
    posterCoupleSub: ART.mandapMarigold,
    nameMr: 'घंटानाद व सुवर्ण कलश गणेश-शिव पत्रिका #७५',
    nameEn: 'Sacred Bells & Golden Filigree Arch #75',
    badgeMr: '🔔 घंटानाद',
    badgeEn: '🔔 Sacred Bells',
    palette: { bg: '#fef3e2', primary: '#78350f', accent: '#b45309', gold: '#f5b841' },
    revealStyle: 'bells-arch',
    descMr: 'डोलणाऱ्या सोनेरी घंटा, कोरीव संगमरवरी सुवर्ण कमान, पवित्र कलश आणि दीपोत्सव अ‍ॅनिमेशन.',
    descEn: 'Warm oil lamps and intricate golden filigree arches framing devotional blessings & wedding timeline.',
    scenes: [
      { image: ART.shivArch, motion: 'ken-zoom-in', lightCard: true, tagMr: 'घंटानाद आरती', tagEn: 'Sacred Bells Chime', titleMr: '|| श्री गणेशाय नमः ||', titleEn: 'Echoing Brass Bells & Golden Diya' },
      { image: ART.mandapMarigold, motion: 'ken-pan-up', lightCard: false, tagMr: 'आई-वडील व कुळदैवत', tagEn: 'Family Blessings', titleMr: 'कुलदैवत व वडीलधाऱ्यांचे आशीर्वाद', titleEn: 'Elders Blessings & Mandap Decor' },
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'वर-वधू प्रवेश', tagEn: 'Couple Portrait', titleMr: 'शाही पोशाखातील वर व वधू', titleEn: 'Animated Bride & Groom Caricature' },
      { image: ART.chandelier3d, motion: 'ken-zoom-out', lightCard: false, tagMr: 'सप्तपदी व स्नेहभोजन', tagEn: 'Muhurat & Feast', titleMr: 'सप्तपदी शुभ मुहूर्त व पंगत', titleEn: 'Auspicious Muhurat & Dinner' }
    ]
  },
  {
    slug: 'portfolio-dark-palace-jaali',
    category: 'caricature-portfolio',
    code: 'Ak-77',
    price: 1299,
    duration: '1:40',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.templeDoors,
    posterCoupleSub: ART.chandelier3d,
    nameMr: 'डार्क वुड महाल व रॉयल दिवाणखाना Ak-77',
    nameEn: 'Teakwood Palace Gates & Imperial Hall Ak-77',
    badgeMr: '🏰 राजमहाल शैली',
    badgeEn: '🏰 Imperial Hall',
    palette: { bg: '#2e1022', primary: '#fdf4e7', accent: '#f472b6', gold: '#f5b841' },
    revealStyle: 'wooden-doors',
    descMr: 'कोरीव लाकडी महालाचे दरवाजे उघडून आत क्रिस्टल झुंबरांचा भव्य दिवाणखाना दाखवणारा लक्झरी व्हिडिओ.',
    descEn: 'Carved teakwood fortress doors swing open into an imperial chandelier-lit celebration ballroom.',
    scenes: [
      { image: ART.templeDoors, motion: 'ken-zoom-in', lightCard: false, tagMr: 'राजमहाल द्वार', tagEn: 'Palace Gate Opens', titleMr: 'राजेशाही महालाचे भव्य स्वागत', titleEn: 'Heavy Carved Doors Opening' },
      { image: ART.chandelier3d, motion: 'ken-pan-up', lightCard: false, tagMr: 'शाही दिवाणखाना', tagEn: 'Ballroom Courtyard', titleMr: 'दोन घराण्यांचा शाही मिलाफ', titleEn: 'Chandelier Lit Celebration Hall' },
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'शाही वर-वधू चित्र', tagEn: 'Royal Caricature', titleMr: 'शेरवानी व भरजरी लहेंग्यात जोडी', titleEn: 'Royal Groom & Bride Caricature' },
      { image: ART.courtyard3d, motion: 'ken-zoom-out', lightCard: false, tagMr: 'रिसेप्शन व शुभेच्छा', tagEn: 'Royal Reception', titleMr: 'सस्नेह निमंत्रण • वेळेवर पधारावे', titleEn: 'Join Us Under the Palace Stars' }
    ]
  },
  {
    slug: 'portfolio-leather-gold-book',
    category: 'caricature-portfolio',
    code: 'Sample #88',
    price: 1199,
    duration: '1:25',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.chandelier3d,
    posterCoupleSub: ART.mandapMarigold,
    nameMr: 'सुवर्ण महाल व अ‍ॅनिमेटेड लग्नसोहळा #८८',
    nameEn: 'Gold-Arch Heritage Celebration #88',
    badgeMr: '📖 शाही सोहळा',
    badgeEn: '📖 Golden Foil',
    palette: { bg: '#3e2723', primary: '#fef3c7', accent: '#f59e0b', gold: '#fbbf24' },
    revealStyle: 'leather-book',
    descMr: 'सोनेरी नक्षीदार महाल स्तंभ, कँडल कंदील आणि प्रत्येक विधीसाठी स्वतंत्र अ‍ॅनिमेटेड दृश्य.',
    descEn: 'Gilded architectural arches & glowing candle lanterns unveiling each multi-day wedding ritual.',
    scenes: [
      { image: ART.templeDoors, motion: 'ken-zoom-in', lightCard: false, tagMr: 'शाही सुरुवात', tagEn: 'Grand Opening', titleMr: 'सुवर्ण प्रकाशात शुभमंगल प्रवेश', titleEn: 'Sun-Medallion Palace Gates' },
      { image: ART.mandapMarigold, motion: 'ken-pan-up', lightCard: false, tagMr: 'साखरपुडा व हळद', tagEn: 'Haldi & Mandap', titleMr: 'झेंडूच्या माळांत नटलेला मंडप', titleEn: 'Marigold Mandap Ceremony' },
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'वर व वधू ओळख', tagEn: 'Wedding Couple', titleMr: 'नवदाम्पत्याचे प्रेमळ कॅरिकेचर', titleEn: 'Illustrated Couple Showcase' },
      { image: ART.chandelier3d, motion: 'ken-zoom-out', lightCard: false, tagMr: 'स्नेहभोजन व स्वागत', tagEn: 'Venue & Feast', titleMr: 'आपली स्नेहमयी उपस्थिती प्रार्थनीय', titleEn: 'Grand Reception & RSVP' }
    ]
  },
  {
    slug: 'portfolio-sikh-anand-karaj',
    category: 'caricature-portfolio',
    code: 'Sample A-73',
    price: 1199,
    duration: '1:35',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.courtyard3d,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'आनंद कारज व पंजाबी रॉयल कॅरिकेचर A-73',
    nameEn: 'Royal Punjabi & Anand Karaj Invite A-73',
    badgeMr: '☬ पंजाबी / शीख',
    badgeEn: '☬ Anand Karaj',
    palette: { bg: '#fff7ed', primary: '#991b1b', accent: '#f59e0b', gold: '#fbbf24' },
    revealStyle: 'floral-arch',
    descMr: 'शाही महाल, उत्सवपूर्ण कमानी व आनंद कारज / संगीत नाईटसाठी खास सजवलेले ३D कॅरिकेचर व्हिडिओ.',
    descEn: 'Majestic palace courtyards, golden domes & vibrant 3D couple portraits for Anand Karaj & Sangeet.',
    scenes: [
      { image: ART.courtyard3d, motion: 'ken-zoom-in', lightCard: false, tagMr: 'शाही स्वागत', tagEn: 'Sacred Opening', titleMr: 'इक ओंकार • आनंद कारज निमंत्रण', titleEn: 'Golden Palace Courtyards' },
      { image: ART.chandelier3d, motion: 'ken-pan-up', lightCard: false, tagMr: 'मेहंदी व लेडीज संगीत', tagEn: 'Ladies Sangeet', titleMr: 'ढोलकी संगीत व जागों सेरेमनी', titleEn: 'Jaggo Night, Mehendi & Sangeet' },
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'आनंद कारज व जोडी', tagEn: 'Anand Karaj', titleMr: 'सकाळी आनंद कारज व गुरु का लंगर', titleEn: 'Anand Karaj Morning & Langar' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-out', lightCard: false, tagMr: 'भव्य रिसेप्शन', tagEn: 'Grand Reception', titleMr: 'स्नेहभोजन व स्वागत सोहळा', titleEn: 'Evening Gala & Family Welcome' }
    ]
  },

  // Category 3: 3D WEDDING INVITATION (CGI Walkthroughs)
  {
    slug: '3d-twilight-palace-fountain',
    category: '3d-walkthrough',
    code: '3D CGI #01',
    price: 1499,
    duration: '1:45',
    aspect: '9:16 3D CGI HD',
    posterImage: ART.courtyard3d,
    posterCoupleSub: ART.chandelier3d,
    nameMr: '३D राजवाडा कारंजे व झुंबर महाल वॉकथ्रू',
    nameEn: '3D Palace Courtyard Fountain & Chandelier CGI',
    badgeMr: '🎬 3D CGI लक्झरी',
    badgeEn: '🎬 3D Walkthrough',
    palette: { bg: '#0b1636', primary: '#fef3c7', accent: '#38bdf8', gold: '#f5b841' },
    revealStyle: '3d-courtyard',
    descMr: 'निळ्या संध्याकाळी सुवर्ण प्रकाशमान राजवाड्याचे कारंजे आणि क्रिस्टल झुंबर संगीत महालातून ३D कॅमेरा प्रवास.',
    descEn: 'Cinematic 3D camera fly-through from illuminated palace fountain courtyard into crystal chandelier halls.',
    scenes: [
      { image: ART.courtyard3d, motion: 'ken-zoom-in', lightCard: false, tagMr: '३D राजवाडा प्रवेश', tagEn: '3D Courtyard Fly-In', titleMr: 'रात्रीच्या प्रकाशात न्हालेला राजवाडा व कारंजे', titleEn: 'Twilight Palace Gardens & Fountain' },
      { image: ART.templeDoors, motion: 'ken-zoom-out', lightCard: false, tagMr: 'महाल द्वार उघडते', tagEn: 'Palace Doors Part', titleMr: 'गणेश पूजन व शुभ आगमन', titleEn: 'Golden Carved Entry Gates' },
      { image: ART.chandelier3d, motion: 'ken-pan-up', lightCard: false, tagMr: 'रॉयल इंडिगो संगीत महाल', tagEn: 'Indigo Sangeet Chamber', titleMr: 'शाही निळ्या झुंबराखाली संगीत रात्र', titleEn: 'Royal Indigo & Gold Chandelier Hall' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'मुख्य विवाह मंडप', tagEn: '3D Mandap Finale', titleMr: 'सुवर्ण स्तंभांखाली शुभमंगल सप्तपदी', titleEn: 'Grand Sunset Mandap • Ceremonies' }
    ]
  },
  {
    slug: '3d-purple-dusk-domes',
    category: '3d-walkthrough',
    code: '3D CGI #02',
    price: 1499,
    duration: '1:40',
    aspect: '9:16 3D CGI HD',
    posterImage: ART.chandelier3d,
    posterCoupleSub: ART.courtyard3d,
    nameMr: '३D रॉयल क्रिस्टल हॉल व पॅलेस सोहळा',
    nameEn: '3D Crystal Ballroom & Illuminated Palace CGI',
    badgeMr: '🏰 3D पॅलेस',
    badgeEn: '🏰 3D Royal Villa',
    palette: { bg: '#2e1065', primary: '#fef9c3', accent: '#c084fc', gold: '#fbbf24' },
    revealStyle: '3d-violet-palace',
    descMr: 'भव्य क्रिस्टल झुंबरांनी व कँडल कंदीलांनी उजळलेल्या शाही महालातील ३D कॅमेरा वॉकथ्रू आमंत्रण.',
    descEn: 'Majestic candle-lit crystal chandelier ballroom transitioning across twilight domed palace courtyards.',
    scenes: [
      { image: ART.chandelier3d, motion: 'ken-zoom-in', lightCard: false, tagMr: 'क्रिस्टल झुंबर हॉल', tagEn: 'Chandelier Ballroom', titleMr: 'दिव्यांनी उजळलेल्या महालाचे भव्य दृश्य', titleEn: 'Illuminated Chandeliers & Gold Arches' },
      { image: ART.courtyard3d, motion: 'ken-pan-up', lightCard: false, tagMr: 'सपरिवार हार्दिक निमंत्रण', tagEn: 'Cordial Invitation', titleMr: 'दोन्ही घराण्यांतर्फे सस्नेह आमंत्रण', titleEn: 'Twilight Courtyard & Reflection Pool' },
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'शाही वर व वधू', tagEn: 'Royal Celebrations', titleMr: 'तीन दिवसांचा राजेशाही विवाह महोत्सव', titleEn: 'Couple Portrait & Royal Celebration' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-out', lightCard: false, tagMr: 'शुभमुहूर्त व स्वागत', tagEn: 'Muhurat & Mandap', titleMr: 'भव्य पॅलेस कोर्टयार्डमध्ये शुभविवाह', titleEn: 'Sunset Wedding Mandap & Reception' }
    ]
  },

  // Category 4: AI CARTOON & DOOR REVEALS
  {
    slug: 'ai-cartoon-ganesh-lace-p1',
    category: 'ai-cartoon',
    code: 'AI Reel #01',
    price: 999,
    duration: '0:59',
    aspect: '9:16 3D AI Reel',
    posterImage: ART.caricatureCouple,
    posterCoupleSub: ART.ganeshArch,
    nameMr: '३D AI कार्टून बाळगणेश व कॅरिकेचर रील #०१',
    nameEn: '3D AI Cartoon Bal-Ganesh & Couple Reel #01',
    badgeMr: '✨ AI 3D कार्टून',
    badgeEn: '✨ 3D AI Cartoon',
    palette: { bg: '#f0fdf4', primary: '#7f1d1d', accent: '#14b8a6', gold: '#f5b841' },
    revealStyle: 'floral-arch',
    descMr: 'कमळाच्या फुलावर विराजमान गोड ३D बाळगणेश आणि Pixar शैलीतील ३D वर-वधू कार्टून व्हिडिओ रील.',
    descEn: '3D AI-cartoon Ganesha seated on lotus unveiling Pixar-grade 3D wedding couple & ceremonies.',
    scenes: [
      { image: ART.ganeshArch, motion: 'ken-zoom-in', lightCard: true, tagMr: '३D AI बाळगणेश दर्शन', tagEn: 'AI Cartoon Ganesh', titleMr: '|| श्री गणेशाय नमः || मंगलमूर्ती मोरया', titleEn: 'Cute 3D AI Ganesha Blessing Slide' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: '३D कार्टून वर-वधू जोडी', tagEn: '3D Cartoon Couple', titleMr: 'नटखट आणि गोंडस कार्टून जोडीची गोष्ट', titleEn: 'Pixar-Style 3D Bride & Groom Reveal' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'मेहंदी व हळद कमान', tagEn: 'Mehendi & Haldi', titleMr: 'मेहंदीचे रंग व हळदीची उधळण', titleEn: 'Marigold Mandap Rituals Timeline' },
      { image: ART.southTemple, motion: 'ken-zoom-out', lightCard: false, tagMr: 'लग्नतिथी व स्थळ', tagEn: 'Wedding Invitation', titleMr: '५९ सेकंदांचे वेगवान WhatsApp रील आमंत्रण', titleEn: 'Crisp 1-Minute WhatsApp Save the Date' }
    ]
  },
  {
    slug: 'ai-lace-curtain-petals-p2',
    category: 'ai-cartoon',
    code: 'AI Reel #02',
    price: 999,
    duration: '1:05',
    aspect: '9:16 Animated Reel',
    posterImage: ART.caricatureCouple,
    posterCoupleSub: ART.ganeshArch,
    nameMr: 'गुलाब पाकळ्या व ३D कार्टून जोडी रील #०२',
    nameEn: 'Rose Petals & 3D Couple Cartoon Reel #02',
    badgeMr: '🌹 रोझ रिव्हील',
    badgeEn: '🌹 Blossom Reveal',
    palette: { bg: '#fdf6ee', primary: '#881337', accent: '#e11d48', gold: '#f5b841' },
    revealStyle: 'curtain-petals',
    descMr: 'मऊ गुलाबाच्या पाकळ्यांच्या वर्षावात बाळगणेश दर्शन व गोंडस ३D कार्टून वर-वधूची रील पत्रिका.',
    descEn: 'Soft rose petal shower unveiling Bal-Ganesh marble arch and joyful 3D bride & groom cartoon.',
    scenes: [
      { image: ART.caricatureCouple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'गोंडस ३D जोडी', tagEn: '3D Couple Entry', titleMr: 'शुभम व अनन्या — प्रेमाची मधुर कथा', titleEn: 'Fairytale Floral Arch Couple Intro' },
      { image: ART.ganeshArch, motion: 'ken-zoom-out', lightCard: true, tagMr: 'मंगल निमंत्रण व वंदना', tagEn: 'Sacred Blessings', titleMr: '|| श्री गणेशाय नमः || सस्नेह निमंत्रण', titleEn: 'Lotus Ganesha & Jasmine Garlands' },
      { image: ART.chandelier3d, motion: 'ken-pan-up', lightCard: false, tagMr: 'विधी व संगीत रात्र', tagEn: 'Ceremony Highlights', titleMr: 'हळद, संगीत आणि शुभविवाह सोहळा', titleEn: 'Haldi, Sangeet & Wedding Ceremony' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'प्रेमाने या!', tagEn: 'Warm Welcome', titleMr: 'स्नेहभोजन आणि आपली मंगल उपस्थिती', titleEn: 'Awaiting Your Blessings & Presence' }
    ]
  },
  {
    slug: 'ai-wooden-studded-gate-p4',
    category: 'ai-cartoon',
    code: 'AI Reel #04',
    price: 1099,
    duration: '1:10',
    aspect: '9:16 3D Reveal',
    posterImage: ART.templeDoors,
    posterCoupleSub: ART.mandapMarigold,
    nameMr: 'सूर्य-नक्षीदार किल्लेवजा लाकडी द्वार #०४',
    nameEn: 'Brass-Studded Sun Temple Doors #04',
    badgeMr: '🚪 शाही द्वार',
    badgeEn: '🚪 Fortress Doors',
    palette: { bg: '#3b1e0e', primary: '#fef3c7', accent: '#f59e0b', gold: '#eab308' },
    revealStyle: 'wooden-doors',
    descMr: 'सूर्यमंडल व पितळी खीळ असलेले भव्य किल्ल्याचे लाकडी दरवाजे सुवर्ण प्रकाशात उघडणारे ३D अ‍ॅनिमेशन.',
    descEn: 'Regal brass-studded teakwood fortress doors parting with volumetric sunbeams & rose petals.',
    scenes: [
      { image: ART.templeDoors, motion: 'ken-zoom-in', lightCard: false, tagMr: 'महाद्वार उघडते', tagEn: 'Temple Gates Part', titleMr: 'सूर्यमंडल नक्षीदार महाद्वार प्रवेश', titleEn: 'Carved Sun-Medallion Temple Gates' },
      { image: ART.shivArch, motion: 'ken-zoom-out', lightCard: true, tagMr: 'श्री कुलस्वामिनी व कलश', tagEn: 'Divine Invocation', titleMr: 'आशीर्वाद व वडीलधाऱ्यांचे मान', titleEn: 'Sacred Filigree Arch & Diya Glow' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: '३D जोडी प्रवेश', tagEn: 'Regal Couple', titleMr: 'शाही पोशाखातील अ‍ॅनिमेटेड जोडी', titleEn: '3D Illustrated Wedding Couple' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'शुभमंगल मुहूर्त', tagEn: 'Grand Wedding', titleMr: 'लग्नाची तिथी, वेळ व स्थळ', titleEn: 'Date, Muhurat & Fortress Mandap' }
    ]
  },
  {
    slug: 'ai-shiv-kalash-arch',
    category: 'ai-cartoon',
    code: 'AI Shiv Theme',
    price: 1099,
    duration: '1:05',
    aspect: '9:16 Devotional AI',
    posterImage: ART.shivArch,
    posterCoupleSub: ART.caricatureCouple,
    nameMr: 'हर हर महादेव — सुवर्ण कलश व कमान #शिव',
    nameEn: 'Sacred Shiv Kalash & Gold Arch #Shiv',
    badgeMr: '🔱 शिव-शक्ती थीम',
    badgeEn: '🔱 Shiv-Shakti',
    palette: { bg: '#fff5e9', primary: '#6b1228', accent: '#b45309', gold: '#d4af37' },
    revealStyle: 'bells-arch',
    descMr: 'सुवर्ण शिवलिंग-कलश व त्रिशूळ दिव्यांनी सजलेली नक्षीदार संगमरवरी सुवर्ण कमान व पुष्पवृष्टी व्हिडिओ.',
    descEn: 'Devotional golden Shiva kalash & filigree temple arch surrounded by brass diyas & floating petals.',
    scenes: [
      { image: ART.shivArch, motion: 'ken-zoom-in', lightCard: true, tagMr: '|| ॐ नमः शिवाय ||', tagEn: 'Sacred Shiv Opening', titleMr: 'सुवर्ण कलश व शिव-पार्वती आशीर्वाद', titleEn: 'Divine Shiv Kalash & Diya Glow' },
      { image: ART.templeDoors, motion: 'ken-zoom-out', lightCard: false, tagMr: 'सुवर्ण द्वार प्रवेश', tagEn: 'Golden Doors Open', titleMr: 'नवदाम्पत्याचा पवित्र स्नेहबंध', titleEn: 'Sunbeams Through Carved Doors' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'वर व वधू कॅरिकेचर', tagEn: 'Blessed Couple', titleMr: '३D कार्टून वर-वधू जोडी', titleEn: 'The Wedding Of Our Beloved Couple' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'स्नेह निमंत्रण', tagEn: 'With Family Blessings', titleMr: 'हळद, मेहंदी, मंडप व सप्तपदी', titleEn: 'Sacred Rituals & Celebration Times' }
    ]
  },
  {
    slug: 'ai-minimal-floral-reel-p3',
    category: 'ai-cartoon',
    code: 'AI Reel #03',
    price: 999,
    duration: '0:58',
    aspect: '9:16 Clean Reel',
    posterImage: ART.southTemple,
    posterCoupleSub: ART.ganeshArch,
    nameMr: 'मंदिर तलाव व पवित्र पुष्पवृष्टी रील #०३',
    nameEn: 'Sunlit Temple Lotus Pond Reel #03',
    badgeMr: '🪷 पवित्र मंदिर',
    badgeEn: '🪷 Temple Serene',
    palette: { bg: '#fbf8f3', primary: '#5c2434', accent: '#0284c7', gold: '#b48a3e' },
    revealStyle: 'temple-gopuram',
    descMr: 'कमळाच्या तलावाजवळ उगवत्या सूर्यकिरणांत भव्य मंदिर कमान व सुबक मराठी/English निमंत्रण रील.',
    descEn: 'Serene sunlit sandstone temple entrance above lotus waters with crisp bilingual wedding reveal.',
    scenes: [
      { image: ART.southTemple, motion: 'ken-zoom-in', lightCard: false, tagMr: 'सुंदर मंदिर प्रवेश', tagEn: 'Temple Sunrise', titleMr: '|| श्री गणेशाय नमः ||', titleEn: 'Morning Sunbeams & Lotus Pool' },
      { image: ART.ganeshArch, motion: 'ken-zoom-out', lightCard: true, tagMr: 'वर व वधू', tagEn: 'Divine Blessing', titleMr: 'सुबक आणि स्वच्छ टायपोग्राफी', titleEn: 'Elegant Ivory Floral Arch' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'तारीख व वेळ', tagEn: 'Date & Venue', titleMr: 'दिनांक, मुहूर्त व ठिकाण स्पष्ट दर्शन', titleEn: 'Illustrated Couple Showcase' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-in', lightCard: false, tagMr: 'WhatsApp वर शेअर', tagEn: 'Instant Share', titleMr: 'फक्त १ मिनिटात संपूर्ण निमंत्रण', titleEn: 'Compact 1-Min High Clarity Video' }
    ]
  },
  {
    slug: 'caricature-mughal-temple-pool-136',
    category: 'with-caricature',
    code: 'Design #136',
    price: 1199,
    duration: '1:30',
    aspect: '9:16 Full HD MP4',
    posterImage: ART.courtyard3d,
    posterCoupleSub: ART.mandapMarigold,
    nameMr: 'संध्याकाळचा राजवाडा व जलतलाव कॅरिकेचर #१३६',
    nameEn: 'Twilight Courtyard & Mandap Caricature #136',
    badgeMr: '🪔 दीप महाल',
    badgeEn: '🪔 Twilight Palace',
    palette: { bg: '#fff3e8', primary: '#7c1d2b', accent: '#ea580c', gold: '#f5b841' },
    revealStyle: '3d-courtyard',
    descMr: 'तळ्याकाठचा राजस्थानी महाल, प्रकाशमान कारंजे, शहनाई सूर व भव्य सप्तपदी मंडप दृश्य.',
    descEn: 'Twilight Rajasthani heritage courtyard fountain, festive shehnai & grand sunset wedding mandap.',
    scenes: [
      { image: ART.courtyard3d, motion: 'ken-zoom-in', lightCard: false, tagMr: 'महाल कारंजे दृश्य', tagEn: 'Twilight Courtyard', titleMr: 'प्रकाशात उजळलेला शाही महाल', titleEn: 'Glowing Palace Gardens & Fountain' },
      { image: ART.caricatureCouple, motion: 'ken-pan-up', lightCard: false, tagMr: 'वर-वधू शाही आगमन', tagEn: 'Royal Arrival', titleMr: 'राजस्थानी महालात शाही आगमन', titleEn: 'Caricature Couple Royal Entry' },
      { image: ART.chandelier3d, motion: 'ken-zoom-in', lightCard: false, tagMr: 'संगीतमय वरात', tagEn: 'Sangeet & Baraat', titleMr: 'शहनाई, ढोल व नृत्य महोत्सव', titleEn: 'Vibrant Baraat & Sangeet Night' },
      { image: ART.mandapMarigold, motion: 'ken-zoom-out', lightCard: false, tagMr: 'शुभविवाह व आशीर्वाद', tagEn: 'Wedding Blessings', titleMr: 'दोन्ही कुटुंबांतर्फे हार्दिक निमंत्रण', titleEn: 'Bless Us on Our Wedding Day' }
    ]
  }
];

export function getPremiumTemplateBySlug(slug) {
  return PREMIUM_VIDEO_TEMPLATES.find((t) => t.slug === slug) || PREMIUM_VIDEO_TEMPLATES[0];
}
