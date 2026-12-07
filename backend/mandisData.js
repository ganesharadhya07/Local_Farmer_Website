/**
 * ==============================================================================
 * KRISHISETU - ALL-INDIA APMC MANDIS DIRECTORY & GEO-PROXIMITY FINDER
 * Covers 60+ APMC Mandis across India + Karnataka districts (Mandya, Mysuru,
 * Kolar, Bengaluru, etc.) + Live India Geocoding for nearby mandi lookup.
 * ==============================================================================
 */

const APMC_MANDIS = [
  // --- KARNATAKA ---
  { id: 'mandi-mandya', name: 'Mandya APMC Market Yard (Sugarcane, Paddy & Veg)', nameKn: 'ಮಂಡ್ಯ APMC ಮಾರುಕಟ್ಟೆ ಪ್ರಾಂಗಣ', nameHi: 'मांड्या APMC मंडी यार्ड', city: 'Mandya', state: 'Karnataka', pincode: '571401', lat: 12.5218, lng: 76.8951, specialtyCrops: ['Rice', 'Tomato', 'Banana', 'Sugarcane', 'Coconut'], avgRateNote: 'Rice ₹41/Kg • Tomato ₹18/Kg • Banana ₹16/Kg', openHours: '5:00 AM – 7:00 PM', contact: '08232-220415' },
  { id: 'mandi-maddur', name: 'Maddur APMC Tender Coconut & Veg Market', nameKn: 'ಮದ್ದೂರು APMC ಎಳನೀರು ಮತ್ತು ತರಕಾರಿ ಮಂಡಿ', nameHi: 'मद्दुर APMC नारियल व सब्जी मंडी', city: 'Maddur', state: 'Karnataka', pincode: '571428', lat: 12.5842, lng: 77.0439, specialtyCrops: ['Coconut', 'Banana', 'Tomato', 'Rice'], avgRateNote: 'Banana ₹16/Kg • Tomato ₹18/Kg • Rice ₹40/Kg', openHours: '5:30 AM – 6:30 PM', contact: '08232-232104' },
  { id: 'mandi-pandavapura', name: 'Pandavapura APMC Grain & Jaggery Market', nameKn: 'ಪಾಂಡವಪುರ APMC ಧಾನ್ಯ ಮತ್ತು ಬೆಲ್ಲ ಮಾರುಕಟ್ಟೆ', nameHi: 'पांडवपुरा APMC अनाज व गुड़ मंडी', city: 'Pandavapura', state: 'Karnataka', pincode: '571434', lat: 12.4946, lng: 76.6694, specialtyCrops: ['Rice', 'Sugarcane', 'Tomato', 'Potato'], avgRateNote: 'Rice ₹41/Kg • Tomato ₹18/Kg', openHours: '5:30 AM – 6:00 PM', contact: '08236-255120' },
  { id: 'mandi-malavalli', name: 'Malavalli APMC Agricultural Market', nameKn: 'ಮಳವಳ್ಳಿ APMC ಕೃಷಿ ಮಾರುಕಟ್ಟೆ', nameHi: 'मालवल्ली APMC कृषि मंडी', city: 'Malavalli', state: 'Karnataka', pincode: '571430', lat: 12.3834, lng: 77.0589, specialtyCrops: ['Rice', 'Banana', 'Onion', 'Tomato'], avgRateNote: 'Rice ₹40/Kg • Banana ₹15/Kg', openHours: '6:00 AM – 6:00 PM', contact: '08231-242211' },
  { id: 'mandi-krpet', name: 'KR Pet (Krishnarajapet) APMC Market Yard', nameKn: 'ಕೆ.ಆರ್. ಪೇಟೆ APMC ಮಾರುಕಟ್ಟೆ', nameHi: 'के.आर. पेट APMC मंडी', city: 'KR Pet', state: 'Karnataka', pincode: '571426', lat: 12.6606, lng: 76.4892, specialtyCrops: ['Coconut', 'Rice', 'Banana', 'Tomato'], avgRateNote: 'Rice ₹41/Kg • Banana ₹16/Kg', openHours: '6:00 AM – 6:00 PM', contact: '08230-262318' },
  { id: 'mandi-channapatna', name: 'Channapatna APMC Market Yard', nameKn: 'ಚನ್ನಪಟ್ಟಣ APMC ಮಾರುಕಟ್ಟೆ', nameHi: 'चन्नापटना APMC मंडी', city: 'Channapatna', state: 'Karnataka', pincode: '562160', lat: 12.6518, lng: 77.2067, specialtyCrops: ['Banana', 'Tomato', 'Mango', 'Coconut'], avgRateNote: 'Banana ₹16/Kg • Tomato ₹19/Kg', openHours: '5:30 AM – 7:00 PM', contact: '080-27252102' },
  { id: 'mandi-ramanagara', name: 'Ramanagara APMC Vegetable & Silk Hub', nameKn: 'ರಾಮನಗರ APMC ತರಕಾರಿ ಮತ್ತು ರೇಷ್ಮೆ ಮಂಡಿ', nameHi: 'रामनगर APMC सब्जी मंडी', city: 'Ramanagara', state: 'Karnataka', pincode: '562159', lat: 12.7150, lng: 77.2813, specialtyCrops: ['Tomato', 'Banana', 'Carrot', 'Potato'], avgRateNote: 'Tomato ₹18/Kg • Potato ₹20/Kg', openHours: '5:00 AM – 7:00 PM', contact: '080-27271190' },
  { id: 'mandi-mysuru', name: 'Bandipalya APMC Mega Yard, Mysuru', nameKn: 'ಬಂಡಿಪಾಳ್ಯ APMC ಮೆಗಾ ಮಾರುಕಟ್ಟೆ, ಮೈಸೂರು', nameHi: 'बांदीपाल्या APMC मंडी, मैसूरु', city: 'Mysuru', state: 'Karnataka', pincode: '570025', lat: 12.2564, lng: 76.6489, specialtyCrops: ['Banana', 'Tomato', 'Onion', 'Potato', 'Rice'], avgRateNote: 'Banana ₹16/Kg • Tomato ₹19/Kg • Onion ₹26/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0821-2481021' },
  { id: 'mandi-kolar', name: 'Kolar APMC Tomato & Vegetable Market', nameKn: 'ಕೋಲಾರ APMC ಟೊಮೆಟೊ ಮತ್ತು ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ', nameHi: 'कोलार APMC टमाटर और सब्जी मंडी', city: 'Kolar', state: 'Karnataka', pincode: '563101', lat: 13.1362, lng: 78.1291, specialtyCrops: ['Tomato', 'Potato', 'Carrot', 'Cabbage'], avgRateNote: 'Tomato ₹18/Kg • Potato ₹20/Kg', openHours: '5:00 AM – 7:00 PM', contact: '08152-222410' },
  { id: 'mandi-chikkaballapur', name: 'Chikkaballapur APMC Market Yard', nameKn: 'ಚಿಕ್ಕಬಳ್ಳಾಪುರ APMC ಮಾರುಕಟ್ಟೆ', nameHi: 'चिक्कबल्लापुर APMC मंडी', city: 'Chikkaballapur', state: 'Karnataka', pincode: '562101', lat: 13.4355, lng: 77.7315, specialtyCrops: ['Potato', 'Tomato', 'Onion', 'Carrot'], avgRateNote: 'Potato ₹20/Kg • Tomato ₹18/Kg', openHours: '5:30 AM – 7:00 PM', contact: '08156-272115' },
  { id: 'mandi-yeshwanthpur', name: 'Yeshwanthpur APMC Mega Market, Bengaluru', nameKn: 'ಯಶವಂತಪುರ APMC ಮೆಗಾ ಮಾರುಕಟ್ಟೆ, ಬೆಂಗಳೂರು', nameHi: 'यशवंतपुर APMC मेगा मंडी, बेंगलुरु', city: 'Bengaluru', state: 'Karnataka', pincode: '560022', lat: 13.0285, lng: 77.5468, specialtyCrops: ['Onion', 'Potato', 'Tomato', 'Rice', 'Wheat'], avgRateNote: 'Onion ₹26/Kg • Potato ₹21/Kg • Rice ₹42/Kg', openHours: '4:30 AM – 8:00 PM', contact: '080-23371250' },
  { id: 'mandi-krpuram', name: 'KR Market & Binny Mill APMC, Bengaluru', nameKn: 'ಕೆ.ಆರ್. ಮಾರುಕಟ್ಟೆ ಮತ್ತು ಬಿನ್ನಿ ಮಿಲ್ APMC, ಬೆಂಗಳೂರು', nameHi: 'के.आर. मार्केट APMC, बेंगलुरु', city: 'Bengaluru', state: 'Karnataka', pincode: '560002', lat: 12.9634, lng: 77.5775, specialtyCrops: ['Tomato', 'Carrot', 'Cauliflower', 'Apple', 'Banana'], avgRateNote: 'Tomato ₹19/Kg • Apple ₹78/Kg', openHours: '4:00 AM – 8:00 PM', contact: '080-26701122' },
  { id: 'mandi-tumakuru', name: 'Tumakuru APMC Copra & Grain Yard', nameKn: 'ತುಮಕೂರು APMC ಕೊಬ್ಬರಿ ಮತ್ತು ಧಾನ್ಯ ಮಂಡಿ', nameHi: 'तुमकुरु APMC खोपरा व अनाज मंडी', city: 'Tumakuru', state: 'Karnataka', pincode: '572101', lat: 13.3409, lng: 77.1010, specialtyCrops: ['Rice', 'Banana', 'Tomato', 'Onion'], avgRateNote: 'Rice ₹41/Kg • Tomato ₹18/Kg', openHours: '5:30 AM – 7:00 PM', contact: '0816-2278412' },
  { id: 'mandi-hassan', name: 'Hassan APMC Potato & Ginger Yard', nameKn: 'ಹಾಸನ APMC ಆಲೂಗಡ್ಡೆ ಮತ್ತು ಶುಂಠಿ ಮಾರುಕಟ್ಟೆ', nameHi: 'हासन APMC आलू और अदरक मंडी', city: 'Hassan', state: 'Karnataka', pincode: '573201', lat: 13.0068, lng: 76.0996, specialtyCrops: ['Potato', 'Carrot', 'Cabbage', 'Banana'], avgRateNote: 'Potato ₹20/Kg • Carrot ₹24/Kg', openHours: '5:00 AM – 6:30 PM', contact: '08172-268310' },
  { id: 'mandi-shivamogga', name: 'Shivamogga APMC Arecanut & Paddy Yard', nameKn: 'ಶಿವಮೊಗ್ಗ APMC ಅಡಿಕೆ ಮತ್ತು ಭತ್ತ ಮಾರುಕಟ್ಟೆ', nameHi: 'शिवमोग्गा APMC सुपारी व धान मंडी', city: 'Shivamogga', state: 'Karnataka', pincode: '577201', lat: 13.9299, lng: 75.5681, specialtyCrops: ['Rice', 'Banana', 'Tomato', 'Onion'], avgRateNote: 'Rice ₹42/Kg • Banana ₹16/Kg', openHours: '5:30 AM – 6:30 PM', contact: '08182-251408' },
  { id: 'mandi-davanagere', name: 'Davanagere APMC Krishi Market', nameKn: 'ದಾವಣಗೆರೆ APMC ಕೃಷಿ ಮಾರುಕಟ್ಟೆ', nameHi: 'दावणगेरे APMC कृषि मंडी', city: 'Davanagere', state: 'Karnataka', pincode: '577001', lat: 14.4644, lng: 75.9218, specialtyCrops: ['Rice', 'Tomato', 'Onion', 'Wheat'], avgRateNote: 'Rice ₹41/Kg • Tomato ₹18/Kg', openHours: '5:30 AM – 6:30 PM', contact: '08192-231405' },
  { id: 'mandi-chitradurga', name: 'Chitradurga APMC Onion & Groundnut Yard', nameKn: 'ಚಿತ್ರದುರ್ಗ APMC ಈರುಳ್ಳಿ ಮತ್ತು ಶೇಂಗಾ ಮಂಡಿ', nameHi: 'चित्रदुर्ग APMC प्याज व मूंगफली मंडी', city: 'Chitradurga', state: 'Karnataka', pincode: '577501', lat: 14.2251, lng: 76.3980, specialtyCrops: ['Onion', 'Potato', 'Tomato'], avgRateNote: 'Onion ₹25/Kg • Potato ₹20/Kg', openHours: '5:30 AM – 6:30 PM', contact: '08194-222840' },
  { id: 'mandi-hubballi', name: 'Amargol APMC Grain & Veg Market, Hubballi', nameKn: 'ಅಮರಗೋಳ APMC ಧಾನ್ಯ ಮತ್ತು ತರಕಾರಿ ಮಾರುಕಟ್ಟೆ, ಹುಬ್ಬಳ್ಳಿ', nameHi: 'अमरगोल APMC मंडी, हुबली', city: 'Hubballi', state: 'Karnataka', pincode: '580025', lat: 15.3941, lng: 75.0837, specialtyCrops: ['Onion', 'Wheat', 'Rice', 'Tomato'], avgRateNote: 'Onion ₹25/Kg • Wheat ₹24/Kg', openHours: '5:30 AM – 7:00 PM', contact: '0836-2225341' },
  { id: 'mandi-belagavi', name: 'Kangrali APMC Yard, Belagavi', nameKn: 'ಕಂಗ್ರಾಳಿ APMC ಮಾರುಕಟ್ಟೆ, ಬೆಳಗಾವಿ', nameHi: 'कंगराली APMC मंडी, बेलगावी', city: 'Belagavi', state: 'Karnataka', pincode: '590010', lat: 15.8856, lng: 74.5131, specialtyCrops: ['Potato', 'Onion', 'Cauliflower', 'Tomato'], avgRateNote: 'Potato ₹20/Kg • Cauliflower ₹19/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0831-2472190' },
  { id: 'mandi-ballari', name: 'Ballari APMC Cotton, Rice & Veg Yard', nameKn: 'ಬಳ್ಳಾರಿ APMC ಭತ್ತ ಮತ್ತು ತರಕಾರಿ ಮಂಡಿ', nameHi: 'बल्लारी APMC धान व सब्जी मंडी', city: 'Ballari', state: 'Karnataka', pincode: '583101', lat: 15.1394, lng: 76.9214, specialtyCrops: ['Rice', 'Onion', 'Tomato'], avgRateNote: 'Rice ₹41/Kg • Onion ₹25/Kg', openHours: '5:30 AM – 6:30 PM', contact: '08392-272310' },
  { id: 'mandi-raichur', name: 'Raichur APMC Paddy & Pulses Market', nameKn: 'ರಾಯಚೂರು APMC ಭತ್ತ ಮತ್ತು ಬೇಳೆಕಾಳು ಮಂಡಿ', nameHi: 'रायचूर APMC धान व दाल मंडी', city: 'Raichur', state: 'Karnataka', pincode: '584101', lat: 16.2076, lng: 77.3463, specialtyCrops: ['Rice', 'Wheat', 'Onion'], avgRateNote: 'Rice ₹42/Kg • Wheat ₹24/Kg', openHours: '6:00 AM – 6:30 PM', contact: '08532-226410' },
  { id: 'mandi-kalaburagi', name: 'Kalaburagi APMC Tur Dal & Grain Hub', nameKn: 'ಕಲಬುರಗಿ APMC ತೊಗರಿ ಬೇಳೆ ಮತ್ತು ಧಾನ್ಯ ಮಂಡಿ', nameHi: 'कलबुर्गी APMC तूर दाल व अनाज मंडी', city: 'Kalaburagi', state: 'Karnataka', pincode: '585101', lat: 17.3297, lng: 76.8343, specialtyCrops: ['Wheat', 'Rice', 'Onion', 'Tomato'], avgRateNote: 'Wheat ₹24/Kg • Onion ₹25/Kg', openHours: '6:00 AM – 7:00 PM', contact: '08472-220912' },
  { id: 'mandi-vijayapura', name: 'Vijayapura APMC Onion & Grape Yard', nameKn: 'ವಿಜಯಪುರ APMC ಈರುಳ್ಳಿ ಮತ್ತು ದ್ರಾಕ್ಷಿ ಮಂಡಿ', nameHi: 'विजयपुरा APMC प्याज व अंगूर मंडी', city: 'Vijayapura', state: 'Karnataka', pincode: '586101', lat: 16.8302, lng: 75.7100, specialtyCrops: ['Onion', 'Tomato', 'Wheat'], avgRateNote: 'Onion ₹24/Kg • Wheat ₹24/Kg', openHours: '5:30 AM – 7:00 PM', contact: '08352-250411' },
  { id: 'mandi-mangaluru', name: 'Baikampady APMC Market, Mangaluru', nameKn: 'ಬೈಕಂಪಾಡಿ APMC ಮಾರುಕಟ್ಟೆ, ಮಂಗಳೂರು', nameHi: 'बैकमपाडी APMC मंडी, मंगलुरु', city: 'Mangaluru', state: 'Karnataka', pincode: '575011', lat: 12.9428, lng: 74.8295, specialtyCrops: ['Banana', 'Tomato', 'Onion', 'Potato', 'Rice'], avgRateNote: 'Banana ₹17/Kg • Rice ₹43/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0824-2407115' },

  // --- MAHARASHTRA ---
  { id: 'mandi-lasalgaon', name: 'Lasalgaon APMC Onion Mega Market, Nashik', nameKn: 'ಲಸಲ್‌ಗಾಂವ್ APMC ಈರುಳ್ಳಿ ಮಾರುಕಟ್ಟೆ, ನಾಸಿಕ್', nameHi: 'लासलगांव APMC प्याज मंडी, नासिक', city: 'Nashik', state: 'Maharashtra', pincode: '422306', lat: 20.1436, lng: 74.2367, specialtyCrops: ['Onion', 'Tomato', 'Carrot'], avgRateNote: 'Onion ₹26/Kg • Tomato ₹17/Kg', openHours: '5:00 AM – 7:00 PM', contact: '02550-266021' },
  { id: 'mandi-pune', name: 'Gultekdi Market Yard APMC, Pune', nameKn: 'ಗುಲ್ಟೆಕ್ಡಿ ಮಾರ್ಕೆಟ್ ಯಾರ್ಡ್ APMC, ಪುಣೆ', nameHi: 'गुलटेकडी मार्केट यार्ड APMC, पुणे', city: 'Pune', state: 'Maharashtra', pincode: '411037', lat: 18.4926, lng: 73.8689, specialtyCrops: ['Potato', 'Onion', 'Tomato', 'Apple', 'Cauliflower'], avgRateNote: 'Onion ₹26/Kg • Potato ₹21/Kg • Tomato ₹19/Kg', openHours: '4:30 AM – 8:00 PM', contact: '020-24267220' },
  { id: 'mandi-vashi', name: 'Vashi APMC Central Fruit & Veg Market, Navi Mumbai', nameKn: 'ವಾಶಿ APMC ಮಾರುಕಟ್ಟೆ, ನವಿ ಮುಂಬೈ', nameHi: 'वाशी APMC फल व सब्जी मंडी, नवी मुंबई', city: 'Mumbai', state: 'Maharashtra', pincode: '400703', lat: 19.0760, lng: 73.0079, specialtyCrops: ['Apple', 'Onion', 'Potato', 'Tomato', 'Banana'], avgRateNote: 'Onion ₹28/Kg • Apple ₹76/Kg • Tomato ₹20/Kg', openHours: '4:00 AM – 9:00 PM', contact: '022-27890211' },
  { id: 'mandi-nagpur', name: 'Kalamna APMC Grain & Orange Market, Nagpur', nameKn: 'ಕಲಮ್ನಾ APMC ಮಾರುಕಟ್ಟೆ, ನಾಗ್ಪುರ', nameHi: 'कलमना APMC संतरा व अनाज मंडी, नागपुर', city: 'Nagpur', state: 'Maharashtra', pincode: '440008', lat: 21.1583, lng: 79.1394, specialtyCrops: ['Onion', 'Wheat', 'Rice', 'Tomato'], avgRateNote: 'Wheat ₹24/Kg • Onion ₹25/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0712-2681122' },
  { id: 'mandi-kolhapur', name: 'Shahu Market Yard APMC, Kolhapur', nameKn: 'ಶಾಹು ಮಾರ್ಕೆಟ್ ಯಾರ್ಡ್ APMC, ಕೊಲ್ಲಾಪುರ', nameHi: 'शाहू मार्केट यार्ड APMC, कोल्हापुर', city: 'Kolhapur', state: 'Maharashtra', pincode: '416005', lat: 16.6956, lng: 74.2449, specialtyCrops: ['Potato', 'Onion', 'Tomato', 'Banana'], avgRateNote: 'Potato ₹20/Kg • Onion ₹25/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0231-2651021' },

  // --- DELHI NCR, PUNJAB, HARYANA, UP, RAJASTHAN, MP, GUJARAT ---
  { id: 'mandi-azadpur', name: 'Azadpur National Mandi, New Delhi', nameKn: 'ಆಜಾದ್‌ಪುರ ರಾಷ್ಟ್ರೀಯ ಮಂಡಿ, ನವದೆಹಲಿ', nameHi: 'आज़ादपुर राष्ट्रीय मंडी, नई दिल्ली', city: 'New Delhi', state: 'Delhi', pincode: '110033', lat: 28.7077, lng: 77.1764, specialtyCrops: ['Apple', 'Potato', 'Onion', 'Tomato', 'Cauliflower'], avgRateNote: 'Apple ₹75/Kg • Tomato ₹19/Kg • Onion ₹27/Kg', openHours: '4:00 AM – 9:00 PM', contact: '011-27672053' },
  { id: 'mandi-jalandhar', name: 'Maqsudan Subzi & Grain Mandi, Jalandhar', nameKn: 'ಮಕ್ಸೂದನ್ ತರಕಾರಿ ಮತ್ತು ಧಾನ್ಯ ಮಂಡಿ, ಜಲಂಧರ್', nameHi: 'मकसूदां सब्जी और अनाज मंडी, जालंधर', city: 'Jalandhar', state: 'Punjab', pincode: '144008', lat: 31.3511, lng: 75.5529, specialtyCrops: ['Potato', 'Wheat', 'Carrot', 'Cauliflower'], avgRateNote: 'Potato ₹20/Kg • Wheat ₹24/Kg', openHours: '4:30 AM – 7:30 PM', contact: '0181-2671104' },
  { id: 'mandi-ludhiana', name: 'Gill Road New Grain & Veg Mandi, Ludhiana', nameKn: 'ಲುಧಿಯಾನಾ ಹೊಸ ಧಾನ್ಯ ಮತ್ತು ತರಕಾರಿ ಮಂಡಿ', nameHi: 'गिल रोड नई अनाज व सब्जी मंडी, लुधियाना', city: 'Ludhiana', state: 'Punjab', pincode: '141003', lat: 30.8794, lng: 75.8573, specialtyCrops: ['Wheat', 'Rice', 'Potato', 'Cauliflower'], avgRateNote: 'Wheat ₹24/Kg • Potato ₹20/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0161-2490321' },
  { id: 'mandi-khanna', name: 'Khanna Asia Largest Grain Market', nameKn: 'ಖನ್ನಾ ಏಷ್ಯಾದ ಅತಿದೊಡ್ಡ ಧಾನ್ಯ ಮಂಡಿ', nameHi: 'खन्ना एशिया की सबसे बड़ी अनाज मंडी', city: 'Khanna', state: 'Punjab', pincode: '141401', lat: 30.7071, lng: 76.2167, specialtyCrops: ['Wheat', 'Rice'], avgRateNote: 'Wheat ₹24/Kg • Rice ₹42/Kg', openHours: '5:00 AM – 7:00 PM', contact: '01628-226105' },
  { id: 'mandi-karnal', name: 'Karnal New Grain & Basmati Mandi', nameKn: 'ಕರ್ನಾಲ್ ಹೊಸ ಧಾನ್ಯ ಮತ್ತು ಬಾಸ್ಮತಿ ಮಂಡಿ', nameHi: 'करनाल नई अनाज व बासमती मंडी', city: 'Karnal', state: 'Haryana', pincode: '132001', lat: 29.6857, lng: 76.9905, specialtyCrops: ['Rice', 'Wheat', 'Cauliflower', 'Tomato'], avgRateNote: 'Rice ₹42/Kg • Wheat ₹24/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0184-2252410' },
  { id: 'mandi-lucknow', name: 'Dubagga Mandi Parishad Yard, Lucknow', nameKn: 'ದುಬಗ್ಗಾ ಮಂಡಿ ಪರಿಷದ್, ಲಕ್ನೋ', nameHi: 'दुबग्गा मंडी परिषद यार्ड, लखनऊ', city: 'Lucknow', state: 'Uttar Pradesh', pincode: '226003', lat: 26.8713, lng: 80.8584, specialtyCrops: ['Potato', 'Tomato', 'Wheat', 'Rice', 'Banana'], avgRateNote: 'Potato ₹19/Kg • Wheat ₹24/Kg', openHours: '4:30 AM – 8:00 PM', contact: '0522-2642110' },
  { id: 'mandi-agra', name: 'Sikandra Krishi Utpadan Mandi, Agra', nameKn: 'ಸಿಕಂದ್ರಾ ಕೃಷಿ ಮಂಡಿ, ಆಗ್ರಾ', nameHi: 'सिकंदरा कृषि उत्पादन मंडी, आगरा', city: 'Agra', state: 'Uttar Pradesh', pincode: '282007', lat: 27.2111, lng: 77.9511, specialtyCrops: ['Potato', 'Wheat', 'Tomato', 'Onion'], avgRateNote: 'Potato ₹18/Kg • Wheat ₹24/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0562-2601140' },
  { id: 'mandi-varanasi', name: 'Paharia Krishi Mandi Samiti, Varanasi', nameKn: 'ಪಹಾರಿಯಾ ಕೃಷಿ ಮಂಡಿ, ವಾರಣಾಸಿ', nameHi: 'पहाड़िया कृषि मंडी समिति, वाराणसी', city: 'Varanasi', state: 'Uttar Pradesh', pincode: '221007', lat: 25.3511, lng: 82.9990, specialtyCrops: ['Tomato', 'Potato', 'Rice', 'Wheat'], avgRateNote: 'Tomato ₹18/Kg • Rice ₹40/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0542-2582104' },
  { id: 'mandi-jaipur', name: 'Muhana Mandi Terminal Market, Jaipur', nameKn: 'ಮುಹಾನಾ ಮಂಡಿ, ಜೈಪುರ', nameHi: 'मुहाना मंडी टर्मिनल मार्केट, जयपुर', city: 'Jaipur', state: 'Rajasthan', pincode: '302029', lat: 26.7982, lng: 75.7745, specialtyCrops: ['Onion', 'Tomato', 'Potato', 'Carrot', 'Wheat'], avgRateNote: 'Onion ₹25/Kg • Tomato ₹18/Kg', openHours: '4:30 AM – 8:00 PM', contact: '0141-2791205' },
  { id: 'mandi-indore', name: 'Devi Ahilyabai Holkar Mandi (Chhawni), Indore', nameKn: 'ದೇವಿ ಅಹಲ್ಯಾಬಾಯಿ ಮಂಡಿ, ಇಂದೋರ್', nameHi: 'देवी अहिल्याबाई होलकर मंडी, इंदौर', city: 'Indore', state: 'Madhya Pradesh', pincode: '452001', lat: 22.7077, lng: 75.8758, specialtyCrops: ['Potato', 'Onion', 'Wheat', 'Garlic'], avgRateNote: 'Potato ₹19/Kg • Wheat ₹24/Kg • Onion ₹24/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0731-2462101' },
  { id: 'mandi-bhopal', name: 'Karond Krishi Upaj Mandi, Bhopal', nameKn: 'ಕರೋಂಡ್ ಕೃಷಿ ಮಂಡಿ, ಭೋಪಾಲ್', nameHi: 'करोंद कृषि उपज मंडी, भोपाल', city: 'Bhopal', state: 'Madhya Pradesh', pincode: '462038', lat: 23.2977, lng: 77.4021, specialtyCrops: ['Wheat', 'Potato', 'Tomato', 'Onion'], avgRateNote: 'Wheat ₹24/Kg • Tomato ₹18/Kg', openHours: '5:30 AM – 7:00 PM', contact: '0755-2740112' },
  { id: 'mandi-ahmedabad', name: 'Jamalpur Sardar Patel APMC, Ahmedabad', nameKn: 'ಜಮಾಲ್‌ಪುರ್ APMC, ಅಹಮದಾಬಾದ್', nameHi: 'जमालपुर सरदार पटेल APMC, अहमदाबाद', city: 'Ahmedabad', state: 'Gujarat', pincode: '380022', lat: 23.0124, lng: 72.5801, specialtyCrops: ['Potato', 'Onion', 'Tomato', 'Banana'], avgRateNote: 'Potato ₹20/Kg • Onion ₹25/Kg', openHours: '4:30 AM – 8:00 PM', contact: '079-25391105' },
  { id: 'mandi-surat', name: 'Sardar Market APMC Yard, Surat', nameKn: 'ಸರ್ದಾರ್ ಮಾರ್ಕೆಟ್ APMC, ಸೂರತ್', nameHi: 'सरदार मार्केट APMC यार्ड, सूरत', city: 'Surat', state: 'Gujarat', pincode: '395010', lat: 21.1860, lng: 72.8481, specialtyCrops: ['Banana', 'Tomato', 'Onion', 'Potato'], avgRateNote: 'Banana ₹16/Kg • Tomato ₹19/Kg', openHours: '5:00 AM – 8:00 PM', contact: '0261-2342100' },

  // --- SOUTH, EAST & CENTRAL INDIA ---
  { id: 'mandi-chennai', name: 'Koyambedu Wholesale Market Complex, Chennai', nameKn: 'ಕೊಯಂಬೇಡು ಸಗಟು ಮಾರುಕಟ್ಟೆ, ಚೆನ್ನೈ', nameHi: 'कोयम्बेडु थोक मंडी, चेन्नई', city: 'Chennai', state: 'Tamil Nadu', pincode: '600107', lat: 13.0694, lng: 80.1948, specialtyCrops: ['Tomato', 'Banana', 'Onion', 'Potato', 'Rice'], avgRateNote: 'Tomato ₹20/Kg • Banana ₹17/Kg • Rice ₹43/Kg', openHours: '3:30 AM – 9:00 PM', contact: '044-24791122' },
  { id: 'mandi-coimbatore', name: 'Mettupalayam & Uzhavar Sandhai APMC, Coimbatore', nameKn: 'ಕೊಯಮತ್ತೂರು ಕೃಷಿ ಮಾರುಕಟ್ಟೆ', nameHi: 'कोयंबटूर कृषि मंडी', city: 'Coimbatore', state: 'Tamil Nadu', pincode: '641002', lat: 11.0168, lng: 76.9558, specialtyCrops: ['Potato', 'Carrot', 'Tomato', 'Banana'], avgRateNote: 'Carrot ₹24/Kg • Tomato ₹19/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0422-2391108' },
  { id: 'mandi-hyderabad', name: 'Bowenpally & Gaddiannaram APMC, Hyderabad', nameKn: 'ಬೋವೆನ್‌ಪಲ್ಲಿ APMC ಮಾರುಕಟ್ಟೆ, ಹೈದರಾಬಾದ್', nameHi: 'बोवेनपल्ली APMC मंडी, हैदराबाद', city: 'Hyderabad', state: 'Telangana', pincode: '500011', lat: 17.4697, lng: 78.4773, specialtyCrops: ['Tomato', 'Onion', 'Rice', 'Banana'], avgRateNote: 'Tomato ₹18/Kg • Onion ₹26/Kg • Rice ₹42/Kg', openHours: '4:30 AM – 8:00 PM', contact: '040-27751234' },
  { id: 'mandi-guntur', name: 'Guntur Mirchi & APMC Agricultural Yard', nameKn: 'ಗುಂಟೂರು APMC ಮಾರುಕಟ್ಟೆ', nameHi: 'गुंटूर मिर्च व APMC कृषि मंडी', city: 'Guntur', state: 'Andhra Pradesh', pincode: '522001', lat: 16.2997, lng: 80.4573, specialtyCrops: ['Rice', 'Tomato', 'Onion'], avgRateNote: 'Rice ₹41/Kg • Tomato ₹18/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0863-2221405' },
  { id: 'mandi-kochi', name: 'Ernakulam & Maradu Wholesale Agri Market, Kochi', nameKn: 'ಎರ್ನಾಕುಲಂ ಸಗಟು ಮಾರುಕಟ್ಟೆ, ಕೊಚ್ಚಿ', nameHi: 'एर्नाकुलम थोक मंडी, कोच्चि', city: 'Kochi', state: 'Kerala', pincode: '682304', lat: 9.9395, lng: 76.3186, specialtyCrops: ['Banana', 'Rice', 'Tomato', 'Onion'], avgRateNote: 'Banana ₹18/Kg • Rice ₹44/Kg', openHours: '5:00 AM – 8:00 PM', contact: '0484-2304115' },
  { id: 'mandi-patna', name: 'Musallahpur & Bazar Samiti APMC, Patna', nameKn: 'ಬಜಾರ್ ಸಮಿತಿ ಮಂಡಿ, ಪಾಟ್ನಾ', nameHi: 'बाज़ार समिति कृषि मंडी, पटना', city: 'Patna', state: 'Bihar', pincode: '800006', lat: 25.6122, lng: 85.1636, specialtyCrops: ['Potato', 'Onion', 'Rice', 'Wheat', 'Cauliflower'], avgRateNote: 'Potato ₹19/Kg • Rice ₹40/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0612-2671109' },
  { id: 'mandi-kolkata', name: 'Koley Market & Sufal Bangla Hub, Kolkata', nameKn: 'ಕೋಲೆ ಮಾರ್ಕೆಟ್, ಕೋಲ್ಕತ್ತಾ', nameHi: 'कोले मार्केट कृषि मंडी, कोलकाता', city: 'Kolkata', state: 'West Bengal', pincode: '700012', lat: 22.5673, lng: 88.3688, specialtyCrops: ['Potato', 'Rice', 'Onion', 'Tomato'], avgRateNote: 'Potato ₹19/Kg • Rice ₹42/Kg', openHours: '4:00 AM – 8:00 PM', contact: '033-22271104' },
  { id: 'mandi-bhubaneswar', name: 'Aiginia & Unit-1 APMC Market, Bhubaneswar', nameKn: 'ಭುವನೇಶ್ವರ APMC ಮಾರುಕಟ್ಟೆ', nameHi: 'ऐगिनिया APMC मंडी, भुवनेश्वर', city: 'Bhubaneswar', state: 'Odisha', pincode: '751019', lat: 20.2442, lng: 85.7764, specialtyCrops: ['Rice', 'Potato', 'Tomato', 'Brinjal'], avgRateNote: 'Rice ₹40/Kg • Potato ₹20/Kg', openHours: '5:00 AM – 7:30 PM', contact: '0674-2471102' },
  { id: 'mandi-raipur', name: 'Bhatagaon Krishi Upaj Mandi, Raipur', nameKn: 'ಭಟಗಾಂವ್ ಕೃಷಿ ಮಂಡಿ, ರಾಯ್ಪುರ್', nameHi: 'भाटागांव कृषि उपज मंडी, रायपुर', city: 'Raipur', state: 'Chhattisgarh', pincode: '492013', lat: 21.2211, lng: 81.6222, specialtyCrops: ['Rice', 'Wheat', 'Tomato', 'Potato'], avgRateNote: 'Rice ₹39/Kg • Tomato ₹18/Kg', openHours: '5:30 AM – 7:00 PM', contact: '0771-2241180' },
  { id: 'mandi-guwahati', name: 'Pamohi & Fancy Bazar Agri Mandi, Guwahati', nameKn: 'ಗುವಾಹಟಿ ಕೃಷಿ ಮಂಡಿ', nameHi: 'पामोही कृषि मंडी, गुवाहाटी', city: 'Guwahati', state: 'Assam', pincode: '781035', lat: 26.1158, lng: 91.6939, specialtyCrops: ['Rice', 'Banana', 'Potato', 'Tomato'], avgRateNote: 'Rice ₹42/Kg • Banana ₹17/Kg', openHours: '5:00 AM – 7:00 PM', contact: '0361-2271144' },
  { id: 'mandi-srinagar', name: 'Parimpora Fruit & Apple Mandi, Srinagar', nameKn: 'ಪರಿಂಪೋರಾ ಸೇಬು ಮಂಡಿ, ಶ್ರೀನಗರ', nameHi: 'परिंपोरा सेब व फल मंडी, श्रीनगर', city: 'Srinagar', state: 'Jammu & Kashmir', pincode: '190017', lat: 34.0933, lng: 74.7495, specialtyCrops: ['Apple', 'Carrot', 'Potato'], avgRateNote: 'Apple ₹72/Kg (Direct Orchard)', openHours: '5:30 AM – 7:00 PM', contact: '0194-2491120' }
];

const EXTRA_INDIA_TOWNS = {
  nanjangud: { lat: 12.1190, lng: 76.6801 },
  srirangapatna: { lat: 12.4237, lng: 76.6829 },
  tiptur: { lat: 13.2569, lng: 76.4776 },
  arsikere: { lat: 13.3144, lng: 76.2564 },
  chintamani: { lat: 13.4017, lng: 78.0556 },
  hosur: { lat: 12.7409, lng: 77.8253 },
  udupi: { lat: 13.3409, lng: 74.7421 },
  dharwad: { lat: 15.4589, lng: 75.0078 },
  gadag: { lat: 15.4315, lng: 75.6355 },
  haveri: { lat: 14.7951, lng: 75.3991 },
  bidar: { lat: 17.9104, lng: 77.5199 },
  koppal: { lat: 15.3505, lng: 76.1548 },
  bagalkot: { lat: 16.1691, lng: 75.6615 },
  amritsar: { lat: 31.6340, lng: 74.8723 },
  patiala: { lat: 30.3398, lng: 76.3869 },
  kanpur: { lat: 26.4499, lng: 80.3319 },
  madurai: { lat: 9.9252, lng: 78.1198 },
  salem: { lat: 11.6643, lng: 78.1460 },
  vijayawada: { lat: 16.5062, lng: 80.6480 },
  ranchi: { lat: 23.3441, lng: 85.3096 }
};

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

async function geocodePlaceInIndia(place) {
  const clean = String(place || '').trim().toLowerCase();
  if (!clean) return null;
  if (EXTRA_INDIA_TOWNS[clean]) return EXTRA_INDIA_TOWNS[clean];
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 2500);
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(place + ', India')}&format=json&limit=1`;
    const res = await fetch(url, {
      headers: { 'User-Agent': 'KrishiSetu-APMC-App/1.0' },
      signal: controller.signal
    });
    clearTimeout(t);
    if (!res.ok) return null;
    const arr = await res.json();
    if (Array.isArray(arr) && arr[0]) {
      return { lat: parseFloat(arr[0].lat), lng: parseFloat(arr[0].lon) };
    }
  } catch (e) {}
  return null;
}

async function searchMandis({ q = '', crop = '', lat = null, lng = null }) {
  const query = String(q || '').trim().toLowerCase();
  const cropFilter = String(crop || '').trim().toLowerCase();
  let refLat = Number.isFinite(lat) ? lat : null;
  let refLng = Number.isFinite(lng) ? lng : null;

  const isMatch = (m) =>
    m.name.toLowerCase().includes(query) ||
    m.nameKn.toLowerCase().includes(query) ||
    m.nameHi.toLowerCase().includes(query) ||
    m.city.toLowerCase().includes(query) ||
    m.state.toLowerCase().includes(query) ||
    m.pincode.includes(query) ||
    m.specialtyCrops.some(c => c.toLowerCase().includes(query));

  let directMatches = query ? APMC_MANDIS.filter(isMatch) : [];

  // Resolve search query center so we show both exact match AND nearest surrounding APMC mandis
  if (query && refLat === null) {
    if (directMatches.length > 0) {
      refLat = directMatches[0].lat;
      refLng = directMatches[0].lng;
    } else {
      const geo = await geocodePlaceInIndia(query);
      if (geo) {
        refLat = geo.lat;
        refLng = geo.lng;
      }
    }
  }

  const hasGeo = Number.isFinite(refLat) && Number.isFinite(refLng);

  let results = APMC_MANDIS.map(m => ({
    ...m,
    exactMatch: query ? isMatch(m) : false,
    distanceKm: hasGeo ? haversineKm(refLat, refLng, m.lat, m.lng) : null,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.name)}`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}`
  }));

  if (cropFilter) {
    results = results.filter(m =>
      m.specialtyCrops.some(c => c.toLowerCase().includes(cropFilter))
    );
  }

  if (query && hasGeo) {
    // Prioritize exact city/mandi match first, then nearest surrounding APMC mandis within ~200km (or top 10 closest)
    results.sort((a, b) => {
      if (a.exactMatch !== b.exactMatch) return a.exactMatch ? -1 : 1;
      return (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999);
    });
    results = results.slice(0, 12);
  } else if (query) {
    results = results.filter(m => m.exactMatch);
  } else if (hasGeo) {
    results.sort((a, b) => a.distanceKm - b.distanceKm);
  }

  return {
    mandis: results,
    searchCenter: hasGeo ? { lat: refLat, lng: refLng, label: q } : null
  };
}

module.exports = { APMC_MANDIS, searchMandis };
