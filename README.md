# SecurePay Solutions 💳🛡️

SecurePay Solutions is an AI-driven, highly secure fintech platform built for individuals and small businesses. It combines robust cybersecurity with modern financial management tools, peer-to-peer payments, utility bill payments, multi-currency support, business invoicing & payroll, real-time threat monitoring, and a developer API integration portal.

---

## 🚀 Key Features

### 1. 📱 Secure Mobile Wallet & P2P Payments
- **Wallet Operations**: Instant deposit, withdrawal, and balance tracking.
- **P2P Payments**: Instant peer-to-peer transfers with recipient search and STK Push support.
- **Multi-Currency Support**: Switch between **KES**, **USD**, **EUR**, and **GBP** wallets with real-time FX rate conversion.

### 2. ⚡ Utility & Bill Payments (`/frontend/pages/bills.html`)
- **Electricity (KPLC)**: Prepaid token purchases & postpaid bill settlements with instant token reference generation.
- **Internet & Fibre**: Pay Safaricom Home Fibre, Zuku, and Faiba JTL.
- **Merchant Paybills & Tills**: Direct merchant payments via Paybill numbers and Buy Goods Till numbers.
- **Airtime & Data**: Instant mobile recharge across Safaricom, Airtel, and Telkom networks.

### 3. 🤖 AI-Powered Financial Insights (`/frontend/pages/ai-insights.html`)
- **Spending Analysis**: Category breakdown and high-spending anomaly alerts.
- **AI Budget Recommendations**: Dynamic budget threshold optimization based on income & recurring bills.
- **Automated Savings Engine**: Custom auto-save rules (transaction round-ups to nearest KES 100, payday salary percentages).

### 4. 🏢 Business Financial Suite (`/frontend/pages/business.html`)
- **Digital Invoicing**: Create professional invoices, track status (Paid/Pending/Overdue), and send payment links.
- **Instant Payroll Processing**: Manage employee rosters, calculate bulk salary payouts with tax deductions, and execute instant payouts.
- **Accounting Software Export**: One-click export to **QuickBooks** and **Xero** compatible CSV and JSON formats.

### 5. 🛡️ Cybersecurity Layer (`/frontend/pages/security-center.html`)
- **Real-Time Threat Monitoring**: Live security audit log stream tracking IP addresses, login locations, and risk scores.
- **AI Fraud Detection**: Anomalous pattern flagging and high-risk transaction alerts.
- **End-to-End Encryption**: Payload signing with cryptographic hashes (`AES-256-GCM` & SHA-256 signature verification).
- **Biometric Authentication**: WebAuthn, Touch ID, and Face ID verification prompts for high-value transfers and payouts.

### 6. 🔌 Developer API Portal (`/frontend/pages/developer-api.html`)
- **API Key Management**: Generate Live and Test API keys, set scope permissions, and perform secret key rotation.
- **Interactive API Sandbox**: REST endpoint runner for testing payments, invoices, and webhook responses.
- **Checkout Widget Generator**: Copy-and-paste JavaScript/HTML snippet for e-commerce stores and POS systems.

---

## 🛠️ Technology Stack

- **Frontend**: HTML5, Vanilla CSS3 (Custom Design Tokens), Vanilla JavaScript (ES6+)
- **Backend & Serverless API**: Node.js Vercel Serverless Functions (`/api`), Firebase Admin SDK (`lib/firebaseAdmin.js`)
- **Database & Hosting**: Firebase Firestore Database (`firestore.rules`), Firebase Hosting (`firebase.json`)
- **Payment Gateway**: Safaricom Daraja M-PESA STK Push API (`lib/daraja.js`)

---

## 📂 Project Architecture

```
SecurePay/
├── index.html                   # Login Page
├── firebase.json                # Firebase Hosting & Firestore rules configuration
├── firestore.rules              # Firestore Security & Role Access Rules
├── .firebaserc                  # Firebase Project Mapping (securepay-fintech)
├── api/                         # Vercel Serverless Functions
│   ├── bills/pay.js             # POST /api/bills/pay -> Bill payments
│   ├── business/invoices.js     # GET/POST /api/business/invoices -> Digital Invoices
│   ├── security/threats.js      # GET /api/security/threats -> Threat Audit Logs
│   ├── transactions/send.js     # POST /api/transactions/send -> Daraja STK Push
│   └── mpesa/callback.js        # POST /api/mpesa/callback -> Safaricom Callback
├── lib/
│   ├── firebaseAdmin.js          # Firebase Admin SDK Server-Side Init
│   └── daraja.js                 # Safaricom Daraja OAuth & STK Helper
├── frontend/
│   ├── css/                      # Design Tokens, Components, App Shell & Layouts
│   ├── js/
│   │   ├── firebase-config.js   # Client-Side Firebase SDK & Firestore Sync Provider
│   │   ├── api.js               # Central HTTP API Layer
│   │   ├── ai-engine.js         # AI Insights & Savings Rules Engine
│   │   ├── business-engine.js   # Invoicing, Payroll & Accounting Export Engine
│   │   ├── security-engine.js   # Threat Stream, Biometric Modal & Payload Signing
│   │   ├── developer-engine.js  # API Keys, Endpoint Runner & POS Widget
│   │   ├── app-shell.js         # Shared Navigation & Sidebar Component
│   │   └── ui.js                # UI Modals & Toast Notification System
│   └── pages/
│       ├── dashboard.html       # Overview & Quick Actions
│       ├── send-money.html      # P2P Transfers
│       ├── bills.html           # Utility, Internet, Paybill & Airtime
│       ├── cards.html           # Virtual Cards & Multi-Currency Wallets
│       ├── ai-insights.html     # AI Insights & Smart Savings Rules
│       ├── business.html        # Invoicing, Bulk Payroll & QuickBooks/Xero Export
│       ├── security-center.html # Threat Monitor, Fraud Alerts & Biometric Test
│       ├── developer-api.html   # Developer API Keys & POS Integration Snippets
│       ├── transactions.html    # Full Transaction Ledger
│       ├── profile.html         # User Profile & KYC Status
│       └── settings.html        # 2FA & Security Preferences
```

---

## ⚡ Firebase Deployment

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```
2. **Login to Firebase**:
   ```bash
   firebase login
   ```
3. **Deploy Database Rules & Hosting**:
   ```bash
   firebase deploy
   ```

---

## 👤 Author

**Antony Arunga** — Full Stack Developer & AI Engineer  
[GitHub](https://github.com/antonyarunga8-hub) · [LinkedIn](https://linkedin.com/in/antony-arunga-b1935138a)
