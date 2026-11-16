/**
 * GET /api/wallet/balance
 * Returns the current wallet balance and multi-currency values.
 */

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  return res.status(200).json({
    balance: 142500.00,
    currency: 'KES',
    multiCurrency: {
      KES: 142500.00,
      USD: 1100.00,
      EUR: 650.00,
      GBP: 420.00
    },
    updatedAt: new Date().toISOString()
  });
};
