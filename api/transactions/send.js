/**
 * POST /api/transactions/send
 *
 * Matches the endpoint already expected by frontend/js/api.js -> Transactions.send().
 * Initiates a Daraja STK Push and writes a "pending" transaction record to Firestore.
 * The actual success/failure confirmation arrives later via /api/mpesa/callback.js.
 *
 * Expected request body: { uid: string, amount: number, phone: string, note?: string }
 * NOTE: This endpoint does not yet verify the caller's Firebase ID token — see the
 * "TODO: auth" comment below. Add that before treating this as production-ready.
 */

const { db, admin } = require('../../lib/firebaseAdmin');
const { initiateStkPush } = require('../../lib/daraja');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { uid, amount, phone, note } = req.body || {};

    if (!uid || !amount || !phone) {
      return res.status(400).json({ message: 'uid, amount, and phone are required.' });
    }
    if (Number(amount) <= 0) {
      return res.status(400).json({ message: 'amount must be greater than 0.' });
    }

    // TODO: auth — verify a Firebase ID token from the Authorization header instead of
    // trusting a client-supplied uid, e.g.:
    //   const idToken = (req.headers.authorization || '').replace('Bearer ', '');
    //   const decoded = await admin.auth().verifyIdToken(idToken);
    //   if (decoded.uid !== uid) return res.status(403).json({ message: 'Forbidden' });

    const stkResponse = await initiateStkPush({
      amount,
      phone,
      accountRef: 'SecurePay',
      description: note || 'SecurePay Payment'
    });

    const txRef = db.collection('transactions').doc(stkResponse.CheckoutRequestID);
    await txRef.set({
      uid,
      amount: Number(amount),
      phone,
      note: note || null,
      status: 'pending',
      merchantRequestId: stkResponse.MerchantRequestID,
      checkoutRequestId: stkResponse.CheckoutRequestID,
      mpesaReceiptNumber: null,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });

    return res.status(200).json({
      message: stkResponse.CustomerMessage || 'STK Push sent. Check your phone to complete payment.',
      checkoutRequestId: stkResponse.CheckoutRequestID,
      status: 'pending'
    });
  } catch (err) {
    console.error('transactions/send error:', err);
    return res.status(500).json({ message: err.message || 'Failed to initiate payment.' });
  }
};
