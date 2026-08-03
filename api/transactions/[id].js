/**
 * GET /api/transactions/:id
 *
 * Matches frontend/js/api.js -> Transactions.getById(id).
 * Lets the frontend poll a pending transaction (by its CheckoutRequestID, which we used
 * as the Firestore document ID in api/transactions/send.js) until the M-Pesa callback
 * updates its status to "success" or "failed".
 */

const { db } = require('../../lib/firebaseAdmin');

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { id } = req.query;
    const doc = await db.collection('transactions').doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({ message: 'Transaction not found.' });
    }

    return res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (err) {
    console.error('transactions/[id] error:', err);
    return res.status(500).json({ message: err.message || 'Failed to fetch transaction.' });
  }
};
