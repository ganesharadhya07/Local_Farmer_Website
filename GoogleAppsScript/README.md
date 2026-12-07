# 🌾 KrishiSetu - Google Apps Script (Sheets Database Backend)

This folder contains the complete **Google Apps Script backend** that links your **Local Farmer Website** to **Google Sheets** for cloud persistence, live orders, produce listings, and user authentication.

---

## 📁 Files Included

1. **`Code.gs`** - The full Google Apps Script backend code containing:
   - `setupDatabaseSheets()` - Automatically creates and styles the **Crops**, **Orders**, and **Users** tables with sample data.
   - `doGet(e)` - Returns crops, live orders, and APMC market prices via JSON.
   - `doPost(e)` - Handles adding new crops, placing buyer orders, deducting inventory stock, and authenticating logins.
2. **`appsscript.json`** - Apps Script manifest configuration (Timezone: `Asia/Kolkata`, WebApp access: `ANYONE`).

---

## 🚀 How to Set Up in Google Sheets (Step-by-Step)

### Step 1: Create Your Google Sheet
1. Open [Google Sheets](https://sheets.google.com).
2. Create a new blank spreadsheet.
3. Rename it to **`KrishiSetu_Database`**.

### Step 2: Open Apps Script Editor
1. In your Google Sheet, click **Extensions** > **Apps Script** from the top menu.
2. Delete any existing template code in the editor.
3. Copy the code from [`Code.gs`](./Code.gs) and paste it into the editor.

### Step 3: Initialize the Database Tables
1. At the top of the Apps Script editor, select the function **`setupDatabaseSheets`** from the dropdown.
2. Click **Run**.
3. Authorize Google permissions when prompted.
4. Switch back to your Google Sheet — you will see **Crops**, **Orders**, and **Users** sheets created automatically with styled headers and sample records!

### Step 4: Deploy as a Web App API
1. In Apps Script, click **Deploy** > **New Deployment** (top right blue button).
2. Click the gear icon (⚙️) next to "Select type" and choose **Web app**.
3. Configure the settings:
   - **Description:** `KrishiSetu Live API`
   - **Execute as:** `Me (your-email@gmail.com)`
   - **Who has access:** `Anyone`
4. Click **Deploy**.
5. Copy the generated **Web App URL** (e.g. `https://script.google.com/macros/s/AKfycb.../exec`).

---

## 🔗 Connecting to your Local Farmer Web App
In your frontend HTML files (`farmer.html`, `buyer.html`, `login.html`), you can make direct fetch calls to this URL:

```javascript
const GOOGLE_SCRIPT_URL = "YOUR_COPIED_WEB_APP_URL";

// Example: Fetch all listed crops from Google Sheets
fetch(`${GOOGLE_SCRIPT_URL}?action=getCrops`)
  .then(res => res.json())
  .then(data => console.log(data.crops));
```
