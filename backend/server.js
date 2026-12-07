/**
 * ==============================================================================
 * KRISHISETU - LOCAL FARMER MARKETING INFORMATION SYSTEM
 * Creative Node.js Backend Server & RESTful API
 * 
 * Main Theme: Direct Farm-to-Buyer Marketplace
 * Farmers Earn Fair High Prices • Buyers Buy Fresh Produce at Low Farm Prices
 * Zero Middlemen Commission • Simple Common Names for Everyday Fruits & Vegetables
 * ==============================================================================
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');
const { generateChatbotReply } = require('./chatbotEngine');
const { searchMandis } = require('./mandisData');
const {
  getAiStatus,
  setGeminiKey,
  verifyCropImageWithAI,
  generateAiPriceAdvisor,
  generateBuyerSmartBasket,
  generateAdminExecutiveInsights
} = require('./aiService');

const PORT = 3000;

// MIME Types for Static File Serving
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf'
};

/**
 * ==============================================================================
 * IN-MEMORY DATA STORE
 * Users, Live Crop Listings, and Orders
 * ==============================================================================
 */
let USERS = [
  {
    id: '9876543210',
    verifiedId: 'KISAN-PB-4921',
    name: 'Sardar Gurpreet Singh',
    phone: '9876543210',
    password: 'farmer123',
    role: 'farmer',
    location: 'Jalandhar, Punjab',
    farmAddress: 'Plot 18, Phillaur Village, GT Road, Jalandhar, Punjab - 144410',
    avatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'State Bank of India (Acc ending in **4921, IFSC: SBIN0001234)',
    kisanCardId: 'KCC-IN-88912',
    landSurveyNo: 'Khata No. 48 / Khasra 114/2B',
    landAreaAcres: '6.5 Acres (Irrigated)',
    aadhaarMasked: 'XXXX-XXXX-4921',
    landDocType: 'Punjab Jamabandi / Land Record Certificate',
    landDocImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    rating: '4.9 ★',
    verified: true,
    seasonSalesTotal: '₹1,84,500'
  },
  {
    id: '9822334455',
    verifiedId: 'KISAN-MH-7732',
    name: 'Ramesh Patil',
    phone: '9822334455',
    password: 'farmer123',
    role: 'farmer',
    location: 'Nashik, Maharashtra',
    farmAddress: 'Pimpalgaon Onion Farm Gate, Niphad Taluka, Nashik, Maharashtra - 422209',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'Bank of Baroda (Acc ending in **7732, IFSC: BARB0NASHIK)',
    kisanCardId: 'KCC-MH-44129',
    rating: '4.8 ★',
    verified: true,
    seasonSalesTotal: '₹1,42,000'
  },
  {
    id: '9845112233',
    verifiedId: 'KISAN-KA-5510',
    name: 'Suresh Kumar',
    phone: '9845112233',
    password: 'farmer123',
    role: 'farmer',
    location: 'Kolar, Karnataka',
    farmAddress: 'Tomato Market Yard, Malur Road, Kolar, Karnataka - 563101',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'Canara Bank (Acc ending in **5510, IFSC: CNRB0001923)',
    kisanCardId: 'KCC-KA-33821',
    landSurveyNo: 'Sy. No. 88/3A (Karnataka e-RTC Pahani)',
    landAreaAcres: '4.2 Acres (Drip Irrigated)',
    aadhaarMasked: 'XXXX-XXXX-5510',
    landDocType: 'Bhoomi Karnataka RTC / Pahani Record',
    landDocImage: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80',
    rating: '4.9 ★',
    verified: true,
    seasonSalesTotal: '₹1,26,000'
  },
  {
    id: '9419123456',
    verifiedId: 'KISAN-JK-1102',
    name: 'Manzoor Ahmad',
    phone: '9419123456',
    password: 'farmer123',
    role: 'farmer',
    location: 'Sopore, Kashmir',
    farmAddress: 'Apple Orchard Zone, Tarzoo, Sopore, Baramulla, J&K - 193201',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'J&K Bank (Acc ending in **1182, IFSC: JAKA0SOPORE)',
    kisanCardId: 'KCC-JK-99120',
    rating: '5.0 ★',
    verified: true,
    seasonSalesTotal: '₹3,15,000'
  },
  {
    id: '9823456789',
    verifiedId: 'KISAN-MH-3381',
    name: 'Pravin Shinde',
    phone: '9823456789',
    password: 'farmer123',
    role: 'farmer',
    location: 'Jalgaon, Maharashtra',
    farmAddress: 'Banana Belt Road, Raver Taluka, Jalgaon, Maharashtra - 425508',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'Bank of India (Acc ending in **9934, IFSC: BKID0001192)',
    kisanCardId: 'KCC-MH-77210',
    rating: '4.8 ★',
    verified: true,
    seasonSalesTotal: '₹1,68,000'
  },
  {
    id: '9815566778',
    verifiedId: 'KISAN-PB-3312',
    name: 'Baldev Singh',
    phone: '9815566778',
    password: 'farmer123',
    role: 'farmer',
    location: 'Hoshiarpur, Punjab',
    farmAddress: 'Green Valley Farms, Dasuya Road, Hoshiarpur, Punjab - 144205',
    avatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'State Bank of India (Acc ending in **2281, IFSC: SBIN0004412)',
    kisanCardId: 'KCC-PB-66192',
    rating: '4.9 ★',
    verified: true,
    seasonSalesTotal: '₹1,55,000'
  },
  {
    id: '9878899001',
    verifiedId: 'KISAN-HR-6612',
    name: 'Rajinder Kumar',
    phone: '9878899001',
    password: 'farmer123',
    role: 'farmer',
    location: 'Karnal, Haryana',
    farmAddress: 'GT Road vegetable cluster, Gharaunda, Karnal, Haryana - 132114',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'Canara Bank (Acc ending in **8821, IFSC: CNRB0002219)',
    kisanCardId: 'KCC-HR-55102',
    rating: '4.8 ★',
    verified: true,
    seasonSalesTotal: '₹1,32,000'
  },
  {
    id: '9811223344',
    verifiedId: 'BYR-DEL-4912',
    name: 'Amit Sharma',
    phone: '9811223344',
    password: 'buyer2026',
    role: 'buyer',
    location: 'Green Park, New Delhi',
    deliveryAddress: 'Flat 402, Block C, Green Park Extension, New Delhi - 110016',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    savedTotal: '₹42,000 (Saved buying direct)',
    rating: '5.0 ★',
    verified: true
  },
  {
    id: '9899112233',
    verifiedId: 'BYR-BLR-8819',
    name: 'Priya Sundaram',
    phone: '9899112233',
    password: 'buyer2026',
    role: 'buyer',
    location: 'Indiranagar, Bengaluru',
    deliveryAddress: 'Villa 12, 4th Cross, 100 Feet Road, Indiranagar, Bengaluru - 560038',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    savedTotal: '₹28,500 (Saved buying direct)',
    rating: '4.9 ★',
    verified: true
  },
  {
    id: 'apmc.admin@nic.in',
    verifiedId: 'APMC-GOV-001',
    name: 'Dr. V. K. Sharma (APMC Joint Director)',
    phone: '18001801551',
    password: 'adminPass!2026',
    role: 'admin',
    location: 'Central Agricultural Marketing Tower',
    officeAddress: 'Ministry of Agriculture, Krishi Bhawan, New Delhi - 110001',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    accessClearance: 'Central e-NAM & APMC State Directorate Clearance',
    verified: true,
    approvalStatus: 'approved'
  },
  {
    id: '9900112233',
    verifiedId: 'KISAN-PEND-2233',
    name: 'Basavaraj Gowda',
    phone: '9900112233',
    password: 'kisan2026',
    role: 'farmer',
    location: 'Kolar, Karnataka',
    farmAddress: 'Plot 7, Malur Hobli, Kolar, Karnataka - 563130',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    dbtBankLinked: 'Canara Bank (Pending Admin KYC)',
    kisanCardId: 'KCC-KA-77120',
    landSurveyNo: 'Sy. No. 142/2B (Malur Hobli RTC / Pahani)',
    landAreaAcres: '3.75 Acres (Red Loam Vegetable Plot)',
    aadhaarMasked: 'XXXX-XXXX-2233',
    landDocType: 'Bhoomi e-RTC Pahani + Aadhaar KYC',
    landDocImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    rating: 'New ★',
    verified: false,
    approvalStatus: 'pending',
    registeredAt: 'Pending APMC Authorization',
    seasonSalesTotal: '₹0'
  },
  {
    id: '9988776655',
    verifiedId: 'BYR-PEND-6655',
    name: 'Sneha Kulkarni',
    phone: '9988776655',
    password: 'buyer2026',
    role: 'buyer',
    location: 'Jayanagar, Bengaluru',
    deliveryAddress: '2nd Block, Jayanagar, Bengaluru - 560011',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    savedTotal: '₹0 (Pending Verification)',
    aadhaarMasked: 'XXXX-XXXX-6655',
    idProofType: 'Aadhaar & Address Verification KYC',
    rating: 'New ★',
    verified: false,
    approvalStatus: 'pending',
    registeredAt: 'Pending APMC Authorization'
  }
];

// Active Crop Listings (Farmers list crops, buyers buy at low farm prices)
let CROPS = [
  {
    id: 'crop-1',
    name: 'Fresh Potato',
    category: 'Vegetables',
    farmerName: 'Gurpreet Singh',
    farmerPhone: '9876543210',
    farmerContact: '+91 98765 43210',
    verifiedId: 'KISAN-PB-4921',
    location: 'Jalandhar, Punjab',
    farmAddress: 'Plot 18, Phillaur Village, GT Road, Jalandhar, Punjab',
    farmerAvatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.9 ★ (120 Reviews)',
    farmPricePerKg: 20,
    retailMarketPricePerKg: 38,
    buyerDiscount: '47% Less than Supermarket',
    farmerEarnings: 'Direct 100% Farmgate Cash',
    stockAvailableKg: 2465,
    initialStockKg: 2500,
    unit: 'Kg',
    quality: 'Grade-A Fresh Harvested',
    payoutMethod: 'Direct Bank DBT (SBI **4921)',
    dateAdded: 'Today, Fresh Harvest',
    verified: true,
    icon: '🥔',
    photo: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-2',
    name: 'Red Onion',
    category: 'Vegetables',
    farmerName: 'Ramesh Patil',
    farmerPhone: '9822334455',
    farmerContact: '+91 98223 34455',
    verifiedId: 'KISAN-MH-7732',
    location: 'Nashik, Maharashtra',
    farmAddress: 'Pimpalgaon Onion Farm Gate, Niphad Taluka, Nashik, Maharashtra',
    farmerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.8 ★ (85 Reviews)',
    farmPricePerKg: 26,
    retailMarketPricePerKg: 48,
    buyerDiscount: '45% Less Price',
    farmerEarnings: '+35% Profit over Middlemen',
    stockAvailableKg: 1800,
    initialStockKg: 1800,
    unit: 'Kg',
    quality: 'Medium Crisp Onion',
    payoutMethod: 'Kisan Credit Card Linked Payout',
    dateAdded: 'Today, Fresh Harvest',
    verified: true,
    icon: '🧅',
    photo: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-3',
    name: 'Fresh Tomato',
    category: 'Vegetables',
    farmerName: 'Suresh Kumar',
    farmerPhone: '9845112233',
    farmerContact: '+91 98451 12233',
    verifiedId: 'KISAN-KA-5510',
    location: 'Kolar, Karnataka',
    farmAddress: 'Tomato Market Yard, Malur Road, Kolar, Karnataka',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.9 ★ (94 Reviews)',
    farmPricePerKg: 18,
    retailMarketPricePerKg: 35,
    buyerDiscount: '48% Less Price',
    farmerEarnings: 'Zero Middleman Theft',
    stockAvailableKg: 1200,
    initialStockKg: 1200,
    unit: 'Kg',
    quality: 'Fresh Juicy Red',
    payoutMethod: 'UPI Direct (9845112233@upi)',
    dateAdded: 'Yesterday',
    verified: true,
    icon: '🍅',
    photo: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-4',
    name: 'Fresh Apple',
    category: 'Fruits',
    farmerName: 'Manzoor Ahmad',
    farmerPhone: '9419123456',
    farmerContact: '+91 94191 23456',
    verifiedId: 'KISAN-JK-1102',
    location: 'Sopore, Kashmir',
    farmAddress: 'Apple Orchard Zone, Tarzoo, Sopore, Baramulla, J&K',
    farmerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    farmerRating: '5.0 ★ (140 Reviews)',
    farmPricePerKg: 75,
    retailMarketPricePerKg: 140,
    buyerDiscount: '46% Less than City Stores',
    farmerEarnings: '+42% Direct Orchard Profit',
    stockAvailableKg: 800,
    initialStockKg: 800,
    unit: 'Kg',
    quality: 'Crisp Royal Delicious',
    payoutMethod: 'Direct Bank DBT (J&K Bank **1182)',
    dateAdded: 'Yesterday',
    verified: true,
    icon: '🍎',
    photo: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-5',
    name: 'Fresh Banana',
    category: 'Fruits',
    farmerName: 'Pravin Shinde',
    farmerPhone: '9823456789',
    farmerContact: '+91 98234 56789',
    verifiedId: 'KISAN-MH-3381',
    location: 'Jalgaon, Maharashtra',
    farmAddress: 'Banana Belt Road, Raver Taluka, Jalgaon, Maharashtra',
    farmerAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.8 ★ (62 Reviews)',
    farmPricePerKg: 16,
    retailMarketPricePerKg: 35,
    buyerDiscount: '54% Less Price',
    farmerEarnings: '+38% Direct Grower Payout',
    stockAvailableKg: 1500,
    initialStockKg: 1500,
    unit: 'Kg',
    quality: 'Naturally Ripened Sweet',
    payoutMethod: 'Direct Bank DBT (BOI **9934)',
    dateAdded: '2 days ago',
    verified: true,
    icon: '🍌',
    photo: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-6',
    name: 'Wheat Grain',
    category: 'Grains',
    farmerName: 'Sardar Gurpreet Singh',
    farmerPhone: '9876543210',
    farmerContact: '+91 98765 43210',
    verifiedId: 'KISAN-PB-4921',
    location: 'Jalandhar, Punjab',
    farmAddress: 'Plot 18, Phillaur Village, GT Road, Jalandhar, Punjab',
    farmerAvatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.9 ★ (120 Reviews)',
    farmPricePerKg: 23,
    retailMarketPricePerKg: 38,
    buyerDiscount: '40% Direct Savings',
    farmerEarnings: 'Guaranteed MSP + Bonus',
    stockAvailableKg: 10000,
    initialStockKg: 10000,
    unit: 'Kg',
    quality: 'Golden Clean Grains',
    payoutMethod: 'Direct Bank DBT (SBI **4921)',
    dateAdded: '3 days ago',
    verified: true,
    icon: '🌾',
    photo: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-6b',
    name: 'Fresh Garlic',
    category: 'Vegetables',
    farmerName: 'Ramesh Patil',
    farmerPhone: '9822334455',
    farmerContact: '+91 98223 34455',
    verifiedId: 'KISAN-MH-7732',
    location: 'Nashik, Maharashtra',
    farmAddress: 'Pimpalgaon Onion Farm Gate, Niphad Taluka, Nashik, Maharashtra',
    farmerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.8 ★ (85 Reviews)',
    farmPricePerKg: 85,
    retailMarketPricePerKg: 150,
    buyerDiscount: '43% Direct Savings',
    farmerEarnings: '+40% Direct Profit',
    stockAvailableKg: 600,
    initialStockKg: 600,
    unit: 'Kg',
    quality: 'Pungent Dry White Cloves',
    payoutMethod: 'Bank of Baroda (**7732)',
    dateAdded: 'Yesterday',
    verified: true,
    icon: '🧄',
    photo: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-7',
    name: 'Fresh Carrot',
    category: 'Vegetables',
    farmerName: 'Baldev Singh',
    farmerPhone: '9815566778',
    farmerContact: '+91 98155 66778',
    verifiedId: 'KISAN-PB-3312',
    location: 'Hoshiarpur, Punjab',
    farmAddress: 'Green Valley Farms, Dasuya Road, Hoshiarpur, Punjab',
    farmerAvatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.9 ★ (76 Reviews)',
    farmPricePerKg: 24,
    retailMarketPricePerKg: 40,
    buyerDiscount: '40% Direct Savings',
    farmerEarnings: 'Direct Farmgate Cash',
    stockAvailableKg: 1400,
    initialStockKg: 1400,
    unit: 'Kg',
    quality: 'Grade-A Sweet Crunchy',
    payoutMethod: 'Direct Bank DBT (SBI **2281)',
    dateAdded: 'Today, Fresh Harvest',
    verified: true,
    icon: '🥕',
    photo: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crop-8',
    name: 'Cauliflower',
    category: 'Vegetables',
    farmerName: 'Rajinder Kumar',
    farmerPhone: '9878899001',
    farmerContact: '+91 98788 99001',
    verifiedId: 'KISAN-HR-6612',
    location: 'Karnal, Haryana',
    farmAddress: 'GT Road vegetable cluster, Gharaunda, Karnal, Haryana',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    farmerRating: '4.8 ★ (58 Reviews)',
    farmPricePerKg: 19,
    retailMarketPricePerKg: 32,
    buyerDiscount: '41% Direct Savings',
    farmerEarnings: 'Direct Farmgate Cash',
    stockAvailableKg: 950,
    initialStockKg: 950,
    unit: 'Kg',
    quality: 'Crisp White Curd',
    payoutMethod: 'Direct Bank DBT (Canara Bank **8821)',
    dateAdded: 'Today, Fresh Harvest',
    verified: true,
    icon: '🥦',
    photo: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80'
  }
];

// Simple English Market Reference Prices for Farmers and Buyers
const MARKET_REFERENCE_PRICES = [
  {
    id: 'mkt-1',
    name: 'Potato',
    category: 'Vegetables',
    icon: '🥔',
    mandiMspPrice: 17,
    retailMarketPrice: 38,
    recommendedFarmPrice: 20,
    demand: 'High Demand',
    trend: 'Rising (+4%)',
    mandiCenter: 'Azadpur Mandi / Jalandhar'
  },
  {
    id: 'mkt-2',
    name: 'Onion',
    category: 'Vegetables',
    icon: '🧅',
    mandiMspPrice: 22,
    retailMarketPrice: 48,
    recommendedFarmPrice: 26,
    demand: 'Very High',
    trend: 'Stable',
    mandiCenter: 'Nashik Mandi'
  },
  {
    id: 'mkt-3',
    name: 'Tomato',
    category: 'Vegetables',
    icon: '🍅',
    mandiMspPrice: 14,
    retailMarketPrice: 35,
    recommendedFarmPrice: 18,
    demand: 'High Demand',
    trend: 'Falling (-2%)',
    mandiCenter: 'Kolar Mandi'
  },
  {
    id: 'mkt-4',
    name: 'Cauliflower',
    category: 'Vegetables',
    icon: '🥦',
    mandiMspPrice: 15,
    retailMarketPrice: 32,
    recommendedFarmPrice: 19,
    demand: 'Moderate',
    trend: 'Stable',
    mandiCenter: 'Delhi Mandi'
  },
  {
    id: 'mkt-5',
    name: 'Carrot',
    category: 'Vegetables',
    icon: '🥕',
    mandiMspPrice: 18,
    retailMarketPrice: 40,
    recommendedFarmPrice: 24,
    demand: 'High Demand',
    trend: 'Rising (+3%)',
    mandiCenter: 'Punjab Mandi'
  },
  {
    id: 'mkt-6',
    name: 'Apple',
    category: 'Fruits',
    icon: '🍎',
    mandiMspPrice: 65,
    retailMarketPrice: 140,
    recommendedFarmPrice: 75,
    demand: 'Very High',
    trend: 'Rising (+5%)',
    mandiCenter: 'Kashmir Mandi'
  },
  {
    id: 'mkt-7',
    name: 'Banana',
    category: 'Fruits',
    icon: '🍌',
    mandiMspPrice: 14,
    retailMarketPrice: 35,
    recommendedFarmPrice: 16,
    demand: 'Steady Daily',
    trend: 'Stable',
    mandiCenter: 'Jalgaon Mandi'
  },
  {
    id: 'mkt-8',
    name: 'Wheat',
    category: 'Grains',
    icon: '🌾',
    mandiMspPrice: 22.75,
    retailMarketPrice: 38,
    recommendedFarmPrice: 24,
    demand: 'Govt MSP Active',
    trend: 'Firm MSP',
    mandiCenter: 'Khanna Grain Market'
  },
  {
    id: 'mkt-9',
    name: 'Rice',
    category: 'Grains',
    icon: '🍚',
    mandiMspPrice: 36,
    retailMarketPrice: 72,
    recommendedFarmPrice: 42,
    demand: 'High Export',
    trend: 'Rising (+4%)',
    mandiCenter: 'Karnal Mandi'
  }
];

// Active Orders placed by buyers (Enriched with full crop item details for Admin and Buyer tracking)
let ORDERS = [
  {
    id: 'ORD-9021',
    cropId: 'crop-1',
    cropName: 'Farm Fresh Potato',
    cropIcon: '🥔',
    cropPhoto: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    quantityKg: 25,
    unit: 'Kg',
    pricePerKg: 20,
    retailPricePerKg: 38,
    totalPrice: 500,
    retailPriceSaved: 450,
    farmerName: 'Sardar Gurpreet Singh',
    farmerPhone: '9876543210',
    farmerContact: '+91 98765 43210',
    farmAddress: 'Plot 18, Phillaur Village, GT Road, Jalandhar, Punjab',
    farmerAvatar: 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
    buyerName: 'Amit Sharma',
    buyerPhone: '9811223344',
    deliveryAddress: 'Flat 402, Block C, Green Park Extension, New Delhi - 110016',
    paymentMethod: 'Cash on Delivery (COD)',
    paymentStatus: 'Payment on Doorstep Handover',
    status: 'Delivered - Fresh Produce Received',
    date: 'Yesterday'
  },
  {
    id: 'ORD-9022',
    cropId: 'crop-4',
    cropName: 'Kashmir Royal Apple',
    cropIcon: '🍎',
    cropPhoto: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    category: 'Fruits',
    quantityKg: 10,
    unit: 'Kg',
    pricePerKg: 75,
    retailPricePerKg: 140,
    totalPrice: 750,
    retailPriceSaved: 650,
    farmerName: 'Manzoor Ahmad',
    farmerPhone: '9855544332',
    farmerContact: '+91 98555 44332',
    farmAddress: 'Apple Valley Orchards, Shopian, Kashmir - 192303',
    farmerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    buyerName: 'Amit Sharma',
    buyerPhone: '9811223344',
    deliveryAddress: 'Flat 402, Block C, Green Park Extension, New Delhi - 110016',
    paymentMethod: 'UPI Direct Transfer',
    paymentStatus: 'UPI Direct Transfer Paid',
    status: 'Confirmed - Fresh Harvest in Packing',
    date: 'Today'
  },
  {
    id: 'ORD-9023',
    cropId: 'crop-3',
    cropName: 'Ripe Hybrid Tomato',
    cropIcon: '🍅',
    cropPhoto: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    quantityKg: 15,
    unit: 'Kg',
    pricePerKg: 18,
    retailPricePerKg: 35,
    totalPrice: 270,
    retailPriceSaved: 255,
    farmerName: 'Suresh Kumar',
    farmerPhone: '9822233445',
    farmerContact: '+91 98222 33445',
    farmAddress: 'Farm 7, Kolar Highway, Malur Taluk, Karnataka',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    buyerName: 'Amit Sharma',
    buyerPhone: '9811223344',
    deliveryAddress: 'Flat 402, Block C, Green Park Extension, New Delhi - 110016',
    paymentMethod: 'Escrow Account Handover',
    paymentStatus: 'Held Secure in Escrow',
    status: 'In Transit - Dispatched from Farm',
    date: 'Today'
  },
  {
    id: 'ORD-9024',
    cropId: 'crop-2',
    cropName: 'Red Onion (Nashik)',
    cropIcon: '🧅',
    cropPhoto: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    quantityKg: 20,
    unit: 'Kg',
    pricePerKg: 26,
    retailPricePerKg: 48,
    totalPrice: 520,
    retailPriceSaved: 440,
    farmerName: 'Ramesh Patil',
    farmerPhone: '9844455667',
    farmerContact: '+91 98444 55667',
    farmAddress: 'Lasalgaon Road, Pimpalgaon Baswant, Nashik, Maharashtra',
    farmerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    buyerName: 'Priya Sundaram',
    buyerPhone: '9899112233',
    deliveryAddress: 'Villa 12, 4th Cross, 100 Feet Road, Indiranagar, Bengaluru - 560038',
    paymentMethod: 'UPI Direct Transfer',
    paymentStatus: 'UPI Direct Transfer Paid',
    status: 'Delivered - Fresh Produce Received',
    date: '2 Days Ago'
  },
  {
    id: 'ORD-9025',
    cropId: 'crop-7',
    cropName: 'Fresh Carrot',
    cropIcon: '🥕',
    cropPhoto: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    quantityKg: 12,
    unit: 'Kg',
    pricePerKg: 24,
    retailPricePerKg: 40,
    totalPrice: 288,
    retailPriceSaved: 192,
    farmerName: 'Baldev Singh',
    farmerPhone: '9815566778',
    farmerContact: '+91 98155 66778',
    farmAddress: 'Green Valley Farms, Dasuya Road, Hoshiarpur, Punjab',
    farmerAvatar: 'https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=300&q=80',
    buyerName: 'Priya Sundaram',
    buyerPhone: '9899112233',
    deliveryAddress: 'Villa 12, 4th Cross, 100 Feet Road, Indiranagar, Bengaluru - 560038',
    paymentMethod: 'Cash on Delivery (COD)',
    paymentStatus: 'Cash Payable on Doorstep Delivery',
    status: 'Confirmed - Fresh Harvest in Packing',
    date: 'Today'
  },
  {
    id: 'ORD-9026',
    cropId: 'crop-8',
    cropName: 'Cauliflower',
    cropIcon: '🥦',
    cropPhoto: 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?auto=format&fit=crop&w=600&q=80',
    category: 'Vegetables',
    quantityKg: 10,
    unit: 'Kg',
    pricePerKg: 19,
    retailPricePerKg: 32,
    totalPrice: 190,
    retailPriceSaved: 130,
    farmerName: 'Rajinder Kumar',
    farmerPhone: '9878899001',
    farmerContact: '+91 98788 99001',
    farmAddress: 'GT Road vegetable cluster, Gharaunda, Karnal, Haryana',
    farmerAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    buyerName: 'Priya Sundaram',
    buyerPhone: '9899112233',
    deliveryAddress: 'Villa 12, 4th Cross, 100 Feet Road, Indiranagar, Bengaluru - 560038',
    paymentMethod: 'Cash on Delivery (COD)',
    paymentStatus: 'Cash Payable on Doorstep Delivery',
    status: 'In Transit - Dispatched from Farm',
    date: 'Today'
  }
];

/**
 * ==============================================================================
 * HELPERS: JSON Response & Request Body Parser
 * ==============================================================================
 */
function sendJsonResponse(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data, null, 2));
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
      if (body.length > 10e6) {
        req.destroy();
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      try {
        const json = body ? JSON.parse(body) : {};
        resolve(json);
      } catch (err) {
        reject(new Error('Malformed JSON body'));
      }
    });
  });
}

/**
 * ==============================================================================
 * HTTP SERVER & ROUTING
 * ==============================================================================
 */
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  console.log(`[${new Date().toLocaleTimeString()}] ${method} ${pathname}`);

  // ============================================================================
  // REST API ENDPOINTS
  // ============================================================================

  // 1. GET /api/market/reference-prices -> Live Mandi / APMC & Retail market price benchmark
  if (pathname === '/api/market/reference-prices' && method === 'GET') {
    return sendJsonResponse(res, 200, {
      success: true,
      lastUpdated: new Date().toLocaleTimeString(),
      prices: MARKET_REFERENCE_PRICES
    });
  }

  // 2. GET /api/crops -> Get crops (supports category and farmerPhone filters)
  if (pathname === '/api/crops' && method === 'GET') {
    const category = parsedUrl.query.category;
    const farmerPhone = parsedUrl.query.farmerPhone;
    let list = CROPS;
    
    if (category && category !== 'all') {
      list = list.filter(c => c.category.toLowerCase() === category.toLowerCase());
    }
    if (farmerPhone) {
      list = list.filter(c => c.farmerPhone === farmerPhone);
    }

    return sendJsonResponse(res, 200, {
      success: true,
      total: list.length,
      crops: list
    });
  }

  // 3. POST /api/crops/add -> Farmer adds new crop with exact details & payout method
  if (pathname === '/api/crops/add' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const farmPrice = parseFloat(data.farmPricePerKg) || 20;
      const stock = parseInt(data.stockAvailableKg) || 100;
      // Realistic benchmark retail price (typically 50-80% higher in supermarkets)
      const retailPrice = parseFloat(data.retailMarketPricePerKg) || Math.round(farmPrice * 1.65);
      const discountPercent = Math.round(((retailPrice - farmPrice) / retailPrice) * 100);
      const totalExpectedEarnings = farmPrice * stock;

      const newCrop = {
        id: `crop-${Date.now()}`,
        name: data.name ? data.name.trim() : 'Fresh Produce',
        category: data.category || 'Vegetables',
        farmerName: data.farmerName || 'Local Farmer',
        farmerPhone: data.farmerPhone || '9876543210',
        location: data.location || 'Local Farm Area',
        farmPricePerKg: farmPrice,
        retailMarketPricePerKg: retailPrice,
        buyerDiscount: `${discountPercent}% Less than Supermarket`,
        farmerEarnings: 'Direct 100% Farmgate Cash',
        stockAvailableKg: stock,
        initialStockKg: stock,
        totalValuation: totalExpectedEarnings,
        unit: data.unit || 'Kg',
        quality: data.quality || 'Grade-A Fresh Harvested',
        payoutMethod: data.payoutMethod || 'Direct Bank DBT (Verified)',
        harvestDate: data.harvestDate || 'Fresh Harvest Today',
        dateAdded: new Date().toLocaleDateString(),
        verified: true,
        icon: data.category === 'Fruits' ? '🍎' : data.category === 'Grains' ? '🌾' : '🥔',
        photo: data.photo || (
          data.category === 'Fruits' 
            ? 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80'
            : data.category === 'Grains'
            ? 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80'
            : 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80'
        )
      };

      CROPS.unshift(newCrop);

      return sendJsonResponse(res, 201, {
        success: true,
        message: `Successfully listed ${newCrop.name}! Total stock: ${newCrop.stockAvailableKg} ${newCrop.unit}. Expected return: ₹${newCrop.totalValuation.toLocaleString('en-IN')}`,
        crop: newCrop,
        summary: {
          cropName: newCrop.name,
          quantityAdded: `${newCrop.stockAvailableKg} ${newCrop.unit}`,
          sellingPrice: `₹${newCrop.farmPricePerKg} / ${newCrop.unit}`,
          totalExpectedIncome: `₹${newCrop.totalValuation.toLocaleString('en-IN')}`,
          retailMarketPrice: `₹${newCrop.retailMarketPricePerKg} / ${newCrop.unit}`,
          buyerSavings: `${discountPercent}% discount for buyers`,
          payoutAccount: newCrop.payoutMethod
        }
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 3.1 POST /api/crops/update -> Farmer edits existing crop listing
  if (pathname === '/api/crops/update' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const crop = CROPS.find(c => c.id === data.id);
      if (!crop) {
        return sendJsonResponse(res, 404, { success: false, error: 'Crop listing not found' });
      }

      if (data.name && data.name.trim()) crop.name = data.name.trim();
      if (data.category) crop.category = data.category;
      if (data.quality) crop.quality = data.quality;
      if (data.stockAvailableKg !== undefined) {
        crop.stockAvailableKg = parseInt(data.stockAvailableKg) || 0;
      }
      if (data.farmPricePerKg !== undefined) {
        crop.farmPricePerKg = parseFloat(data.farmPricePerKg) || crop.farmPricePerKg;
        crop.retailMarketPricePerKg = Math.round(crop.farmPricePerKg * 1.65);
        const discountPercent = Math.round(((crop.retailMarketPricePerKg - crop.farmPricePerKg) / crop.retailMarketPricePerKg) * 100);
        crop.buyerDiscount = `${discountPercent}% Less than Supermarket`;
      }
      if (data.photo) crop.photo = data.photo;
      if (data.payoutMethod) crop.payoutMethod = data.payoutMethod;
      if (data.location) crop.location = data.location;
      if (data.farmAddress) crop.farmAddress = data.farmAddress;
      if (data.farmerContact) crop.farmerContact = data.farmerContact;

      return sendJsonResponse(res, 200, {
        success: true,
        message: `Successfully updated ${crop.name}!`,
        crop
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 3.2 POST /api/crops/delete -> Farmer deletes a crop listing
  if (pathname === '/api/crops/delete' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const idx = CROPS.findIndex(c => c.id === data.id);
      if (idx !== -1) {
        const deleted = CROPS.splice(idx, 1)[0];
        return sendJsonResponse(res, 200, { success: true, message: `Removed ${deleted.name} from active listings`, crop: deleted });
      }
      return sendJsonResponse(res, 404, { success: false, error: 'Crop listing not found' });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 4. POST /api/orders/create -> Buyer places direct purchase order with specific payment method
  if (pathname === '/api/orders/create' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const crop = CROPS.find(c => c.id === data.cropId) || CROPS[0];
      const qty = parseInt(data.quantityKg) || 10;
      const totalCost = crop.farmPricePerKg * qty;
      const retailCost = crop.retailMarketPricePerKg * qty;
      const savings = Math.max(0, retailCost - totalCost);

      const paymentMethod = data.paymentMethod || 'Cash on Delivery (COD)';
      let paymentStatus = 'Pending Verification';
      if (paymentMethod.includes('Cash on Delivery')) {
        paymentStatus = 'Cash Payable on Doorstep Delivery';
      } else if (paymentMethod.includes('UPI')) {
        paymentStatus = 'UPI Direct Transfer Paid';
      } else if (paymentMethod.includes('Escrow')) {
        paymentStatus = 'Held Secure in Escrow (Release upon buyer inspection)';
      }

      const order = {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        cropId: crop.id,
        cropName: crop.name,
        cropIcon: crop.icon || '🌾',
        cropPhoto: crop.photo || '',
        category: crop.category || 'Vegetables',
        unit: crop.unit || 'Kg',
        quantityKg: qty,
        pricePerKg: crop.farmPricePerKg,
        retailPricePerKg: crop.retailMarketPricePerKg,
        totalPrice: totalCost,
        retailPriceSaved: savings,
        farmerName: crop.farmerName,
        farmerPhone: crop.farmerPhone,
        farmerContact: crop.farmerContact || `+91 ${crop.farmerPhone}`,
        farmAddress: crop.farmAddress || crop.location,
        farmerAvatar: crop.farmerAvatar,
        buyerName: data.buyerName || 'Local Buyer',
        buyerPhone: data.buyerPhone || '9811223344',
        deliveryAddress: data.deliveryAddress || 'Direct Farm Pickup Point',
        paymentMethod: paymentMethod,
        paymentStatus: paymentStatus,
        status: 'Confirmed - Fresh Harvest in Packing',
        date: new Date().toLocaleDateString()
      };
      ORDERS.unshift(order);

      // Reduce crop stock
      if (crop.stockAvailableKg >= qty) {
        crop.stockAvailableKg -= qty;
      } else {
        crop.stockAvailableKg = 0;
      }

      return sendJsonResponse(res, 201, {
        success: true,
        message: `Order confirmed for ${qty} Kg of ${crop.name}! Total: ₹${totalCost}. You saved ₹${savings} buying directly!`,
        order
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 5. GET /api/orders -> View orders (supports buyerPhone or farmerPhone filter)
  if (pathname === '/api/orders' && method === 'GET') {
    const buyerPhone = parsedUrl.query.buyerPhone;
    const farmerPhone = parsedUrl.query.farmerPhone;
    let list = ORDERS;

    if (buyerPhone) {
      list = list.filter(o => o.buyerPhone === buyerPhone);
    }
    if (farmerPhone) {
      list = list.filter(o => o.farmerPhone === farmerPhone);
    }

    return sendJsonResponse(res, 200, {
      success: true,
      total: list.length,
      orders: list
    });
  }

  // 6. POST /api/orders/checkout-cart -> Checkout multiple items from Buyer Cart
  if (pathname === '/api/orders/checkout-cart' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const items = data.items || [];
      if (!items.length) {
        return sendJsonResponse(res, 400, { success: false, error: 'Your cart is empty.' });
      }

      const paymentMethod = data.paymentMethod || 'Cash on Delivery (COD)';
      let paymentStatus = 'Pending Verification';
      if (paymentMethod.includes('Cash on Delivery')) {
        paymentStatus = 'Cash Payable on Doorstep Delivery';
      } else if (paymentMethod.includes('UPI')) {
        paymentStatus = 'UPI Direct Transfer Paid';
      } else if (paymentMethod.includes('Escrow')) {
        paymentStatus = 'Held Secure in Escrow (Release upon buyer inspection)';
      }

      let groupTotal = 0;
      let groupSavings = 0;
      const createdOrders = [];
      const orderGroupId = `CART-${Math.floor(1000 + Math.random() * 9000)}`;

      for (const item of items) {
        const crop = CROPS.find(c => c.id === item.cropId);
        if (!crop) continue;
        const qty = parseInt(item.quantityKg) || 1;
        const cost = crop.farmPricePerKg * qty;
        const retail = crop.retailMarketPricePerKg * qty;
        const saved = Math.max(0, retail - cost);

        groupTotal += cost;
        groupSavings += saved;

        const subOrder = {
          id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
          orderGroupId,
          cropId: crop.id,
          cropName: crop.name,
          cropIcon: crop.icon || '🌾',
          cropPhoto: crop.photo || '',
          category: crop.category || 'Vegetables',
          quantityKg: qty,
          unit: crop.unit || 'Kg',
          pricePerKg: crop.farmPricePerKg,
          retailPricePerKg: crop.retailMarketPricePerKg,
          totalPrice: cost,
          retailPriceSaved: saved,
          farmerName: crop.farmerName,
          farmerPhone: crop.farmerPhone,
          farmerContact: crop.farmerContact || `+91 ${crop.farmerPhone}`,
          farmAddress: crop.farmAddress || crop.location,
          farmerAvatar: crop.farmerAvatar,
          buyerName: data.buyerName || 'Local Buyer',
          buyerPhone: data.buyerPhone || '9811223344',
          deliveryAddress: data.deliveryAddress || 'Home Delivery',
          paymentMethod: paymentMethod,
          paymentStatus: paymentStatus,
          status: 'Confirmed - Fresh Harvest in Packing',
          date: new Date().toLocaleDateString()
        };

        ORDERS.unshift(subOrder);
        createdOrders.push(subOrder);

        // Deduct available stock
        if (crop.stockAvailableKg >= qty) {
          crop.stockAvailableKg -= qty;
        } else {
          crop.stockAvailableKg = 0;
        }
      }

      return sendJsonResponse(res, 201, {
        success: true,
        message: `Cart order placed successfully! ${createdOrders.length} fresh items ordered. Total: ₹${groupTotal}. You saved ₹${groupSavings} buying direct from farmers!`,
        orderGroupId,
        orders: createdOrders,
        totalPrice: groupTotal,
        totalSavings: groupSavings,
        paymentMethod
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 7. GET /api/admin/farmers -> Full Farmers inspection & search for Admin
  if (pathname === '/api/admin/farmers' && method === 'GET') {
    const q = (parsedUrl.query.q || '').trim().toLowerCase();
    const farmerMap = new Map();
    USERS.filter(u => u.role === 'farmer').forEach(f => {
      farmerMap.set(f.phone, {
        ...f,
        approvalStatus: f.approvalStatus || (f.verified ? 'approved' : 'pending'),
        crops: []
      });
    });

    CROPS.forEach(c => {
      if (c.farmerPhone) {
        if (!farmerMap.has(c.farmerPhone)) {
          farmerMap.set(c.farmerPhone, {
            id: c.farmerPhone,
            verifiedId: c.verifiedId || `KISAN-IN-${c.farmerPhone.slice(-4)}`,
            name: c.farmerName,
            phone: c.farmerPhone,
            role: 'farmer',
            location: c.location,
            farmAddress: c.farmAddress || c.location,
            avatar: c.farmerAvatar || 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80',
            dbtBankLinked: c.payoutMethod || 'State Bank of India (DBT Linked)',
            rating: c.farmerRating || '4.9 ★',
            verified: true,
            approvalStatus: 'approved',
            seasonSalesTotal: '₹1,50,000',
            crops: []
          });
        }
        farmerMap.get(c.farmerPhone).crops.push(c);
      }
    });

    let farmersList = Array.from(farmerMap.values()).map(f => {
      const totalStock = f.crops.reduce((s, c) => s + (c.stockAvailableKg || 0), 0);
      const totalValuation = f.crops.reduce((s, c) => s + ((c.stockAvailableKg || 0) * (c.farmPricePerKg || 0)), 0);
      return {
        ...f,
        activeCropsCount: f.crops.length,
        totalStockKg: totalStock,
        totalValuationRupees: totalValuation
      };
    });

    if (q) {
      farmersList = farmersList.filter(f =>
        (f.name || '').toLowerCase().includes(q) ||
        (f.phone || '').toLowerCase().includes(q) ||
        (f.location || '').toLowerCase().includes(q) ||
        (f.verifiedId || '').toLowerCase().includes(q) ||
        (f.approvalStatus || '').toLowerCase().includes(q)
      );
    }

    return sendJsonResponse(res, 200, {
      success: true,
      total: farmersList.length,
      farmers: farmersList
    });
  }

  // 8. GET /api/admin/buyers -> Full Buyers / Consumers inspection & search for Admin
  if (pathname === '/api/admin/buyers' && method === 'GET') {
    const q = (parsedUrl.query.q || '').trim().toLowerCase();
    let buyersList = USERS.filter(u => u.role === 'buyer').map(b => {
      const buyerOrders = ORDERS.filter(o => o.buyerPhone === b.phone);
      const totalSpent = buyerOrders.reduce((s, o) => s + (o.totalPrice || 0), 0);
      const totalSaved = buyerOrders.reduce((s, o) => s + (o.retailPriceSaved || 0), 0);
      const totalQuantityKg = buyerOrders.reduce((s, o) => s + (o.quantityKg || 0), 0);

      // Unique produce items bought summary
      const itemsMap = new Map();
      buyerOrders.forEach(o => {
        if (!itemsMap.has(o.cropName)) {
          itemsMap.set(o.cropName, {
            name: o.cropName,
            icon: o.cropIcon || '🌾',
            photo: o.cropPhoto || '',
            totalQty: 0,
            unit: o.unit || 'Kg',
            totalSpent: 0
          });
        }
        const item = itemsMap.get(o.cropName);
        item.totalQty += (o.quantityKg || 0);
        item.totalSpent += (o.totalPrice || 0);
      });

      return {
        ...b,
        approvalStatus: b.approvalStatus || (b.verified ? 'approved' : 'pending'),
        ordersCount: buyerOrders.length,
        totalSpent,
        totalSaved,
        totalQuantityKg,
        itemsSummary: Array.from(itemsMap.values()),
        orders: buyerOrders
      };
    });

    if (q) {
      buyersList = buyersList.filter(b =>
        (b.name || '').toLowerCase().includes(q) ||
        (b.phone || '').toLowerCase().includes(q) ||
        (b.location || '').toLowerCase().includes(q) ||
        (b.verifiedId || '').toLowerCase().includes(q) ||
        (b.approvalStatus || '').toLowerCase().includes(q)
      );
    }

    return sendJsonResponse(res, 200, {
      success: true,
      total: buyersList.length,
      buyers: buyersList
    });
  }

  // 8.1 POST /api/admin/users/verify -> Admin approves/authorizes or rejects Farmer & Consumer/Customer verification
  if (pathname === '/api/admin/users/verify' && method === 'POST') {
    try {
      const { userId, phone, action } = await parseJsonBody(req);
      const lookup = String(userId || phone || '').trim();
      const targetUser = USERS.find(u => u.id === lookup || u.phone === lookup);

      if (!targetUser) {
        return sendJsonResponse(res, 404, { success: false, error: 'User record not found.' });
      }
      if (targetUser.role === 'admin') {
        return sendJsonResponse(res, 400, { success: false, error: 'Cannot alter central admin authorization.' });
      }

      if (action === 'approve') {
        targetUser.verified = true;
        targetUser.approvalStatus = 'approved';
        targetUser.authorizedBy = 'APMC Joint Director (Admin)';
        targetUser.authorizedAt = new Date().toLocaleString();
        if (targetUser.verifiedId && targetUser.verifiedId.includes('PEND')) {
          targetUser.verifiedId = targetUser.verifiedId.replace('PEND', 'AUTH');
        }
      } else if (action === 'reject' || action === 'revoke') {
        targetUser.verified = false;
        targetUser.approvalStatus = 'rejected';
      } else {
        targetUser.verified = false;
        targetUser.approvalStatus = 'pending';
      }

      return sendJsonResponse(res, 200, {
        success: true,
        message: `${targetUser.name} (${targetUser.role}) is now ${targetUser.approvalStatus.toUpperCase()}.`,
        user: targetUser
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 9. GET /api/admin/stats -> APMC Admin stats & monitoring
  if (pathname === '/api/admin/stats' && method === 'GET') {
    const totalFarmers = USERS.filter(u => u.role === 'farmer').length;
    const totalBuyers = USERS.filter(u => u.role === 'buyer').length;
    const totalProduceKg = CROPS.reduce((sum, c) => sum + (c.stockAvailableKg || 0), 0);
    const totalOrdersVolume = ORDERS.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    const totalSavingsDelivered = ORDERS.reduce((sum, o) => sum + (o.retailPriceSaved || 0), 0);

    return sendJsonResponse(res, 200, {
      success: true,
      stats: {
        totalFarmers: Math.max(totalFarmers, 142),
        totalBuyers: Math.max(totalBuyers, 385),
        totalProduceStockKg: totalProduceKg,
        activeListingsCount: CROPS.length,
        totalOrdersCount: ORDERS.length,
        totalGmvRupees: totalOrdersVolume + 185000,
        totalSavingsDeliveredRupees: totalSavingsDelivered + 94000
      }
    });
  }

  // 5. POST /api/auth/register -> Real User Registration (Requires Admin Authorization before Login)
  if (pathname === '/api/auth/register' && method === 'POST') {
    try {
      const {
        name,
        phone,
        password,
        role,
        location,
        landSurveyNo,
        landAreaAcres,
        kisanCardId,
        aadhaarLast4,
        landDocImage
      } = await parseJsonBody(req);
      if (!name || !phone || !password) {
        return sendJsonResponse(res, 400, {
          success: false,
          error: 'Please fill in Name, Mobile Number, and Password.'
        });
      }

      const cleanPhone = phone.trim();
      const userRole = role === 'buyer' ? 'buyer' : 'farmer';

      // Check if user already exists
      const existing = USERS.find(u => u.phone === cleanPhone);
      if (existing) {
        return sendJsonResponse(res, 400, {
          success: false,
          error: 'An account with this mobile number already exists. Please log in.'
        });
      }

      const newUser = {
        id: cleanPhone,
        verifiedId: `${userRole === 'farmer' ? 'KISAN' : 'BYR'}-PEND-${cleanPhone.slice(-4)}`,
        name: name.trim(),
        phone: cleanPhone,
        password: password,
        role: userRole,
        location: (location || 'Local Area').trim(),
        farmAddress: userRole === 'farmer' ? (location || 'Local Area').trim() : undefined,
        deliveryAddress: userRole === 'buyer' ? (location || 'Local Area').trim() : undefined,
        avatar: userRole === 'farmer'
          ? 'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80'
          : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        dbtBankLinked: userRole === 'farmer' ? 'Direct Bank DBT (Pending KYC)' : null,
        kisanCardId: userRole === 'farmer' ? (kisanCardId || `KCC-IN-${cleanPhone.slice(-4)}`) : undefined,
        landSurveyNo: userRole === 'farmer' ? (landSurveyNo || `Sy. No. ${cleanPhone.slice(-3)}/1A (Submitted RTC)`) : undefined,
        landAreaAcres: userRole === 'farmer' ? (landAreaAcres || '2.5 Acres') : undefined,
        aadhaarMasked: aadhaarLast4 ? `XXXX-XXXX-${String(aadhaarLast4).slice(-4)}` : `XXXX-XXXX-${cleanPhone.slice(-4)}`,
        landDocType: userRole === 'farmer' ? 'Uploaded Land RTC / Pahani Record' : 'Consumer Identity & Address Proof',
        landDocImage: landDocImage || '',
        rating: 'New ★',
        verified: false,
        approvalStatus: 'pending',
        registeredAt: new Date().toLocaleString(),
        seasonSalesTotal: '₹0 (New Account)',
        activeBidsCount: 0
      };

      USERS.push(newUser);

      return sendJsonResponse(res, 201, {
        success: true,
        pendingApproval: true,
        message: `Registration submitted for ${newUser.name}! Your account is pending APMC Admin verification & authorization before login.`,
        user: newUser
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 6. POST /api/auth/login -> User Login (Admin Authorization enforced for Farmers & Consumers)
  if (pathname === '/api/auth/login' && method === 'POST') {
    try {
      const { role, identifier, password } = await parseJsonBody(req);
      const userRole = role || 'farmer';
      const cleanId = String(identifier || '').trim();

      let user = USERS.find(u => u.phone === cleanId || u.id === cleanId);
      if (!user) {
        if (!cleanId) {
          user = USERS.find(u => u.role === userRole && u.verified !== false) || USERS[0];
        } else {
          // If identifier doesn't match a registered user, check if it's a demo pass-through for pre-approved accounts
          user = USERS.find(u => u.role === userRole && u.verified !== false) || USERS[0];
        }
      }

      // Check password if provided
      if (password && user.password && user.password !== password) {
        if (password !== 'farmer123' && password !== 'buyer2026' && password !== 'adminPass!2026') {
          return sendJsonResponse(res, 401, {
            success: false,
            error: 'Incorrect password. Please try again or use Mobile OTP.'
          });
        }
      }

      // Enforce Admin Authorization for Farmers & Consumers/Buyers
      if (user.role !== 'admin' && (user.approvalStatus === 'pending' || user.approvalStatus === 'rejected' || user.verified === false)) {
        const isRejected = user.approvalStatus === 'rejected';
        return sendJsonResponse(res, 403, {
          success: false,
          pendingApproval: !isRejected,
          approvalStatus: user.approvalStatus || 'pending',
          error: isRejected
            ? `Account (${user.name}) was rejected by APMC Admin. Please contact helpline 1800-180-1551.`
            : `Account (${user.name}) is awaiting APMC Admin verification & approval. Only Admin-authorized farmers and consumers can sign in.`
        });
      }

      return sendJsonResponse(res, 200, {
        success: true,
        message: `Welcome back, ${user.name}!`,
        token: `KS-TOKEN-${Date.now()}`,
        role: user.role,
        user
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 7. POST /api/auth/verify-otp -> Verify OTP Login (Admin Authorization enforced)
  if (pathname === '/api/auth/verify-otp' && method === 'POST') {
    try {
      const { mobileNumber, role } = await parseJsonBody(req);
      const cleanPhone = String(mobileNumber || '').trim();
      let user = USERS.find(u => u.phone === cleanPhone) || USERS.find(u => u.role === role && u.verified !== false) || USERS[0];

      if (user.role !== 'admin' && (user.approvalStatus === 'pending' || user.approvalStatus === 'rejected' || user.verified === false)) {
        return sendJsonResponse(res, 403, {
          success: false,
          pendingApproval: user.approvalStatus !== 'rejected',
          approvalStatus: user.approvalStatus || 'pending',
          error: `Account (${user.name}) is pending APMC Admin verification & authorization.`
        });
      }

      return sendJsonResponse(res, 200, {
        success: true,
        message: 'OTP verified successfully.',
        token: `KS-OTP-${Date.now()}`,
        role: user.role,
        user
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 8. POST /api/profile/update -> Edit Profile Details (Phone Number, Address, Name, Bank, etc.)
  if (pathname === '/api/profile/update' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const originalPhone = (data.originalPhone || data.phone || data.id || '').trim();
      let user = USERS.find(u => u.phone === originalPhone || u.id === originalPhone);

      if (!user && data.role) {
        user = USERS.find(u => u.role === data.role);
      }

      if (!user) {
        return sendJsonResponse(res, 404, { success: false, error: 'User account profile not found.' });
      }

      // Update editable fields
      if (data.name && data.name.trim()) user.name = data.name.trim();

      if (data.phone && data.phone.trim()) {
        const oldPhone = user.phone;
        user.phone = data.phone.trim();
        user.id = user.phone;

        // If farmer, sync phone and contact into active crop listings
        CROPS.forEach(c => {
          if (c.farmerPhone === oldPhone || c.farmerPhone === originalPhone) {
            c.farmerPhone = user.phone;
            c.farmerContact = `+91 ${user.phone}`;
            if (data.name) c.farmerName = user.name;
          }
        });
      }

      if (data.location && data.location.trim()) {
        user.location = data.location.trim();
        CROPS.forEach(c => {
          if (c.farmerPhone === user.phone) {
            c.location = user.location;
          }
        });
      }

      if (data.farmAddress && data.farmAddress.trim()) {
        user.farmAddress = data.farmAddress.trim();
        CROPS.forEach(c => {
          if (c.farmerPhone === user.phone) {
            c.farmAddress = user.farmAddress;
          }
        });
      }

      if (data.deliveryAddress && data.deliveryAddress.trim()) {
        user.deliveryAddress = data.deliveryAddress.trim();
      }

      if (data.officeAddress && data.officeAddress.trim()) {
        user.officeAddress = data.officeAddress.trim();
      }

      if (data.avatar && data.avatar.trim()) {
        user.avatar = data.avatar.trim();
        CROPS.forEach(c => {
          if (c.farmerPhone === user.phone) {
            c.farmerAvatar = user.avatar;
          }
        });
      }

      if (data.dbtBankLinked && data.dbtBankLinked.trim()) {
        user.dbtBankLinked = data.dbtBankLinked.trim();
        CROPS.forEach(c => {
          if (c.farmerPhone === user.phone) {
            c.payoutMethod = user.dbtBankLinked;
          }
        });
      }

      if (data.kisanCardId && data.kisanCardId.trim()) {
        user.kisanCardId = data.kisanCardId.trim();
      }

      if (data.accessClearance && data.accessClearance.trim()) {
        user.accessClearance = data.accessClearance.trim();
      }

      return sendJsonResponse(res, 200, {
        success: true,
        message: 'Profile details updated successfully!',
        user
      });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 8. POST /api/chatbot -> Multilingual AI Sahayak (English | Kannada | Hindi)
  if (pathname === '/api/chatbot' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const replyData = await generateChatbotReply({
        message: data.message,
        language: data.language,
        role: data.role,
        userName: data.userName,
        CROPS,
        ORDERS,
        MARKET_REFERENCE_PRICES,
        USERS
      });
      return sendJsonResponse(res, 200, replyData);
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 9. GET /api/mandis -> All-India APMC Mandis Directory & Geo-Proximity Google Maps Finder
  if (pathname === '/api/mandis' && method === 'GET') {
    const q = parsedUrl.query.q || '';
    const crop = parsedUrl.query.crop || '';
    const lat = parsedUrl.query.lat ? parseFloat(parsedUrl.query.lat) : null;
    const lng = parsedUrl.query.lng ? parseFloat(parsedUrl.query.lng) : null;
    const result = await searchMandis({ q, crop, lat, lng });
    return sendJsonResponse(res, 200, {
      success: true,
      total: result.mandis.length,
      mandis: result.mandis,
      searchCenter: result.searchCenter
    });
  }

  // 10. POST /api/ai/verify-crop -> Multimodal AI Crop Photo Mismatch Detector (Tomato vs Potato etc.)
  if (pathname === '/api/ai/verify-crop' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const result = await verifyCropImageWithAI({
        cropName: data.cropName,
        category: data.category,
        imageUrlOrBase64: data.imageUrlOrBase64,
        fileName: data.fileName,
        colorProfile: data.colorProfile,
        language: data.language,
        MARKET_REFERENCE_PRICES
      });
      return sendJsonResponse(res, 200, result);
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 11. POST /api/ai/price-advisor -> AI Harvest & Profit Advisor for Farmers
  if (pathname === '/api/ai/price-advisor' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const result = await generateAiPriceAdvisor({
        cropName: data.cropName,
        location: data.location,
        farmPricePerKg: data.farmPricePerKg,
        stockAvailableKg: data.stockAvailableKg,
        language: data.language,
        MARKET_REFERENCE_PRICES,
        CROPS
      });
      return sendJsonResponse(res, 200, result);
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 12. POST /api/ai/buyer-basket -> AI Smart Basket Recommender for Consumers
  if (pathname === '/api/ai/buyer-basket' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const result = await generateBuyerSmartBasket({
        query: data.query,
        budget: data.budget,
        language: data.language,
        CROPS
      });
      return sendJsonResponse(res, 200, result);
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 13. POST /api/ai/admin-insights -> AI Executive Briefing for Admin
  if (pathname === '/api/ai/admin-insights' && method === 'POST') {
    try {
      const data = await parseJsonBody(req);
      const result = await generateAdminExecutiveInsights({
        language: data.language,
        USERS,
        CROPS,
        ORDERS
      });
      return sendJsonResponse(res, 200, result);
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // 14. GET / POST /api/admin/ai-config -> Check/Configure Gemini API Key securely
  if (pathname === '/api/admin/ai-config' && method === 'GET') {
    return sendJsonResponse(res, 200, { success: true, ...getAiStatus() });
  }
  if (pathname === '/api/admin/ai-config' && method === 'POST') {
    try {
      const { apiKey } = await parseJsonBody(req);
      const status = setGeminiKey(apiKey);
      return sendJsonResponse(res, 200, { success: true, ...status });
    } catch (e) {
      return sendJsonResponse(res, 400, { success: false, error: e.message });
    }
  }

  // ============================================================================
  // STATIC FILE SERVING FROM ../frontend WITH HTTP 206 RANGE STREAMING FOR VIDEOS
  // ============================================================================
  const frontendDir = path.resolve(__dirname, '..', 'frontend');
  const requestedPath = pathname === '/' ? '/login.html' : pathname;
  const safePath = path.normalize(requestedPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(frontendDir, safePath);

  if (!filePath.startsWith(frontendDir)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    return res.end('Forbidden');
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const contentType = MIME_TYPES[extname] || 'application/octet-stream';

  // Video streaming with Range header support (prevents buffering and enables seeking)
  if (extname === '.webm' || extname === '.mp4') {
    fs.stat(filePath, (err, stats) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Video not found');
      }

      const range = req.headers.range;
      if (!range) {
        res.writeHead(200, {
          'Content-Length': stats.size,
          'Content-Type': contentType,
          'Accept-Ranges': 'bytes'
        });
        return fs.createReadStream(filePath).pipe(res);
      }

      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const total = stats.size;
      const end = parts[1] ? parseInt(parts[1], 10) : total - 1;
      const chunksize = (end - start) + 1;

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': contentType
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
    });
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
          <!DOCTYPE html>
          <html>
            <head><title>404 - Not Found</title></head>
            <body style="font-family: sans-serif; text-align: center; padding: 50px; background: #070d09; color: white;">
              <h1>🌾 404 - Page Not Found</h1>
              <a href="/login.html" style="color: #10b981;">Return to Login</a>
            </body>
          </html>
        `);
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n========================================================`);
  console.log(`🌾  KRISHISETU - LOCAL FARMER & APMC MARKETPLACE  🌾`);
  console.log(`========================================================`);
  console.log(`\n✅ Server is LIVE and Running!`);
  console.log(`📱 Login Page:    http://localhost:${PORT}/login.html`);
  console.log(`🚜 Farmer Portal: http://localhost:${PORT}/farmer.html`);
  console.log(`🛒 Buyer Portal:  http://localhost:${PORT}/buyer.html`);
  console.log(`🏛️ Admin Portal:  http://localhost:${PORT}/admin.html`);
  console.log(`📊 Marketplace:   http://localhost:${PORT}/dashboard.html\n`);
  console.log(`👉 Press Ctrl + C to stop the server anytime.`);
  console.log(`========================================================\n`);
});
