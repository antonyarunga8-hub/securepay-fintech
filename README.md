# SecurePay Solutions 💳🛡️

SecurePay Solutions is an AI-driven, highly secure fintech platform built for individuals and small businesses. It combines robust cybersecurity with modern financial management tools, peer-to-peer payments, utility bill payments, multi-currency support, business invoicing & payroll, real-time threat monitoring, a developer API integration portal, and a **Flutter Cross-Platform Mobile Application (Android & iOS)**.

---

## 📱 Flutter Mobile App (Android & iOS)

The mobile application is located in the `mobile_app/` directory and supports both Android and iOS devices.

### Features Included in Mobile App:
- 🔐 **Mobile Auth**: Secure login, registration, and biometric authentication (Touch ID / Face ID).
- 💰 **Wallet & Multi-Currency**: Wallet balance overview with KES, USD, EUR, and GBP currency switcher.
- ⚡ **Bill Payments**: KPLC electricity tokens, Safaricom Home Fibre, Paybill/Till merchant payments, and Airtime.
- 💳 **Virtual Cards**: Manage virtual Visa & Mastercard debit cards.
- 🤖 **AI Financial Advisor**: Personalized spending insights, budget progress, and automated savings rules.
- 🏢 **Business Suite**: Invoice generator, bulk employee payroll disburser, and QuickBooks/Xero CSV exporter.
- 🛡️ **Cybersecurity Shield**: Real-time security audit log stream, risk scoring, and E2E cryptographic payload signing.
- 🔌 **Developer API**: Key manager, interactive REST sandbox runner, and POS checkout widget generator.

### Mobile Build Commands:
```bash
cd mobile_app

# Install dependencies
flutter pub get

# Run on connected Android / iOS device or emulator
flutter run

# Build Android APK / App Bundle
flutter build apk --release
flutter build appbundle --release

# Build iOS App (macOS required)
flutter build ios --release
```

---

## 🌐 Web App & Firebase Hosting

- **Live Firebase Web App**: [https://securepay-fintech.web.app](https://securepay-fintech.web.app) / [https://securepay-fintech.firebaseapp.com](https://securepay-fintech.firebaseapp.com)

### Firebase Hosting Commands:
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Deploy database security rules & static hosting
firebase deploy
```

---

## 🛠️ Technology Stack

- **Mobile App**: Flutter (Dart), Provider state management, Firebase Core, Firebase Auth, Cloud Firestore
- **Web Frontend**: HTML5, Vanilla CSS3 (Custom Design Tokens), Vanilla JavaScript (ES6+)
- **Backend & Serverless API**: Node.js Vercel Serverless Functions (`/api`), Firebase Admin SDK (`lib/firebaseAdmin.js`)
- **Database & Hosting**: Firebase Firestore Database (`firestore.rules`), Firebase Hosting (`firebase.json`)
- **Payment Gateway**: Safaricom Daraja M-PESA STK Push API (`lib/daraja.js`)

---

## 📂 Project Architecture

```
SecurePay/
├── mobile_app/                  # Flutter Cross-Platform Mobile Application (Android & iOS)
│   ├── pubspec.yaml             # Flutter dependencies & project metadata
│   └── lib/
│       ├── main.dart            # Flutter entry point & theme provider
│       ├── models/              # UserModel, TransactionModel, InvoiceModel, BillModel
│       ├── services/            # AuthService, WalletService, AIService, SecurityService
│       ├── theme/               # Dark fintech theme tokens & styles
│       └── screens/             # Auth, Dashboard, SendMoney, Bills, Cards, AI, Business, Security, Developer API
├── index.html                   # Web Login Page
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
│   │   ├── api.js               # Central HTTP API Layer (Resilient Firebase & Client Fallback)
│   │   ├── ai-engine.js         # AI Insights & Savings Rules Engine
│   │   ├── business-engine.js   # Invoicing, Payroll & Accounting Export Engine
│   │   ├── security-engine.js   # Threat Stream, Biometric Modal & Payload Signing
│   │   ├── developer-engine.js  # API Keys, Endpoint Runner & POS Widget
│   │   ├── app-shell.js         # Shared Navigation & Sidebar Component
│   │   └── ui.js                # UI Modals & Toast Notification System
│   └── pages/                   # Dashboard, SendMoney, Bills, Cards, AI, Business, Security, Developer API
```

---

## 👤 Author

**Antony Arunga** — Full Stack Developer & AI Engineer  
[GitHub](https://github.com/antonyarunga8-hub) · [LinkedIn](https://linkedin.com/in/antony-arunga-b1935138a)
