/**
 * ============================================================================
 * KRISHISETU - LOCAL FARMER & APMC MARKETPLACE
 * GOOGLE APPS SCRIPT BACKEND (SHEETS DATABASE & WEB APP API)
 * ============================================================================
 * 
 * This script connects your Local Farmer website to Google Sheets:
 *  - Crops Database (Listings, Prices, Quantities, Farmer Details)
 *  - Orders & Sales Records (Buyer Info, Order ID, Amount, Payment Status)
 *  - User Authentication (Farmers, Buyers, APMC Admins)
 *  - Live Market Rates (APMC Mandi MSP / Reference Prices)
 *
 * HOW TO DEPLOY:
 * 1. Open Google Sheets (https://sheets.google.com) -> Create a new sheet named "KrishiSetu_Database".
 * 2. Click "Extensions" > "Apps Script".
 * 3. Delete any default code and paste this entire file (Code.gs).
 * 4. Click "Deploy" > "New Deployment" > Select type: "Web App".
 * 5. Configuration:
 *    - Description: "KrishiSetu Web API"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Click "Deploy", authorize permissions, and copy the Web App URL.
 */

// Initialize all required sheets with headers if they don't exist
function setupDatabaseSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // 1. CROPS SHEET
  let cropsSheet = ss.getSheetByName('Crops');
  if (!cropsSheet) {
    cropsSheet = ss.insertSheet('Crops');
    cropsSheet.appendRow([
      'Crop ID', 'Name', 'Category', 'Farmer Name', 'Farmer Phone',
      'Location', 'Farm Address', 'Price Per Kg (₹)', 'Market Price (₹)',
      'Stock Available (Kg)', 'Unit', 'Quality', 'Date Added', 'Status'
    ]);
    cropsSheet.getRange(1, 1, 1, 14).setFontWeight('bold').setBackground('#10b981').setFontColor('#ffffff');
    // Sample Crop Row
    cropsSheet.appendRow([
      'crop-1', 'Fresh Potato', 'Vegetables', 'Gurpreet Singh', '9876543210',
      'Jalandhar, Punjab', 'Plot 18, Phillaur Village, GT Road, Jalandhar', 20, 38,
      2465, 'Kg', 'Grade-A Fresh Harvested', new Date().toLocaleDateString(), 'Active'
    ]);
  }

  // 2. ORDERS SHEET
  let ordersSheet = ss.getSheetByName('Orders');
  if (!ordersSheet) {
    ordersSheet = ss.insertSheet('Orders');
    ordersSheet.appendRow([
      'Order ID', 'Date & Time', 'Crop Name', 'Quantity (Kg)', 'Total Price (₹)',
      'Farmer Name', 'Farmer Phone', 'Buyer Name', 'Buyer Phone',
      'Delivery Address', 'Payment Method', 'Payment Status'
    ]);
    ordersSheet.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#38bdf8').setFontColor('#ffffff');
    // Sample Order Row
    ordersSheet.appendRow([
      'ORD-7821', new Date().toLocaleString(), 'Tomato', 15, 270,
      'Gurpreet Singh', '9876543210', 'Amit Sharma', '+91 98112 23344',
      'Sector 14, Urban Estate, Jalandhar (Direct Farm Pickup)', 'UPI Handover', 'Payment Confirmed'
    ]);
  }

  // 3. USERS SHEET
  let usersSheet = ss.getSheetByName('Users');
  if (!usersSheet) {
    usersSheet = ss.insertSheet('Users');
    usersSheet.appendRow([
      'User ID', 'Name', 'Phone', 'Role', 'Password', 'Location', 'Address', 'Kisan/Verified ID'
    ]);
    usersSheet.getRange(1, 1, 1, 8).setFontWeight('bold').setBackground('#fbbf24').setFontColor('#000000');
    // Sample Users
    usersSheet.appendRow(['9876543210', 'Gurpreet Singh', '9876543210', 'farmer', 'kisan2026', 'Jalandhar, Punjab', 'Plot 18, Phillaur Village', 'KISAN-PB-4921']);
    usersSheet.appendRow(['9811223344', 'Amit Sharma', '9811223344', 'buyer', 'buyer2026', 'Jalandhar, Punjab', 'Sector 14, Urban Estate', 'BYR-PB-1042']);
    usersSheet.appendRow(['apmc.admin@nic.in', 'Dr. V. K. Sharma', '18001801551', 'admin', 'adminPass!2026', 'New Delhi', 'Krishi Bhawan', 'APMC-GOV-001']);
  }

  return 'Database sheets setup successfully!';
}

/**
 * Handle HTTP GET Requests from Local Farmer App
 * Example queries:
 *   ?action=getCrops
 *   ?action=getOrders
 *   ?action=getMarketPrices
 */
function doGet(e) {
  try {
    const action = e.parameter.action || 'getCrops';
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'getCrops') {
      const sheet = ss.getSheetByName('Crops');
      const data = sheet.getDataRange().getValues();
      const headers = data[0];
      const rows = data.slice(1);
      const crops = rows.map(r => ({
        id: r[0],
        name: r[1],
        category: r[2],
        farmerName: r[3],
        farmerPhone: String(r[4]),
        location: r[5],
        farmAddress: r[6],
        farmPricePerKg: Number(r[7]),
        retailMarketPricePerKg: Number(r[8]),
        stockAvailableKg: Number(r[9]),
        unit: r[10] || 'Kg',
        quality: r[11],
        dateAdded: r[12],
        status: r[13]
      }));
      return createJsonResponse({ success: true, crops: crops });
    }

    if (action === 'getOrders') {
      const sheet = ss.getSheetByName('Orders');
      const data = sheet.getDataRange().getValues();
      const rows = data.slice(1);
      const orders = rows.map(r => ({
        id: r[0],
        date: r[1],
        cropName: r[2],
        quantityKg: Number(r[3]),
        totalPrice: Number(r[4]),
        farmerName: r[5],
        farmerPhone: String(r[6]),
        buyerName: r[7],
        buyerPhone: String(r[8]),
        deliveryAddress: r[9],
        paymentMethod: r[10],
        paymentStatus: r[11]
      }));
      return createJsonResponse({ success: true, orders: orders });
    }

    if (action === 'getMarketPrices') {
      const prices = [
        { crop: 'Wheat (Gehun)', mandi: 'Punjab Mandi', msp: 2275, marketRate: 2450, trend: 'up' },
        { crop: 'Tomato (Tamatar)', mandi: 'Nashik APMC', msp: 15, marketRate: 28, trend: 'up' },
        { crop: 'Potato (Aloo)', mandi: 'Jalandhar Mandi', msp: 14, marketRate: 20, trend: 'stable' },
        { crop: 'Onion (Pyaz)', mandi: 'Lasalgaon Mandi', msp: 18, marketRate: 26, trend: 'down' }
      ];
      return createJsonResponse({ success: true, marketPrices: prices });
    }

    return createJsonResponse({ success: false, message: 'Invalid action parameter' });
  } catch (err) {
    return createJsonResponse({ success: false, error: err.toString() });
  }
}

/**
 * Handle HTTP POST Requests from Local Farmer App
 * Actions:
 *   - addCrop (Farmer listing a new crop)
 *   - placeOrder (Buyer ordering produce)
 *   - login (User authentication)
 */
function doPost(e) {
  try {
    const postData = JSON.parse(e.postData.contents);
    const action = postData.action;
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    // 1. ADD NEW CROP LISTING
    if (action === 'addCrop') {
      const sheet = ss.getSheetByName('Crops');
      const newCropId = 'crop-' + new Date().getTime();
      sheet.appendRow([
        newCropId,
        postData.name || 'Produce',
        postData.category || 'Vegetables',
        postData.farmerName || 'Registered Farmer',
        postData.farmerPhone || '',
        postData.location || '',
        postData.farmAddress || '',
        Number(postData.farmPricePerKg) || 0,
        Number(postData.retailMarketPricePerKg) || 0,
        Number(postData.stockAvailableKg) || 0,
        postData.unit || 'Kg',
        postData.quality || 'Grade-A Fresh',
        new Date().toLocaleDateString(),
        'Active'
      ]);
      return createJsonResponse({ success: true, message: 'Crop listed successfully in Google Sheets!', cropId: newCropId });
    }

    // 2. PLACE ORDER
    if (action === 'placeOrder') {
      const sheet = ss.getSheetByName('Orders');
      const orderId = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
      sheet.appendRow([
        orderId,
        new Date().toLocaleString(),
        postData.cropName || '',
        Number(postData.quantityKg) || 0,
        Number(postData.totalPrice) || 0,
        postData.farmerName || '',
        postData.farmerPhone || '',
        postData.buyerName || '',
        postData.buyerPhone || '',
        postData.deliveryAddress || '',
        postData.paymentMethod || 'UPI Handover',
        'Payment Confirmed'
      ]);

      // Deduct stock from Crops sheet if matching crop found
      const cropsSheet = ss.getSheetByName('Crops');
      const cropsData = cropsSheet.getDataRange().getValues();
      for (let i = 1; i < cropsData.length; i++) {
        if (cropsData[i][1].toString().toLowerCase() === (postData.cropName || '').toString().toLowerCase()) {
          const currentStock = Number(cropsData[i][9]) || 0;
          const newStock = Math.max(0, currentStock - (Number(postData.quantityKg) || 0));
          cropsSheet.getRange(i + 1, 10).setValue(newStock);
          break;
        }
      }

      return createJsonResponse({ success: true, message: 'Order created and saved in Google Sheets!', orderId: orderId });
    }

    // 3. USER LOGIN VERIFICATION
    if (action === 'login') {
      const sheet = ss.getSheetByName('Users');
      const data = sheet.getDataRange().getValues();
      const phoneOrEmail = String(postData.phoneOrEmail || '').trim();
      const password = String(postData.password || '').trim();

      for (let i = 1; i < data.length; i++) {
        const row = data[i];
        if ((String(row[0]) === phoneOrEmail || String(row[2]) === phoneOrEmail) && String(row[4]) === password) {
          return createJsonResponse({
            success: true,
            user: {
              id: row[0],
              name: row[1],
              phone: String(row[2]),
              role: row[3],
              location: row[5],
              address: row[6],
              verifiedId: row[7]
            }
          });
        }
      }
      return createJsonResponse({ success: false, message: 'Invalid phone/email or password.' });
    }

    return createJsonResponse({ success: false, message: 'Unknown POST action: ' + action });
  } catch (err) {
    return createJsonResponse({ success: false, error: err.toString() });
  }
}

// Utility: Format and send JSON response with CORS enabled
function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
