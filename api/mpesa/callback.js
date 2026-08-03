/**
 * POST /api/mpesa/callback
 *
 * Safaricom calls this URL directly (server-to-server) after the customer completes
 * or cancels the STK Push prompt. This is NOT called by your frontend.
 *
 * This exact URL must be set as DARAJA_CALLBACK_URL when initiating the STK Push
 * (see lib/daraja.js), and must be a real, publicly reachable HTTPS URL — for local
 * development, expose your dev server with ngrok and use the ngrok URL here temporarily.
 *
 * Daraja's callback payload shape (sandbox and production):
 * {
 *   Body: {
 *     stkCallback: {
 *       MerchantRequestID, CheckoutRequestID,
 *       ResultCode: 0,              // 0 = success, anything else = failed/cancelled
 *       ResultDesc: "...",
 *       CallbackMetadata: {          // only present when ResultCode === 0
 *         Item: [
 *           { Name: "Amount", Value: 10 },
 *           { Name: "MpesaReceiptNumber", Value: "NLJ7RT61SV" },
 *           { Name: "TransactionDate", Value: 20260707103000 },
 *           { Name: "PhoneNumber", Value: 254712345678 }
 *         ]
 *       }
 *     }
 *   }
 * }
 */

const { db, admin } = require('../../lib/firebaseAdmin');

function extractMetadata(items = []) {
  const map = {};
  for (const item of items) {
    map[item.Name] = item.Value;
  }
  return map;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  try {
    const callback = req.body?.Body?.stkCallback;

    if (!callback) {
      console.warn('mpesa/callback: unexpected payload shape', JSON.stringify(req.body));
      // Still respond 200 — Safaricom retries on non-200, we don't want retry storms
      // for a payload we can't parse.
      return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' });
    }

    const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = callback;
    const txRef = db.collection('transactions').doc(CheckoutRequestID);

    if (ResultCode === 0) {
      const meta = extractMetadata(CallbackMetadata?.Item);
      await txRef.set(
        {
          status: 'success',
          mpesaReceiptNumber: meta.MpesaReceiptNumber || null,
          amountConfirmed: meta.Amount ?? null,
          transactionDate: meta.TransactionDate ?? null,
          resultDesc: ResultDesc,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      );
    } else {
      // ResultCode !== 0 means the user cancelled, entered wrong PIN, timed out, etc.
      await txRef.set(
        {
          status: 'failed',
          resultDesc: ResultDesc,
          updatedAt: admin.firestore.FieldValue.serverTimestamp()
        },
        { merge: true }
      );
    }

    // Safaricom just needs a 200 acknowledging receipt — this is not shown to the user.
    return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' });
  } catch (err) {
    console.error('mpesa/callback error:', err);
    // Still return 200 so Safaricom doesn't endlessly retry a callback we've logged.
    return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' });
  }
};
