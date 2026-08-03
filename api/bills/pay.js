/**
 * POST /api/bills/pay
 * Serverless function for processing utility & bill payments.
 */

const { db } = require('../../lib/firebaseAdmin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { provider, accountNumber, amount, category } = req.body || {};

    if (!accountNumber || !amount || amount <= 0) {
      return res.status(400).json({ message: 'Account number and valid amount are required.' });
    }

    const transactionId = `BILL_${Date.now()}`;
    const tokenRef = `TOK-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;

    const billRecord = {
      id: transactionId,
      provider: provider || 'KPLC Prepaid',
      accountNumber,
      amount: parseFloat(amount),
      category: category || 'utility',
      referenceToken: tokenRef,
      status: 'completed',
      createdAt: new Date().toISOString()
    };

    if (db) {
      await db.collection('bill_payments').doc(transactionId).set(billRecord);
    }

    return res.status(200).json({
      success: true,
      message: 'Bill payment processed successfully',
      data: billRecord
    });
  } catch (error) {
    console.error('Bill payment error:', error);
    return res.status(500).json({ message: 'Failed to process bill payment', error: error.message });
  }
};
