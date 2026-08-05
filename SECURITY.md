# SecurePay Solutions - Cybersecurity Architecture & Threat Model

This document specifies the enterprise security architecture, threat model, compliance parameters, and transaction guarantees for **SecurePay Solutions**.

---

## 🛡️ 1. Security Architecture Overview

SecurePay Solutions follows a zero-trust, defense-in-depth architecture across all layers:

```
[ Client Application (Web / Flutter Mobile) ]
                 │ (TLS 1.3 / E2E Encrypted Payload Signing)
                 ▼
     [ Security API Gateway ]
        ├── Rate Limiting Middleware (IP & Per-User Token Bucket)
        ├── Brute-Force Protection (3-Attempt Account Lockout)
        └── Session Manager (Device Fingerprinting & JWT)
                 │
                 ▼
     [ AI Fraud Detection Engine ]
        ├── Transaction Velocity Analyzer
        ├── High-Value Threshold Check (> KES 50,000)
        └── Geographic Anomaly Detection
                 │
                 ▼
   [ Atomic Transaction Execution Engine ]
        ├── Idempotency Key Control & Concurrency Locking
        └── Two-Phase Commit with Automatic Rollback
                 │
                 ▼
   [ Tamper-Evident Audit Logging System ]
        └── HMAC-SHA256 Cryptographic Hash Chaining
```

---

## 🎯 2. STRIDE Threat Model & Mitigation Matrix

| STRIDE Threat Category | Threat Description | Vulnerability Context | Mitigation Strategy Implemented |
| :--- | :--- | :--- | :--- |
| **S - Spoofing** | Attacker impersonates a legitimate user or API consumer | Stolen JWT, Session Hijacking, API key leakage | Multi-Factor Authentication (Email/SMS OTP), WebAuthn Touch ID/Face ID biometrics, API key secret rotation. |
| **T - Tampering** | Unauthorized modification of transfer amounts or audit records | Man-in-the-middle payload tampering, log alteration | Cryptographic payload signing (`sec_sig_*`), AES-256-GCM encryption, HMAC-SHA256 hash chaining on audit logs. |
| **R - Repudiation** | User denies authorizing a high-value money transaction | Lack of non-repudiation proofs | Mandatory WebAuthn biometric challenge for transfers > KES 50,000 with immutable Firestore audit logs. |
| **I - Information Disclosure** | Interception of card numbers, CVVs, or personal financial details | Packet sniffing, database leak | TLS 1.3 in transit, PCI-DSS compliant card tokenization, field-level encryption for PII. |
| **D - Denial of Service** | Botnet floods authorization endpoints with traffic | API resource exhaustion | Token-bucket rate limiting (max 30 req/min per IP), cloud firewall rules, account lockout after 3 failed logins. |
| **E - Elevation of Privilege** | User escalates privileges to execute admin or business payroll | Missing RBAC authorization checks | Role-Based Access Control (RBAC) enforced in `firestore.rules` and serverless API handlers. |

---

## ⚡ 3. Atomic Transaction Logic & Concurrency Control

To guarantee strict ACID compliance and zero race conditions during balance transfers:

1. **Idempotency Control**: Each transfer includes a unique UUID (`idempotencyKey`). Re-submitted requests return the cached result without double debiting.
2. **Concurrency Locking**: Row-level transaction locks prevent simultaneous balance mutations on the sender or recipient wallet.
3. **Atomic Two-Phase Commit**:
   ```javascript
   db.runTransaction(async (transaction) => {
     const senderRef = db.collection('wallets').doc(senderId);
     const senderDoc = await transaction.get(senderRef);
     
     if (senderDoc.data().balance < amount) {
       throw new Error('INSUFFICIENT_FUNDS'); // Automatic Rollback
     }
     
     transaction.update(senderRef, { balance: FieldValue.increment(-amount) });
     transaction.update(recipientRef, { balance: FieldValue.increment(amount) });
   });
   ```
4. **Automatic Rollback**: If any network failure, fraud alert block, or assertion error occurs, the entire state change is reverted.

---

## 🔒 4. Compliance & Audit System

- **Tamper-Evident Audit Logs**: Every audit log contains `prevHash` referencing the previous record, generating an immutable blockchain-style hash chain (`hash = SHA256(id + event + prevHash + timestamp)`).
- **AES-256 Encrypted Backups**: Scheduled backup archives are encrypted with AES-256-GCM before offsite storage.
- **Account Lockout**: 3 failed login attempts trigger an automated 15-minute security lockout.

---

## 👤 Cybersecurity Lead

**Antony Arunga** — Cybersecurity Analyst & AI Engineer  
[GitHub](https://github.com/antonyarunga8-hub) · [LinkedIn](https://linkedin.com/in/antony-arunga-b1935138a)
