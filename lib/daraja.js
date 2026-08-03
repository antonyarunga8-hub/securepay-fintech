/**
 * Safaricom Daraja API helper — OAuth token exchange + STK Push (M-PESA Express).
 *
 * Required environment variables:
 *   DARAJA_CONSUMER_KEY     -> from developer.safaricom.co.ke "My Apps" (your app's Consumer Key)
 *   DARAJA_CONSUMER_SECRET  -> same app, Consumer Secret
 *   DARAJA_SHORTCODE        -> from the "Test Credentials" page (sandbox default is 174379)
 *   DARAJA_PASSKEY           -> from the "Test Credentials" page (rotates periodically — verify it there)
 *   DARAJA_CALLBACK_URL      -> your deployed callback endpoint, e.g.
 *                               https://your-vercel-app.vercel.app/api/mpesa/callback
 *                               For local testing, use an ngrok URL pointing at your dev server.
 *   DARAJA_ENV                -> "sandbox" (default) or "production"
 */

const SANDBOX_BASE = 'https://sandbox.safaricom.co.ke';
const PRODUCTION_BASE = 'https://api.safaricom.co.ke';

function baseUrl() {
  return process.env.DARAJA_ENV === 'production' ? PRODUCTION_BASE : SANDBOX_BASE;
}

/**
 * Exchanges Consumer Key/Secret for a short-lived OAuth access token.
 */
async function getAccessToken() {
  const key = process.env.DARAJA_CONSUMER_KEY;
  const secret = process.env.DARAJA_CONSUMER_SECRET;

  if (!key || !secret) {
    throw new Error('Missing DARAJA_CONSUMER_KEY or DARAJA_CONSUMER_SECRET env vars.');
  }

  const credentials = Buffer.from(`${key}:${secret}`).toString('base64');

  const res = await fetch(`${baseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    method: 'GET',
    headers: { Authorization: `Basic ${credentials}` }
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Daraja OAuth failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  return data.access_token;
}

/**
 * Builds the Base64 password required by STK Push: Base64(Shortcode + Passkey + Timestamp)
 */
function buildPassword(shortcode, passkey, timestamp) {
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');
}

/**
 * Returns a Daraja-formatted timestamp: YYYYMMDDHHmmss
 */
function generateTimestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

/**
 * Normalizes a Kenyan phone number to Safaricom's required 2547XXXXXXXX format.
 * Accepts 07..., 01..., +2547..., 2547... and returns 2547XXXXXXXX (or 2541... for Airtel/etc if applicable).
 */
function normalizePhone(phone) {
  let p = String(phone).trim().replace(/\s+/g, '');
  if (p.startsWith('+')) p = p.slice(1);
  if (p.startsWith('0')) p = `254${p.slice(1)}`;
  if (!p.startsWith('254')) {
    throw new Error(`Phone number "${phone}" is not a recognizable Kenyan number.`);
  }
  return p;
}

/**
 * Initiates an STK Push (M-PESA Express) prompt on the customer's phone.
 *
 * @param {Object} params
 * @param {number} params.amount        - Amount to charge (whole KES, sandbox usually accepts any int >= 1)
 * @param {string} params.phone         - Customer phone number (any common Kenyan format)
 * @param {string} params.accountRef    - Short reference shown to the customer (e.g. "SecurePay")
 * @param {string} params.description   - Transaction description shown to the customer
 * @returns {Promise<Object>} Daraja's response, including CheckoutRequestID used to track the payment
 */
async function initiateStkPush({ amount, phone, accountRef = 'SecurePay', description = 'SecurePay Payment' }) {
  const shortcode = process.env.DARAJA_SHORTCODE;
  const passkey = process.env.DARAJA_PASSKEY;
  const callbackUrl = process.env.DARAJA_CALLBACK_URL;

  if (!shortcode || !passkey) {
    throw new Error('Missing DARAJA_SHORTCODE or DARAJA_PASSKEY env vars. Check the Test Credentials page.');
  }
  if (!callbackUrl) {
    throw new Error('Missing DARAJA_CALLBACK_URL env var.');
  }

  const accessToken = await getAccessToken();
  const timestamp = generateTimestamp();
  const password = buildPassword(shortcode, passkey, timestamp);
  const msisdn = normalizePhone(phone);

  const payload = {
    BusinessShortCode: shortcode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: 'CustomerPayBillOnline',
    Amount: Math.round(amount),
    PartyA: msisdn,
    PartyB: shortcode,
    PhoneNumber: msisdn,
    CallBackURL: callbackUrl,
    AccountReference: accountRef,
    TransactionDesc: description
  };

  const res = await fetch(`${baseUrl()}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok || data.errorCode) {
    throw new Error(`STK Push request failed: ${data.errorMessage || JSON.stringify(data)}`);
  }

  return data; // includes MerchantRequestID, CheckoutRequestID, ResponseCode, CustomerMessage
}

module.exports = { getAccessToken, initiateStkPush, normalizePhone };
