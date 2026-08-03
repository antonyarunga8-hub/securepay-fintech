/**
 * GET / POST /api/business/invoices
 * Serverless endpoint for managing digital business invoices.
 */

const { db } = require('../../lib/firebaseAdmin');

module.exports = async (req, res) => {
  if (req.method === 'POST') {
    try {
      const { client, email, amount, currency, items } = req.body || {};

      if (!client || !amount) {
        return res.status(400).json({ message: 'Client name and amount are required.' });
      }

      const invoiceId = `INV-2026-${Math.floor(100 + Math.random() * 900)}`;
      const newInvoice = {
        id: invoiceId,
        client,
        email: email || `billing@${client.toLowerCase().replace(/\s+/g, '')}.com`,
        amount: parseFloat(amount),
        currency: currency || 'KES',
        date: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'PENDING',
        items: items || [{ desc: 'Professional Services', qty: 1, rate: parseFloat(amount) }]
      };

      if (db) {
        await db.collection('invoices').doc(invoiceId).set(newInvoice);
      }

      return res.status(201).json({ success: true, invoice: newInvoice });
    } catch (err) {
      return res.status(500).json({ message: 'Error creating invoice', error: err.message });
    }
  }

  // GET handler
  return res.status(200).json({
    success: true,
    invoices: [
      {
        id: 'INV-2026-001',
        client: 'Acme Corp Kenya',
        email: 'billing@acmecorp.co.ke',
        amount: 145000,
        currency: 'KES',
        date: '2026-07-28',
        dueDate: '2026-08-15',
        status: 'PAID'
      }
    ]
  });
};
