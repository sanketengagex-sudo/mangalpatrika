// Complete 124-Template Catalog: 12 Handcrafted Indian Originals + All 112 ChungDoi Templates
import { IMPORTED_TEMPLATE_SPECS } from './imported-templates.js';

export const COLLECTIONS = [
  { id: 'all', nameMr: 'सर्व टेम्पलेट्स', nameEn: 'All Templates' },
  { id: 'indian', nameMr: 'भारतीय व मराठी', nameEn: 'Indian & Marathi' },
  { id: 'minimalist', nameMr: 'मिनिमल', nameEn: 'Minimalist' },
  { id: 'floral', nameMr: 'फुलांची सजावट', nameEn: 'Floral' },
  { id: 'royal', nameMr: 'राजवाडा व युरोपियन शाही', nameEn: 'Royal & Baroque' },
  { id: 'garden', nameMr: 'बगीचा व निसर्ग', nameEn: 'Garden' },
  { id: 'traditional', nameMr: 'पारंपरिक', nameEn: 'Traditional' },
  { id: 'dragon-phoenix', nameMr: 'इम्पीरियल व ड्रॅगन', nameEn: 'Dragon Phoenix' },
  { id: 'arabic', nameMr: 'कसर व अरेबिक', nameEn: 'Arabic & Qasr' },
  { id: 'boho', nameMr: 'बोहो व वॉटरकलर', nameEn: 'Boho & Watercolor' },
  { id: 'red', nameMr: 'लाल व मरून', nameEn: 'Red' },
  { id: 'green', nameMr: 'हिरवा व पाचू', nameEn: 'Green' },
  { id: 'blue', nameMr: 'निळा व नेव्ही', nameEn: 'Blue' },
  { id: 'gold', nameMr: 'सोनेरी व पिवळा', nameEn: 'Gold & Yellow' }
];

const DEFAULT_GALLERY_LABELS = [
  { titleMr: 'साखरपुडा', titleEn: 'Engagement Ceremony', subMr: 'प्रेमाची पहिली मोहोर', subEn: 'Ring Exchange' },
  { titleMr: 'मेहंदी सोहळा', titleEn: 'Mehendi Afternoon', subMr: 'हातावर रंगले प्रेम', subEn: 'Henna & Folk Songs' },
  { titleMr: 'हळदी समारंभ', titleEn: 'Haldi Morning', subMr: 'पिवळ्या रंगाची उधळण', subEn: 'Turmeric Blessings' },
  { titleMr: 'संगीत संध्या', titleEn: 'Sangeet Night', subMr: 'नृत्य व आनंदाचा उत्सव', subEn: 'Music & Celebration' },
  { titleMr: 'शाही वरात', titleEn: 'Royal Baraat', subMr: 'वाजत गाजत आगमन', subEn: 'Grand Procession' },
  { titleMr: 'वरमाला सोहळा', titleEn: 'Varmala Moment', subMr: 'मंगळ पुष्पहार', subEn: 'Garland Exchange' },
  { titleMr: 'सप्तपदी', titleEn: 'Sacred Saptapadi', subMr: 'सात जन्मांची साथ', subEn: 'Seven Sacred Vows' },
  { titleMr: 'मंगलाष्टक', titleEn: 'Mangalashtak', subMr: 'शुभमंगल आशीर्वाद', subEn: 'Vedic Blessings' },
  { titleMr: 'स्नेहभोजन व स्वागत', titleEn: 'Grand Reception', subMr: 'शुभेच्छांचा वर्षाव', subEn: 'Evening Gala' }
];

const PALETTES_BY_COLOR = {
  DarkRed: {
    bg: '#faf4ea', outerBg: '#410c17', surface: '#fcf8f2', primary: '#511419', cardDark: '#511419',
    accent: '#c5922f', accentSoft: 'rgba(197,146,47,0.16)', ink: '#3a1418', border: 'rgba(197,146,47,0.45)',
    gateBg: 'radial-gradient(circle at 50% 35%, #5f151e 0%, #37080e 100%)', swatches: ['#511419', '#c5922f', '#f4e8d6']
  },
  Red: {
    bg: '#fff7f0', outerBg: '#620d0d', surface: '#fffdfa', primary: '#9b111e', cardDark: '#690913',
    accent: '#d4a02c', accentSoft: 'rgba(212,160,44,0.16)', ink: '#36070c', border: 'rgba(212,160,44,0.48)',
    gateBg: 'radial-gradient(circle at 50% 35%, #8f0f1b 0%, #45050b 100%)', swatches: ['#9b111e', '#d4a02c', '#fcebd5']
  },
  Green: {
    bg: '#f4fbf7', outerBg: '#0b382c', surface: '#ffffff', primary: '#185942', cardDark: '#124231',
    accent: '#b68a36', accentSoft: 'rgba(182,138,54,0.15)', ink: '#122b21', border: 'rgba(24,89,66,0.32)',
    gateBg: 'radial-gradient(circle at 50% 35%, #1c6249 0%, #09261c 100%)', swatches: ['#185942', '#b68a36', '#e6f3ec']
  },
  LightGreen: {
    bg: '#f5faf5', outerBg: '#d8e8da', surface: '#ffffff', primary: '#3d7458', cardDark: '#2c5540',
    accent: '#a9874e', accentSoft: 'rgba(169,135,78,0.15)', ink: '#1e3328', border: 'rgba(61,116,88,0.28)',
    gateBg: 'radial-gradient(circle at 50% 35%, #468062 0%, #244735 100%)', swatches: ['#3d7458', '#a9874e', '#e7f2e7']
  },
  Blue: {
    bg: '#f7f9fc', outerBg: '#1c324a', surface: '#ffffff', primary: '#2b5580', cardDark: '#1e3f61',
    accent: '#c29947', accentSoft: 'rgba(194,153,71,0.15)', ink: '#152536', border: 'rgba(43,85,128,0.3)',
    gateBg: 'radial-gradient(circle at 50% 35%, #2f5b87 0%, #142a40 100%)', swatches: ['#2b5580', '#c29947', '#e7eff8']
  },
  DarkBlue: {
    bg: '#f8f6f0', outerBg: '#142238', surface: '#ffffff', primary: '#1b3154', cardDark: '#152744',
    accent: '#c79f4b', accentSoft: 'rgba(199,159,75,0.16)', ink: '#132033', border: 'rgba(27,49,84,0.32)',
    gateBg: 'radial-gradient(circle at 50% 35%, #1e3861 0%, #0d1a2e 100%)', swatches: ['#1b3154', '#c79f4b', '#eaeef5']
  },
  Gold: {
    bg: '#fdfaf1', outerBg: '#5e4618', surface: '#ffffff', primary: '#9a6b16', cardDark: '#6b480c',
    accent: '#c9972c', accentSoft: 'rgba(201,151,44,0.18)', ink: '#332206', border: 'rgba(201,151,44,0.45)',
    gateBg: 'radial-gradient(circle at 50% 35%, #8f6214 0%, #4d3307 100%)', swatches: ['#9a6b16', '#d8b058', '#faf1dc']
  },
  Orange: {
    bg: '#fff7ee', outerBg: '#7a2f12', surface: '#ffffff', primary: '#c34924', cardDark: '#8e3214',
    accent: '#e08e26', accentSoft: 'rgba(224,142,38,0.16)', ink: '#3b1709', border: 'rgba(195,73,36,0.35)',
    gateBg: 'radial-gradient(circle at 50% 35%, #b8421d 0%, #6b220b 100%)', swatches: ['#c34924', '#e08e26', '#fde9d4']
  },
  Brown: {
    bg: '#f9f4eb', outerBg: '#4f3727', surface: '#ffffff', primary: '#6f4830', cardDark: '#523421',
    accent: '#b88b4a', accentSoft: 'rgba(184,139,74,0.16)', ink: '#2e1d12', border: 'rgba(111,72,48,0.3)',
    gateBg: 'radial-gradient(circle at 50% 35%, #6a442d 0%, #3a2315 100%)', swatches: ['#6f4830', '#b88b4a', '#efe5d6']
  },
  DarkBrown: {
    bg: '#f8f2e9', outerBg: '#332016', surface: '#ffffff', primary: '#4b2d1d', cardDark: '#3b2215',
    accent: '#bf934e', accentSoft: 'rgba(191,147,78,0.16)', ink: '#26150c', border: 'rgba(75,45,29,0.35)',
    gateBg: 'radial-gradient(circle at 50% 35%, #4f2f1e 0%, #26140b 100%)', swatches: ['#4b2d1d', '#bf934e', '#ede1d0']
  },
  Pink: {
    bg: '#fff5f7', outerBg: '#7a2540', surface: '#ffffff', primary: '#b5385e', cardDark: '#822240',
    accent: '#c49143', accentSoft: 'rgba(181,56,94,0.13)', ink: '#381320', border: 'rgba(181,56,94,0.3)',
    gateBg: 'radial-gradient(circle at 50% 35%, #a83256 0%, #631930 100%)', swatches: ['#b5385e', '#c49143', '#fce4ec']
  },
  Purple: {
    bg: '#f9f5fc', outerBg: '#3e2454', surface: '#ffffff', primary: '#5e397a', cardDark: '#45275c',
    accent: '#c2984e', accentSoft: 'rgba(94,57,122,0.14)', ink: '#271536', border: 'rgba(94,57,122,0.3)',
    gateBg: 'radial-gradient(circle at 50% 35%, #5c3678 0%, #311a42 100%)', swatches: ['#5e397a', '#c2984e', '#efe6f7']
  },
  White: {
    bg: '#fcfaf5', outerBg: '#4f463d', surface: '#ffffff', primary: '#634f3d', cardDark: '#4a3a2c',
    accent: '#b68f4a', accentSoft: 'rgba(182,143,74,0.14)', ink: '#2d231b', border: 'rgba(99,79,61,0.25)',
    gateBg: 'radial-gradient(circle at 50% 35%, #5e4b3a 0%, #36291e 100%)', swatches: ['#634f3d', '#b68f4a', '#f7f3eb']
  },
  Black: {
    bg: '#faf6ee', outerBg: '#121011', surface: '#ffffff', primary: '#211d1e', cardDark: '#1c1819',
    accent: '#d4ab4e', accentSoft: 'rgba(212,171,78,0.18)', ink: '#1a1617', border: 'rgba(212,171,78,0.45)',
    gateBg: 'radial-gradient(circle at 50% 35%, #292325 0%, #0d0b0c 100%)', swatches: ['#211d1e', '#d4ab4e', '#f4ead6']
  }
};

const CORE_INDIAN_TEMPLATES = [
  {
    slug: 'ganpati-mangalashtak',
    nameMr: 'श्री गणेश मंगलाष्टक',
    nameEn: 'Ganpati Mangalashtak',
    collection: 'indian',
    layoutMode: 'marathi-scroll',
    archetype: 'ganpati-scroll',
    tags: ['indian', 'traditional', 'red', 'floral'],
    badgeMr: 'मराठी विशेष',
    badgeEn: 'Marathi Special',
    badgeType: 'primary',
    colorTag: 'Maroon, Sky & Gold',
    motif: 'kalash',
    dressSwatches: ['#6e1f33', '#c8a04a', '#f4ecdd'],
    marathiTheme: {
      hero1: '#9fc3e0',
      hero2: '#f2d9b8',
      paper: '#f4ecdd',
      deity2Variant: 'shiva',
      deity2Mr: '॥ ॐ नमः शिवाय ॥',
      deity2En: '|| Om Namah Shivaya ||',
      kavitaMr: 'आकाशाला शोभा चांदण्यांची,<br>बागेला शोभा फुलांची,<br>मंडपाला शोभा पाहुण्यांची,<br>कृपा करावी लग्नाला येऊन<br>वधू-वरांना शुभाशीर्वाद देण्याची.'
    },
    palette: {
      bg: '#f4ecdd', outerBg: '#6e1f33', surface: '#fbf6ea', primary: '#6e1f33', cardDark: '#6e1f33',
      accent: '#c8a04a', accentSoft: 'rgba(200,160,74,0.18)', ink: '#3a1a22', border: 'rgba(200,160,74,0.55)',
      gateBg: 'linear-gradient(180deg, #9fc3e0, #f2d9b8 62%, #f4ecdd)'
    },
    sample: {
      groomMr: 'निखिल ज्ञानदेव गायकवाड', groomEn: 'Nikhil Dnyandev Gaikwad',
      brideMr: 'कावेरी उद्धव गांजुरे', brideEn: 'Kaveri Uddhav Ganjure',
      groomParentsMr: 'सौ. अलका व श्री. ज्ञानदेव गायकवाड (अहिल्यानगर)', groomParentsEn: 'Mrs. Alka & Mr. Dnyandev Gaikwad (Ahilyanagar)',
      brideParentsMr: 'सौ. सुनिता व श्री. उद्धव गांजुरे (बीड)', brideParentsEn: 'Mrs. Sunita & Mr. Uddhav Ganjure (Beed)',
      dateIso: '2027-02-14T14:10:00',
      dateDisplayMr: 'रविवार, १४ फेब्रुवारी २०२७ • दुपारी २:१० वा.', dateDisplayEn: 'February 14, 2027 • 2:10 PM',
      venueMr: 'अंबिका लॉन्स, अहिल्यानगर-जामखेड रोड', venueEn: 'Ambika Lawns, Ahilyanagar-Jamkhed Road',
      city: 'Ahilyanagar', upiId: 'nikhil.kaveri@okicici',
      dressCodeMr: 'पारंपरिक पैठणी व शेरवानी / कुर्ता', dressCodeEn: 'Traditional Paithani & Ethnic Wear',
      storyMr: 'आमच्या घरच्या या मंगल कार्यास आपण सहकुटुंब सहपरिवार उपस्थित राहून नवदाम्पत्यास शुभाशीर्वाद द्यावेत.',
      storyEn: 'With the blessings of Shree Ganesha & Lord Shiva, our families joyfully invite you to celebrate this sacred union.'
    }
  },
  {
    slug: 'ashtavinayak-saffron',
    nameMr: 'अष्टविनायक भगवा',
    nameEn: 'Ashtavinayak Saffron',
    collection: 'indian',
    layoutMode: 'marathi-scroll',
    archetype: 'ganpati-scroll',
    tags: ['indian', 'traditional', 'gold'],
    badgeMr: 'नवीन मराठी',
    badgeEn: 'New Marathi',
    badgeType: 'gold',
    colorTag: 'Saffron & Gold',
    motif: 'kalash',
    dressSwatches: ['#9a3412', '#d97706', '#fef3c7'],
    marathiTheme: {
      hero1: '#fde68a',
      hero2: '#fed7aa',
      paper: '#fffbeb',
      deity2Variant: 'kalash',
      deity2Mr: '॥ श्री कुलदैवत प्रसन्न ॥',
      deity2En: '|| Shree Kuldaivat Prasanna ||',
      kavitaMr: 'वक्रतुंड महाकाय सूर्यकोटि समप्रभ।<br>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥'
    },
    palette: {
      bg: '#fffbeb', outerBg: '#7c2d12', surface: '#fffdf4', primary: '#9a3412', cardDark: '#7c2d12',
      accent: '#d97706', accentSoft: 'rgba(217,119,6,0.16)', ink: '#431407', border: 'rgba(217,119,6,0.48)',
      gateBg: 'linear-gradient(180deg, #fde68a, #fed7aa 60%, #fffbeb)'
    },
    sample: {
      groomMr: 'ओमकार सुरेश कुलकर्णी', groomEn: 'Omkar Suresh Kulkarni',
      brideMr: 'साक्षी मिलिंद जोशी', brideEn: 'Sakshi Milind Joshi',
      groomParentsMr: 'सौ. शुभांगी व श्री. सुरेश कुलकर्णी (मोरगाव, पुणे)', groomParentsEn: 'Mrs. Shubhangi & Mr. Suresh Kulkarni (Pune)',
      brideParentsMr: 'सौ. प्राजक्ता व श्री. मिलिंद जोशी (सातारा)', brideParentsEn: 'Mrs. Prajakta & Mr. Milind Joshi (Satara)',
      dateIso: '2027-01-28T11:45:00',
      dateDisplayMr: 'गुरुवार, २८ जानेवारी २०२७ • सकाळी ११:४५ वा.', dateDisplayEn: 'January 28, 2027 • 11:45 AM',
      venueMr: 'विनायक मंगल कार्यालय, सातारा रोड, पुणे', venueEn: 'Vinayak Heritage Hall, Satara Road, Pune',
      city: 'Pune', upiId: 'omkar.sakshi@upi',
      dressCodeMr: 'भगवा, पिवळा आणि सुवर्ण काठ', dressCodeEn: 'Saffron, Turmeric Gold & Traditional Silk',
      storyMr: 'अष्टविनायकाच्या आशीर्वादाने शुभमंगल सोहळ्याची पवित्र सुरुवात!',
      storyEn: 'Blessed by Ashtavinayak Ganpati, beginning a lifetime of harmony and devotion.'
    }
  },
  {
    slug: 'pune-peshwai-darbar',
    nameMr: 'पुणेरी पेशवाई दरबार',
    nameEn: 'Puneri Peshwai Darbar',
    collection: 'indian',
    layoutMode: 'marathi-scroll',
    archetype: 'ganpati-scroll',
    tags: ['indian', 'royal', 'traditional', 'red'],
    badgeMr: 'शाही मराठी',
    badgeEn: 'Royal Marathi',
    badgeType: 'primary',
    colorTag: 'Paithani Magenta & Gold',
    motif: 'paithani',
    dressSwatches: ['#6b0f3f', '#c9972c', '#f7e6f0'],
    marathiTheme: {
      hero1: '#e9c8df',
      hero2: '#f6dec8',
      paper: '#fdf6ee',
      deity2Variant: 'kalash',
      deity2Mr: '॥ श्री दगडूशेठ प्रसन्न ॥',
      deity2En: '|| Shree Dagadusheth Prasanna ||',
      kavitaMr: 'सप्तपदीच्या सात पावलांनी बंध जुळले जन्माचे,<br>पैठणीच्या जरतारी काठांवर रंग चढले प्रेमाचे!'
    },
    palette: {
      bg: '#fdf6ee', outerBg: '#570a32', surface: '#fffaf4', primary: '#6b0f3f', cardDark: '#570a32',
      accent: '#c9972c', accentSoft: 'rgba(201,151,44,0.16)', ink: '#2e081c', border: 'rgba(201,151,44,0.5)',
      gateBg: 'linear-gradient(180deg, #e9c8df, #f6dec8 60%, #fdf6ee)'
    },
    sample: {
      groomMr: 'अथर्व संजय चितळे', groomEn: 'Atharva Sanjay Chitale',
      brideMr: 'मैथिली प्रशांत गोखले', brideEn: 'Maithili Prashant Gokhale',
      groomParentsMr: 'सौ. मेघा व श्री. संजय चितळे (शनिवारवाडा, पुणे)', groomParentsEn: 'Mrs. Megha & Mr. Sanjay Chitale (Pune)',
      brideParentsMr: 'सौ. अंजली व श्री. प्रशांत गोखले (कोथरूड, पुणे)', brideParentsEn: 'Mrs. Anjali & Mr. Prashant Gokhale (Pune)',
      dateIso: '2027-02-18T12:15:00',
      dateDisplayMr: 'गुरुवार, १८ फेब्रुवारी २०२७ • दुपारी १२:१५ वा.', dateDisplayEn: 'February 18, 2027 • 12:15 PM',
      venueMr: 'पेशवाई हेरिटेज वाडा, पुणे', venueEn: 'Peshwai Heritage Wada, Pune',
      city: 'Pune', upiId: 'atharva.maithili@upi',
      dressCodeMr: 'नऊवारी पैठणी व पेशवाई पगडी', dressCodeEn: 'Nauvari Paithani & Peshwai Pagdi',
      storyMr: 'पुणेरी संस्कृतीचा साज आणि मंगलमय सप्तपदी सोहळा!',
      storyEn: 'Traditional Puneri grandeur with Ganpati blessings and classical shehnai.'
    }
  },
  {
    slug: 'tulsi-vrindavan-green',
    nameMr: 'तुळशी वृंदावन हिरवा',
    nameEn: 'Tulsi Vrindavan Green',
    collection: 'indian',
    layoutMode: 'marathi-scroll',
    archetype: 'ganpati-scroll',
    tags: ['indian', 'garden', 'green', 'traditional'],
    badgeMr: 'नवीन',
    badgeEn: 'New',
    badgeType: 'primary',
    colorTag: 'Emerald & Cream',
    motif: 'lotus',
    dressSwatches: ['#14533c', '#c8a04a', '#e9f5ee'],
    marathiTheme: {
      hero1: '#b7dfc8',
      hero2: '#f3e7c9',
      paper: '#f4faf5',
      deity2Variant: 'shiva',
      deity2Mr: '॥ श्री महालक्ष्मी प्रसन्न ॥',
      deity2En: '|| Shree Mahalaxmi Prasanna ||',
      kavitaMr: 'तुळशी वृंदावनी दिवा उजळला,<br>अंगणी आनंदाचा सोहळा सजला!'
    },
    palette: {
      bg: '#f4faf5', outerBg: '#0f3d2c', surface: '#ffffff', primary: '#14533c', cardDark: '#0f3d2c',
      accent: '#c8a04a', accentSoft: 'rgba(20,83,60,0.14)', ink: '#0e2c20', border: 'rgba(200,160,74,0.48)',
      gateBg: 'linear-gradient(180deg, #b7dfc8, #f3e7c9 60%, #f4faf5)'
    },
    sample: {
      groomMr: 'प्रणव दिलीप सावंत', groomEn: 'Pranav Dilip Sawant',
      brideMr: 'तेजस्वी सुहास देसाई', brideEn: 'Tejaswi Suhas Desai',
      groomParentsMr: 'सौ. सुवर्णा व श्री. दिलीप सावंत (कोल्हापूर)', groomParentsEn: 'Mrs. Suvarna & Mr. Dilip Sawant (Kolhapur)',
      brideParentsMr: 'सौ. स्नेहल व श्री. सुहास देसाई (सांगली)', brideParentsEn: 'Mrs. Snehal & Mr. Suhas Desai (Sangli)',
      dateIso: '2027-02-22T11:20:00',
      dateDisplayMr: 'सोमवार, २२ फेब्रुवारी २०२७ • सकाळी ११:२० वा.', dateDisplayEn: 'February 22, 2027 • 11:20 AM',
      venueMr: 'लक्ष्मी विलास गार्डन, कोल्हापूर', venueEn: 'Laxmi Vilas Heritage Garden, Kolhapur',
      city: 'Kolhapur', upiId: 'pranav.tejaswi@upi',
      dressCodeMr: 'हिरवा काठ व मोती आभूषणे', dressCodeEn: 'Emerald Silk & Pearl Accents',
      storyMr: 'हिरव्यागार निसर्गाच्या सानिध्यात आणि तुळशी वृंदावनाच्या साक्षीने रंगणारा विवाह सोहळा.',
      storyEn: 'Serene emerald nature blessed by Shree Ganesha & Goddess Mahalaxmi.'
    }
  },
  {
    slug: 'pandharpur-bhakti-ivory',
    nameMr: 'विठ्ठल-रखुमाई चंदन',
    nameEn: 'Pandharpur Sandalwood',
    collection: 'indian',
    layoutMode: 'marathi-scroll',
    archetype: 'ganpati-scroll',
    tags: ['indian', 'minimalist', 'traditional', 'gold'],
    badgeMr: 'मराठी विशेष',
    badgeEn: 'Marathi Classic',
    badgeType: 'gold',
    colorTag: 'Sandalwood & Gold',
    motif: 'kalash',
    dressSwatches: ['#7c3610', '#c8a04a', '#fdf8ef'],
    marathiTheme: {
      hero1: '#e6d3b3',
      hero2: '#f7ebd5',
      paper: '#fdf8ef',
      deity2Variant: 'kalash',
      deity2Mr: '॥ राम कृष्ण हरी ॥',
      deity2En: '|| Ram Krishna Hari ||',
      kavitaMr: 'मंगळ कार्याची गोड ही पर्वणी,<br>विठुरायाची कृपा सदैव राहो सदनी!'
    },
    palette: {
      bg: '#fdf8ef', outerBg: '#5e280a', surface: '#ffffff', primary: '#7c3610', cardDark: '#5e280a',
      accent: '#c8a04a', accentSoft: 'rgba(200,160,74,0.16)', ink: '#311708', border: 'rgba(124,54,16,0.3)',
      gateBg: 'linear-gradient(180deg, #e6d3b3, #f7ebd5 60%, #fdf8ef)'
    },
    sample: {
      groomMr: 'सौरभ अविनाश पवार', groomEn: 'Saurabh Avinash Pawar',
      brideMr: 'मृणाल संतोष भोसले', brideEn: 'Mrunal Santosh Bhosale',
      groomParentsMr: 'सौ. सुनिता व श्री. अविनाश पवार (सोलापूर)', groomParentsEn: 'Mrs. Sunita & Mr. Avinash Pawar (Solapur)',
      brideParentsMr: 'सौ. वंदना व श्री. संतोष भोसले (पंढरपूर)', brideParentsEn: 'Mrs. Vandana & Mr. Santosh Bhosale (Pandharpur)',
      dateIso: '2027-03-01T12:05:00',
      dateDisplayMr: 'सोमवार, १ मार्च २०२७ • दुपारी १२:०५ वा.', dateDisplayEn: 'March 1, 2027 • 12:05 PM',
      venueMr: 'चंद्रभागा हेरिटेज लॉन्स, पंढरपूर', venueEn: 'Chandrabhaga Heritage Lawns, Pandharpur',
      city: 'Solapur', upiId: 'saurabh.mrunal@upi',
      dressCodeMr: 'चंदन, ऑफ-व्हाईट व सोनेरी काठ', dressCodeEn: 'Sandalwood Cream & Gold',
      storyMr: 'भक्ती, संस्कार आणि मंगल स्वरांत संपन्न होणारा शुभविवाह सोहळा.',
      storyEn: 'Pure sandalwood simplicity infused with Marathi spiritual warmth.'
    }
  },
  {
    slug: 'shivneri-maratha-royal',
    nameMr: 'शिवनेरी शाही भगवा',
    nameEn: 'Shivneri Royal Maratha',
    collection: 'indian',
    layoutMode: 'marathi-scroll',
    archetype: 'ganpati-scroll',
    tags: ['indian', 'royal', 'red', 'traditional'],
    badgeMr: 'शाही विशेष',
    badgeEn: 'Royal Edit',
    badgeType: 'hot',
    colorTag: 'Crimson Saffron & Gold',
    motif: 'temple',
    dressSwatches: ['#8a1c14', '#d4a02c', '#fbead2'],
    marathiTheme: {
      hero1: '#f0b892',
      hero2: '#f9dfc2',
      paper: '#fbf3e8',
      deity2Variant: 'shiva',
      deity2Mr: '॥ जय भवानी जय शिवराय ॥',
      deity2En: '|| Shree Bhavani Prasanna ||',
      kavitaMr: 'सह्याद्रीच्या साक्षीने, तुतारीच्या नादात,<br>बांधली गाठ रेशमी दोघांच्या आयुष्यात!'
    },
    palette: {
      bg: '#fbf3e8', outerBg: '#63120c', surface: '#fffaf3', primary: '#8a1c14', cardDark: '#63120c',
      accent: '#d4a02c', accentSoft: 'rgba(212,160,44,0.18)', ink: '#360c08', border: 'rgba(212,160,44,0.52)',
      gateBg: 'linear-gradient(180deg, #f0b892, #f9dfc2 60%, #fbf3e8)'
    },
    sample: {
      groomMr: 'तेजस राजेंद्र मोहिते', groomEn: 'Tejas Rajendra Mohite',
      brideMr: 'ऐश्वर्या प्रकाश निंबाळकर', brideEn: 'Aishwarya Prakash Nimbalkar',
      groomParentsMr: 'सौ. कल्पना व श्री. राजेंद्र मोहिते (जुन्नर, पुणे)', groomParentsEn: 'Mrs. Kalpana & Mr. Rajendra Mohite (Pune)',
      brideParentsMr: 'सौ. संगीता व श्री. प्रकाश निंबाळकर (फलटण)', brideParentsEn: 'Mrs. Sangeeta & Mr. Prakash Nimbalkar (Phaltan)',
      dateIso: '2027-02-19T12:35:00',
      dateDisplayMr: 'शुक्रवार, १९ फेब्रुवारी २०२७ • दुपारी १२:३५ वा.', dateDisplayEn: 'February 19, 2027 • 12:35 PM',
      venueMr: 'शिवनेरी राजवाडा दरबार लॉन्स, पुणे', venueEn: 'Shivneri Royal Courtyard Lawns, Pune',
      city: 'Pune', upiId: 'tejas.aishwarya@upi',
      dressCodeMr: 'भगवा फेटा व शाही मस्तानी साडी', dressCodeEn: 'Royal Saffron Pheta & Heritage Silk',
      storyMr: 'तुतारी-चौघड्यांच्या मंगल स्वरांत सजलेला मराठमोळा शाही विवाह सोहळा!',
      storyEn: 'Regal Maratha heritage celebration with tutari fanfare and sacred blessings.'
    }
  },
  {
    slug: 'peshwai-paithani',
    nameMr: 'पेशवाई पैठणी',
    nameEn: 'Peshwai Paithani',
    collection: 'indian',
    archetype: 'paithani-arch',
    tags: ['indian', 'traditional', 'royal', 'red', 'floral'],
    badgeMr: 'मराठी विशेष',
    badgeEn: 'Marathi Special',
    badgeType: 'primary',
    colorTag: 'Magenta & Gold',
    motif: 'paithani',
    dressSwatches: ['#7c1248', '#c9972c', '#f5e6cc'],
    palette: {
      bg: '#fff8ef', outerBg: '#f3e7d8', surface: '#fffdf9', primary: '#7c1248', cardDark: '#5b0b34',
      accent: '#c9972c', accentSoft: 'rgba(201,151,44,0.16)', ink: '#310d20', border: 'rgba(201,151,44,0.45)',
      gateBg: 'radial-gradient(circle at 50% 35%, #6e1040 0%, #3d0622 100%)'
    },
    sample: {
      groomMr: 'आदित्य राजेश देशमुख', groomEn: 'Aditya Rajesh Deshmukh',
      brideMr: 'प्रिया विवेक कुलकर्णी', brideEn: 'Priya Vivek Kulkarni',
      groomParentsMr: 'सौ. सुनिता व श्री. राजेश देशमुख (पुणे)', groomParentsEn: 'Mrs. Sunita & Mr. Rajesh Deshmukh (Pune)',
      brideParentsMr: 'सौ. वंदना व श्री. विवेक कुलकर्णी (नाशिक)', brideParentsEn: 'Mrs. Vandana & Mr. Vivek Kulkarni (Nashik)',
      dateIso: '2027-01-24T12:25:00',
      dateDisplayMr: 'रविवार, २४ जानेवारी २०२७ • दुपारी १२:२५ वा.', dateDisplayEn: 'January 24, 2027 • 12:25 PM',
      venueMr: 'ढोले पाटील हेरिटेज लॉन्स, कोरेगाव पार्क, पुणे', venueEn: 'Dhole Patil Heritage Lawns, Koregaon Park, Pune',
      city: 'Pune', upiId: 'aditya.priya@okicici',
      dressCodeMr: 'पारंपरिक पैठणी व नऊवारी साडी / धोतर-कुर्ता', dressCodeEn: 'Traditional Paithani Saree & Kurta-Dhoti',
      storyMr: 'पुण्याच्या संस्कृतीतून आणि नाशिकच्या गोडव्यातून फुललेले आमचे नाते आता सप्तपदीच्या पवित्र बंधनात बांधले जात आहे.',
      storyEn: 'Rooted in Pune’s heritage and Nashik’s warmth, our two families unite to celebrate a timeless Maharashtrian wedding.'
    }
  },
  {
    slug: 'rajwada-maroon',
    nameMr: 'राजवाडा शाही',
    nameEn: 'Rajwada Maroon',
    collection: 'indian',
    archetype: 'envelope-polaroid',
    tags: ['indian', 'royal', 'minimalist', 'red'],
    badgeMr: 'लोकप्रिय',
    badgeEn: 'Trending',
    badgeType: 'gold',
    colorTag: 'Burgundy & Ivory',
    motif: 'kalash',
    dressSwatches: ['#4a2e20', '#7c5d49', '#e6d3be'],
    palette: PALETTES_BY_COLOR.DarkRed,
    sample: {
      groomMr: 'रणवीर प्रतापसिंह राठोड', groomEn: 'Ranveer Pratapsingh Rathore',
      brideMr: 'अनन्या संजय भोसले', brideEn: 'Ananya Sanjay Bhosale',
      groomParentsMr: 'श्रीमती मीरा व श्री. प्रतापसिंह राठोड (उदयपूर)', groomParentsEn: 'Mrs. Meera & Mr. Pratapsingh Rathore (Udaipur)',
      brideParentsMr: 'सौ. कांचन व श्री. संजय भोसले (कोल्हापूर)', brideParentsEn: 'Mrs. Kanchan & Mr. Sanjay Bhosale (Kolhapur)',
      dateIso: '2027-02-01T10:00:00',
      dateDisplayMr: 'सोमवार, १ फेब्रुवारी २०२७ • सकाळी १०:०० वा.', dateDisplayEn: 'February 1, 2027 • 10:00 AM',
      venueMr: 'सूर्यगढ पॅलेस कोर्टयार्ड, कोल्हापूर', venueEn: 'Suryagarh Palace Courtyard, Kolhapur',
      city: 'Kolhapur', upiId: 'ranveer.ananya@upi',
      dressCodeMr: 'शाही एथनिक आणि सुवर्ण जरी वेशभूषा', dressCodeEn: 'Royal Heritage Ethnic & Gold Accents',
      storyMr: 'राजवाड्याच्या झरोक्यातून सजलेला शाही सोहळा आणि दोन घराण्यांचा स्नेहमेळावा.',
      storyEn: 'Please join us as we celebrate the beginning of our life together under starlit palace arches.'
    }
  },
  {
    slug: 'udaipur-lotus',
    nameMr: 'उदयपूर कमल',
    nameEn: 'Udaipur Lotus',
    collection: 'indian',
    archetype: 'botanical-arch',
    tags: ['indian', 'floral', 'garden', 'green'],
    badgeMr: 'नवीन',
    badgeEn: 'New',
    badgeType: 'primary',
    colorTag: 'Ivory, Rose & Sage',
    motif: 'lotus',
    dressSwatches: ['#9e2a5b', '#4d7c66', '#f2dce5'],
    palette: {
      bg: '#fcfaf5', outerBg: '#e8eee8', surface: '#ffffff', primary: '#9e2a5b', cardDark: '#6b1c3d',
      accent: '#4d7c66', accentSoft: 'rgba(77,124,102,0.14)', ink: '#242b26', border: 'rgba(77,124,102,0.35)',
      gateBg: 'radial-gradient(circle at 50% 35%, #37614c 0%, #1c362a 100%)'
    },
    sample: {
      groomMr: 'अर्जुन आनंद सिंघानिया', groomEn: 'Arjun Anand Singhania',
      brideMr: 'मीरा रमेश पटवर्धन', brideEn: 'Meera Ramesh Patwardhan',
      groomParentsMr: 'सौ. नीलिमा व श्री. आनंद सिंघानिया (उदयपूर)', groomParentsEn: 'Mrs. Nilima & Mr. Anand Singhania (Udaipur)',
      brideParentsMr: 'सौ. शोभा व श्री. रमेश पटवर्धन (मुंबई)', brideParentsEn: 'Mrs. Shobha & Mr. Ramesh Patwardhan (Mumbai)',
      dateIso: '2027-01-30T11:10:00',
      dateDisplayMr: 'शनिवार, ३० जानेवारी २०२७ • सकाळी ११:१० वा.', dateDisplayEn: 'January 30, 2027 • 11:10 AM',
      venueMr: 'जगमंदिर लेकसाइड पॅव्हेलियन, उदयपूर', venueEn: 'Jagmandir Lakeside Pavilion, Udaipur',
      city: 'Udaipur', upiId: 'arjun.meera@okaxis',
      dressCodeMr: 'पेस्टल गुलाबी आणि हिरव्या छटा', dressCodeEn: 'Pastel Rose & Sage Botanicals',
      storyMr: 'पिचोला तलावाच्या काठावर कमळ फुलांच्या साक्षीने रंगणारा आमचा आनंदसोहळा.',
      storyEn: 'Inspired by Pichwai lotus art, celebrating serenity, poetry, and togetherness by the lake.'
    }
  },
  {
    slug: 'sahyadri-ivory',
    nameMr: 'सह्याद्री साधेपणा',
    nameEn: 'Sahyadri Ivory',
    collection: 'indian',
    archetype: 'silk-ribbon',
    tags: ['indian', 'minimalist', 'traditional', 'red'],
    badgeMr: 'लोकप्रिय',
    badgeEn: 'Popular',
    badgeType: 'hot',
    colorTag: 'Sandalwood & Maroon',
    motif: 'kalash',
    dressSwatches: ['#5d1421', '#a97c38', '#ede3d4'],
    palette: PALETTES_BY_COLOR.DarkRed,
    sample: {
      groomMr: 'ओमकार महेश जोशी', groomEn: 'Omkar Mahesh Joshi',
      brideMr: 'सई संदीप आपटे', brideEn: 'Sai Sandeep Apte',
      groomParentsMr: 'सौ. अश्विनी व श्री. महेश जोशी (सांगली)', groomParentsEn: 'Mrs. Ashwini & Mr. Mahesh Joshi (Sangli)',
      brideParentsMr: 'सौ. प्रगती व श्री. संदीप आपटे (पुणे)', brideParentsEn: 'Mrs. Pragati & Mr. Sandeep Apte (Pune)',
      dateIso: '2027-02-12T12:15:00',
      dateDisplayMr: 'शुक्रवार, १२ फेब्रुवारी २०२७ • दुपारी १२:१५ वा.', dateDisplayEn: 'February 12, 2027 • 12:15 PM',
      venueMr: 'सह्याद्री फार्महाऊस बगीचा, मुळशी, पुणे', venueEn: 'Sahyadri Heritage Estate, Mulshi, Pune',
      city: 'Pune', upiId: 'omkar.sai@ybl',
      dressCodeMr: 'चंदन, ऑफ-व्हाईट व मरून', dressCodeEn: 'Ivory, Sandalwood & Maroon Classics',
      storyMr: 'साधेपणा, आपुलकी आणि सह्याद्रीच्या कुशीत सजलेला मंगल सोहळा.',
      storyEn: 'Minimalist elegance blended with heartfelt Maharashtrian traditions.'
    }
  },
  {
    slug: 'haldi-marigold',
    nameMr: 'हळद झेंडू',
    nameEn: 'Haldi Marigold',
    collection: 'indian',
    archetype: 'fiesta-toran',
    tags: ['indian', 'floral', 'gold', 'traditional'],
    badgeMr: 'उत्सवी',
    badgeEn: 'Festive Hit',
    badgeType: 'gold',
    colorTag: 'Turmeric & Marigold',
    motif: 'marigold',
    dressSwatches: ['#f59e0b', '#ea580c', '#fef3c7'],
    palette: PALETTES_BY_COLOR.Orange,
    sample: {
      groomMr: 'रोहित प्रकाश शिंदे', groomEn: 'Rohit Prakash Shinde',
      brideMr: 'तन्वी किरण मोरे', brideEn: 'Tanvi Kiran More',
      groomParentsMr: 'सौ. संगीता व श्री. प्रकाश शिंदे (सातारा)', groomParentsEn: 'Mrs. Sangeeta & Mr. Prakash Shinde (Satara)',
      brideParentsMr: 'सौ. स्मिता व श्री. किरण मोरे (ठाणे)', brideParentsEn: 'Mrs. Smita & Mr. Kiran More (Thane)',
      dateIso: '2027-02-07T10:45:00',
      dateDisplayMr: 'रविवार, ७ फेब्रुवारी २०२७ • सकाळी १०:४५ वा.', dateDisplayEn: 'February 7, 2027 • 10:45 AM',
      venueMr: 'आमराई लॉन्स, येऊर हिल्स, ठाणे', venueEn: 'Aamrai Mango Orchard Lawns, Thane',
      city: 'Thane', upiId: 'rohit.tanvi@oksbi',
      dressCodeMr: 'पिवळा, केशरी आणि झेंडू थीम', dressCodeEn: 'Bright Yellow, Saffron & Floral Prints',
      storyMr: 'झेंडूच्या तोरणांनी आणि हळदीच्या पिवळ्या रंगाने न्हालेला आनंदाचा उत्सव!',
      storyEn: 'Sunlit morning rituals, marigold garlands, dholki beats, and joyous celebrations.'
    }
  },
  {
    slug: 'kanjeevaram-emerald',
    nameMr: 'कांजीवरम हिरवा',
    nameEn: 'Kanjeevaram Emerald',
    collection: 'indian',
    archetype: 'indian-mandap',
    tags: ['indian', 'traditional', 'green'],
    badgeMr: 'दक्षिण विशेष',
    badgeEn: 'South Heritage',
    badgeType: 'primary',
    colorTag: 'Emerald & Gold',
    motif: 'temple',
    dressSwatches: ['#0f513f', '#c7932e', '#f5ebd6'],
    palette: PALETTES_BY_COLOR.Green,
    sample: {
      groomMr: 'कार्तिक सुब्रमण्यम अय्यर', groomEn: 'Karthik Subramanian Iyer',
      brideMr: 'दिव्या रवींद्र कुलकर्णी', brideEn: 'Divya Ravindra Kulkarni',
      groomParentsMr: 'श्रीमती लक्ष्मी व श्री. सुब्रमण्यम अय्यर (चेन्नई)', groomParentsEn: 'Mrs. Lakshmi & Mr. Subramanian Iyer (Chennai)',
      brideParentsMr: 'श्रीमती विद्या व श्री. रवींद्र कुलकर्णी (बंगळूरू)', brideParentsEn: 'Mrs. Vidya & Mr. Ravindra Kulkarni (Bengaluru)',
      dateIso: '2027-03-05T09:30:00',
      dateDisplayMr: 'शुक्रवार, ५ मार्च २०२७ • सकाळी ९:३० वा.', dateDisplayEn: 'March 5, 2027 • 9:30 AM',
      venueMr: 'ताज कोनेमारा टेम्पल मंडपम, चेन्नई', venueEn: 'Temple Courtyard Mandapam, Chennai',
      city: 'Chennai', upiId: 'karthik.divya@okhdfc',
      dressCodeMr: 'कांजीवरम सिल्क व कसावू मुंडू', dressCodeEn: 'Kanjeevaram Silk & Kasavu Attire',
      storyMr: 'नादस्वरमच्या सुरांत आणि केळीच्या पानांच्या पंगतींसह पारंपरिक दक्षिण-महाराष्ट्र संयोग.',
      storyEn: 'Temple bells, jasmine garlands, and sacred Vedic chants uniting two vibrant cultures.'
    }
  },
  {
    slug: 'jaipur-pink',
    nameMr: 'जयपूर गुलाबी',
    nameEn: 'Jaipur Pink City',
    collection: 'indian',
    archetype: 'indian-mandap',
    tags: ['indian', 'royal', 'floral'],
    badgeMr: 'नवीन',
    badgeEn: 'New',
    badgeType: 'primary',
    colorTag: 'Rose & Gold',
    motif: 'kalash',
    dressSwatches: ['#be3455', '#c48f36', '#fce7eb'],
    palette: PALETTES_BY_COLOR.Pink,
    sample: {
      groomMr: 'यशवर्धन विक्रम गोयल', groomEn: 'Yashvardhan Vikram Goel',
      brideMr: 'मायरा नितीन शर्मा', brideEn: 'Myra Nitin Sharma',
      groomParentsMr: 'सौ. पद्मा व श्री. विक्रम गोयल (जयपूर)', groomParentsEn: 'Mrs. Padma & Mr. Vikram Goel (Jaipur)',
      brideParentsMr: 'सौ. अंजली व श्री. नितीन शर्मा (मुंबई)', brideParentsEn: 'Mrs. Anjali & Mr. Nitin Sharma (Mumbai)',
      dateIso: '2027-02-20T18:30:00',
      dateDisplayMr: 'शनिवार, २० फेब्रुवारी २०२७ • सायं. ६:३० वा.', dateDisplayEn: 'February 20, 2027 • 6:30 PM',
      venueMr: 'रामबाग हेरिटेज गार्डन्स, जयपूर', venueEn: 'Rambagh Heritage Gardens, Jaipur',
      city: 'Jaipur', upiId: 'yash.myra@upi',
      dressCodeMr: 'गुलाबी व जरी लेहेंगा / शेरवानी', dressCodeEn: 'Blush Rose & Sandstone Elegance',
      storyMr: 'गुलाबी नगरीच्या रंगांत सजलेला संगीत आणि शाही फेऱ्यांचा सोहळा.',
      storyEn: 'Hand-painted Hawa Mahal vibes, folk musicians, and warm hospitality.'
    }
  },
  {
    slug: 'banarasi-crimson',
    nameMr: 'बनारसी जरी',
    nameEn: 'Banarasi Crimson',
    collection: 'indian',
    archetype: 'eastern-imperial',
    tags: ['indian', 'traditional', 'red'],
    badgeMr: 'क्लासिक',
    badgeEn: 'Classic',
    badgeType: 'gold',
    colorTag: 'Crimson & Zari',
    motif: 'paithani',
    dressSwatches: ['#9b111e', '#d4a02c', '#fcebd5'],
    palette: PALETTES_BY_COLOR.Red,
    sample: {
      groomMr: 'सिद्धार्थ अशोक तिवारी', groomEn: 'Siddharth Ashok Tiwari',
      brideMr: 'वेदिका प्रफुल्ल देशपांडे', brideEn: 'Vedika Prafulla Deshpande',
      groomParentsMr: 'श्रीमती रेखा व श्री. अशोक तिवारी (नागपूर)', groomParentsEn: 'Mrs. Rekha & Mr. Ashok Tiwari (Nagpur)',
      brideParentsMr: 'सौ. माधुरी व श्री. प्रफुल्ल देशपांडे (छ. संभाजीनगर)', brideParentsEn: 'Mrs. Madhuri & Mr. Prafulla Deshpande (Chh. Sambhajinagar)',
      dateIso: '2027-01-18T19:45:00',
      dateDisplayMr: 'सोमवार, १८ जानेवारी २०२७ • सायं. ७:४५ वा.', dateDisplayEn: 'January 18, 2027 • 7:45 PM',
      venueMr: 'गंगा महल व्हिला, नागपूर', venueEn: 'Ganga Mahal Heritage Villa, Nagpur',
      city: 'Nagpur', upiId: 'siddharth.vedika@upi',
      dressCodeMr: 'लाल बनारसी सिल्क', dressCodeEn: 'Banarasi Crimson & Gold',
      storyMr: 'बनारसी कशिद्याच्या धाग्यांप्रमाणे घट्ट विणलेले आमचे स्नेहबंध.',
      storyEn: 'Woven in crimson silk and golden brocade threads of eternal companionship.'
    }
  },
  {
    slug: 'vedic-sandalwood',
    nameMr: 'वैदिक चंदन',
    nameEn: 'Vedic Sandalwood',
    collection: 'indian',
    archetype: 'envelope-polaroid',
    tags: ['indian', 'minimalist', 'gold'],
    badgeMr: 'स्वच्छ',
    badgeEn: 'Clean',
    badgeType: 'hot',
    colorTag: 'Cream & Saffron',
    motif: 'kalash',
    dressSwatches: ['#8c3b0c', '#c28828', '#f5e8cf'],
    palette: PALETTES_BY_COLOR.Brown,
    sample: {
      groomMr: 'प्रथमेश मिलिंद गोखले', groomEn: 'Prathamesh Milind Gokhale',
      brideMr: 'गौरी केदार परांजपे', brideEn: 'Gauri Kedar Paranjape',
      groomParentsMr: 'सौ. सुजाता व श्री. मिलिंद गोखले (पुणे)', groomParentsEn: 'Mrs. Sujata & Mr. Milind Gokhale (Pune)',
      brideParentsMr: 'सौ. अनघा व श्री. केदार परांजपे (डोंबिवली)', brideParentsEn: 'Mrs. Anagha & Mr. Kedar Paranjape (Dombivli)',
      dateIso: '2027-02-11T11:32:00',
      dateDisplayMr: 'गुरुवार, ११ फेब्रुवारी २०२७ • सकाळी ११:३२ वा.', dateDisplayEn: 'February 11, 2027 • 11:32 AM',
      venueMr: 'चंदन मंगल कार्यालय, कर्वेनगर, पुणे', venueEn: 'Chandan Heritage Hall, Pune',
      city: 'Pune', upiId: 'prathamesh.gauri@upi',
      dressCodeMr: 'शुभ्र पांढरा व केशरी पारंपरिक', dressCodeEn: 'Sandalwood Cream & Saffron',
      storyMr: 'वेदमंत्रांच्या पवित्र घोषात आणि कुटुंबीयांच्या आशीर्वादाने संपन्न होणारा संस्कार सोहळा.',
      storyEn: 'Serene Vedic chants, pure sandalwood warmth, and intimate family blessings.'
    }
  },
  {
    slug: 'qasr-ivory-gold',
    nameMr: 'कसर सुवर्ण',
    nameEn: 'Mughal Qasr Gold',
    collection: 'arabic',
    archetype: 'mughal-qasr',
    tags: ['arabic', 'royal', 'blue', 'gold'],
    badgeMr: 'शाही',
    badgeEn: 'Luxury',
    badgeType: 'gold',
    colorTag: 'Champagne & Navy',
    motif: 'temple',
    dressSwatches: ['#1f3a52', '#c49a3a', '#f2ebd9'],
    palette: PALETTES_BY_COLOR.DarkBlue,
    sample: {
      groomMr: 'झयान इम्रान खान', groomEn: 'Zayaan Imran Khan',
      brideMr: 'सारा तारिक शेख', brideEn: 'Sara Tariq Shaikh',
      groomParentsMr: 'श्रीमती नाझिया व श्री. इम्रान खान (हैदराबाद)', groomParentsEn: 'Mrs. Nazia & Mr. Imran Khan (Hyderabad)',
      brideParentsMr: 'श्रीमती फराह व श्री. तारिक शेख (मुंबई)', brideParentsEn: 'Mrs. Farah & Mr. Tariq Shaikh (Mumbai)',
      dateIso: '2027-03-12T20:00:00',
      dateDisplayMr: 'शुक्रवार, १२ मार्च २०२७ • रात्री ८:०० वा.', dateDisplayEn: 'March 12, 2027 • 8:00 PM',
      venueMr: 'फलकनुमा कोर्टयार्ड, हैदराबाद', venueEn: 'Falaknuma Heritage Courtyard, Hyderabad',
      city: 'Hyderabad', upiId: 'zayaan.sara@upi',
      dressCodeMr: 'आयव्हरी व सुवर्ण जरी', dressCodeEn: 'Champagne Gold & Royal Navy',
      storyMr: 'चांदण्या रात्री, अत्तराचा सुगंध आणि शाही निकाह व दावत-ए-वलीमा.',
      storyEn: 'Lantern-lit courtyards, delicate lattice arches, and an unforgettable evening celebration.'
    }
  },
  {
    slug: 'konkan-coastal',
    nameMr: 'कोकण निसर्ग',
    nameEn: 'Konkan Coastal',
    collection: 'garden',
    archetype: 'boho-wreath',
    tags: ['indian', 'garden', 'floral', 'green'],
    badgeMr: 'नवीन',
    badgeEn: 'New',
    badgeType: 'primary',
    colorTag: 'Palm Sage & Coral',
    motif: 'lotus',
    dressSwatches: ['#1f6349', '#d96b43', '#e6f4ec'],
    palette: PALETTES_BY_COLOR.Green,
    sample: {
      groomMr: 'निखिल उदय सामंत', groomEn: 'Nikhil Uday Samant',
      brideMr: 'ऐश्वर्या मंगेश राणे', brideEn: 'Aishwarya Mangesh Rane',
      groomParentsMr: 'सौ. शुभांगी व श्री. उदय सामंत (रत्नागिरी)', groomParentsEn: 'Mrs. Shubhangi & Mr. Uday Samant (Ratnagiri)',
      brideParentsMr: 'सौ. स्वाती व श्री. मंगेश राणे (गोवा)', brideParentsEn: 'Mrs. Swati & Mr. Mangesh Rane (Goa)',
      dateIso: '2027-01-10T11:45:00',
      dateDisplayMr: 'रविवार, १० जानेवारी २०२७ • सकाळी ११:४५ वा.', dateDisplayEn: 'January 10, 2027 • 11:45 AM',
      venueMr: 'नारळ-बाग बीच रिसॉर्ट, गणपतीपुळे', venueEn: 'Coastal Coconut Grove Resort, Ganpatipule',
      city: 'Ratnagiri', upiId: 'nikhil.aishwarya@upi',
      dressCodeMr: 'कोस्टल पेस्टल व मोगरा गजरा', dressCodeEn: 'Breezy Tropical & Fresh Mogra',
      storyMr: 'समुद्राची गाज आणि हिरव्यागार नारळी-पोफळीच्या बागेत रंगणारा लग्नसोहळा.',
      storyEn: 'Ocean breeze, coconut palms, and warm coastal hospitality.'
    }
  },
  {
    slug: 'midnight-sangeet',
    nameMr: 'संध्या संगीत',
    nameEn: 'Midnight Sangeet',
    collection: 'minimalist',
    archetype: 'midnight-artdeco',
    tags: ['indian', 'minimalist', 'royal', 'blue'],
    badgeMr: 'संगीत',
    badgeEn: 'Cocktail Edit',
    badgeType: 'hot',
    colorTag: 'Midnight Indigo & Gold',
    motif: 'kalash',
    dressSwatches: ['#1d2438', '#e5b85c', '#f472b6'],
    palette: PALETTES_BY_COLOR.DarkBlue,
    sample: {
      groomMr: 'कबीर देवेंद्र मल्होत्रा', groomEn: 'Kabir Devendra Malhotra',
      brideMr: 'रिया संजय कपूर', brideEn: 'Riya Sanjay Kapoor',
      groomParentsMr: 'सौ. रश्मी व श्री. देवेंद्र मल्होत्रा (मुंबई)', groomParentsEn: 'Mrs. Rashmi & Mr. Devendra Malhotra (Mumbai)',
      brideParentsMr: 'सौ. नेहा व श्री. संजय कपूर (पुणे)', brideParentsEn: 'Mrs. Neha & Mr. Sanjay Kapoor (Pune)',
      dateIso: '2027-02-27T20:15:00',
      dateDisplayMr: 'शनिवार, २७ फेब्रुवारी २०२७ • रात्री ८:१५ वा.', dateDisplayEn: 'February 27, 2027 • 8:15 PM',
      venueMr: 'स्कायडेक बॉलरूम, जुहू, मुंबई', venueEn: 'Skydeck Sea-View Ballroom, Juhu, Mumbai',
      city: 'Mumbai', upiId: 'kabir.riya@okicici',
      dressCodeMr: 'इंडो-वेस्टर्न ग्लॅमर आणि गोल्ड टच', dressCodeEn: 'Indo-Western Shimmer & Midnight Hues',
      storyMr: 'ताऱ्यांच्या प्रकाशात रंगलेली संगीत संध्या आणि स्नेहसंमेलन.',
      storyEn: 'Starlit skies, choreographed sangeet nights, and contemporary Indian luxury.'
    }
  }
];

function hydrateImportedTemplate(spec, idx) {
  const pal = PALETTES_BY_COLOR[spec.color] || PALETTES_BY_COLOR.Red;
  const isIndian = spec.tags.includes('indian');
  const couplePoolMr = [
    ['आदित्य राजेश देशमुख', 'प्रिया विवेक कुलकर्णी', 'सौ. सुनिता व श्री. राजेश देशमुख', 'सौ. वंदना व श्री. विवेक कुलकर्णी'],
    ['विराज संजय पाटील', 'सानिका प्रशांत मराठे', 'सौ. मेघा व श्री. संजय पाटील', 'सौ. सुप्रिया व श्री. प्रशांत मराठे'],
    ['अथर्व मिलिंद चव्हाण', 'तेजस्विनी सुहास गायकवाड', 'सौ. माधुरी व श्री. मिलिंद चव्हाण', 'सौ. रेखा व श्री. सुहास गायकवाड'],
    ['सार्थक अमोल कुलकर्णी', 'ईशा राजेंद्र आपटे', 'सौ. कल्पना व श्री. अमोल कुलकर्णी', 'सौ. अनुराधा व श्री. राजेंद्र आपटे']
  ];
  const couplePoolEn = [
    ['Cooper Callaghan', 'Harper Whitlock', 'Mrs. Clara & Mr. Arthur Callaghan', 'Mrs. Elena & Mr. Thomas Whitlock'],
    ['Aarav Rajesh Mehta', 'Ananya Vikram Joshi', 'Mrs. Sunita & Mr. Rajesh Mehta', 'Mrs. Vandana & Mr. Vikram Joshi'],
    ['Henry Alexander Bennett', 'Charlotte Grace Sterling', 'Mrs. Laura & Mr. Edward Bennett', 'Mrs. Sarah & Mr. Richard Sterling'],
    ['Kabir Pradeep Malhotra', 'Meera Sanjay Kapoor', 'Mrs. Rashmi & Mr. Pradeep Malhotra', 'Mrs. Neha & Mr. Sanjay Kapoor']
  ];

  const cMr = couplePoolMr[idx % couplePoolMr.length];
  const cEn = couplePoolEn[isIndian ? 1 : (idx % couplePoolEn.length)];

  return {
    slug: spec.slug,
    nameMr: spec.nameMr,
    nameEn: spec.nameEn,
    collection: spec.tags[0] || 'floral',
    archetype: spec.archetype,
    tags: spec.tags,
    badgeMr: spec.badge === 'New' ? 'नवीन' : spec.badge === 'Hot' ? 'लोकप्रिय' : '',
    badgeEn: spec.badge || '',
    badgeType: spec.badge === 'Hot' ? 'gold' : 'primary',
    colorTag: spec.color,
    motif: spec.archetype === 'indian-mandap' ? 'temple' : spec.archetype === 'botanical-arch' ? 'lotus' : 'kalash',
    dressSwatches: pal.swatches,
    palette: pal,
    sample: {
      groomMr: cMr[0],
      groomEn: cEn[0],
      brideMr: cMr[1],
      brideEn: cEn[1],
      groomParentsMr: cMr[2],
      groomParentsEn: cEn[2],
      brideParentsMr: cMr[3],
      brideParentsEn: cEn[3],
      dateIso: '2027-02-01T10:00:00',
      dateDisplayMr: 'सोमवार, १ फेब्रुवारी २०२७ • सकाळी १०:०० वा.',
      dateDisplayEn: 'February 1, 2027 • 10:00 AM',
      venueMr: 'सह्याद्री हेरिटेज पॅलेस लॉन्स, पुणे',
      venueEn: 'Heritage Valley Estate & Gardens',
      city: 'Pune',
      upiId: `${spec.slug.slice(0, 8)}@okicici`,
      dressCodeMr: 'पारंपरिक किंवा शाही वेशभूषा',
      dressCodeEn: 'Festive & Elegant Attire',
      storyMr: 'स्नेह, संस्कार आणि आनंदाच्या मंगल बंधनात एकत्र येणाऱ्या दोन परिवारांचा शुभविवाह सोहळा.',
      storyEn: spec.descEn || 'Please join us as we celebrate the beginning of our life together.'
    }
  };
}

export const TEMPLATES = [
  ...CORE_INDIAN_TEMPLATES,
  ...IMPORTED_TEMPLATE_SPECS.map(hydrateImportedTemplate)
];

export function getTemplateBySlug(slug) {
  return TEMPLATES.find((tpl) => tpl.slug === slug) || TEMPLATES[0];
}

export function buildDefaultCeremonies(sample) {
  return [
    {
      icon: '🌼',
      time: '10:30',
      timeMr: '१०:३०',
      titleMr: 'हळदी समारंभ',
      titleEn: 'Guests arrive & Haldi Ceremony',
      venueMr: sample.venueMr,
      venueEn: sample.venueEn
    },
    {
      icon: '🌿',
      time: '17:30',
      timeMr: '१७:३०',
      titleMr: 'मेहंदी व संगीत संध्या',
      titleEn: 'Mehendi & Folk Sangeet',
      venueMr: sample.venueMr,
      venueEn: sample.venueEn
    },
    {
      icon: '🐎',
      time: '11:30',
      timeMr: '११:३०',
      titleMr: 'शाही वरात आगमन',
      titleEn: 'Royal Baraat Welcome',
      venueMr: sample.venueMr,
      venueEn: sample.venueEn
    },
    {
      icon: '🪔',
      time: '12:25',
      timeMr: '१२:२५',
      titleMr: 'मुख्य शुभविवाह मुहूर्त',
      titleEn: 'Sacred Wedding Muhurat & Saptapadi',
      venueMr: sample.venueMr,
      venueEn: sample.venueEn
    },
    {
      icon: '🍽️',
      time: '14:00',
      timeMr: '१४:००',
      titleMr: 'स्नेहभोजन व आशीर्वाद',
      titleEn: 'Grand Feast & Family Photos',
      venueMr: sample.venueMr,
      venueEn: sample.venueEn
    },
    {
      icon: '🥂',
      time: '20:00',
      timeMr: '२०:००',
      titleMr: 'स्वागत समारंभ',
      titleEn: 'Evening Reception & Dinner',
      venueMr: sample.venueMr,
      venueEn: sample.venueEn
    }
  ];
}

export function getDefaultGalleryLabels() {
  return DEFAULT_GALLERY_LABELS;
}
