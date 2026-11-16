/**
 * GET /api/user/recipients
 * Returns saved beneficiaries for P2P transfers.
 */

module.exports = async (req, res) => {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  return res.status(200).json({
    recipients: [
      { id: 'rec_1', name: 'Sarah Ochieng', email: 'sarah@securepay.co.ke', phone: '0712345678', method: 'M-Pesa' },
      { id: 'rec_2', name: 'David Mwangi', email: 'david@securepay.co.ke', phone: '0722334455', method: 'KCB Bank' },
      { id: 'rec_3', name: 'Faith Wanjiku', email: 'faith@securepay.co.ke', phone: '0733445566', method: 'Equity Bank' }
    ]
  });
};
