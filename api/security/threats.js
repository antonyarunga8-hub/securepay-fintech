/**
 * GET /api/security/threats
 * Serverless endpoint for fetching cybersecurity audit events and risk logs.
 */

module.exports = async (req, res) => {
  return res.status(200).json({
    success: true,
    threatLogs: [
      {
        id: 'SEC-901',
        event: 'Successful 2FA Authentication',
        type: 'INFO',
        ip: '197.232.44.12',
        location: 'Nairobi, Kenya',
        timestamp: '2 mins ago',
        riskScore: 5
      },
      {
        id: 'SEC-902',
        event: 'API Request Sign Signature Verified',
        type: 'INFO',
        ip: '197.232.44.12',
        location: 'Nairobi, Kenya',
        timestamp: '14 mins ago',
        riskScore: 2
      },
      {
        id: 'SEC-903',
        event: 'Unusual IP Access Attempt Prevented',
        type: 'WARNING',
        ip: '45.142.120.9',
        location: 'Frankfurt, Germany (VPN)',
        timestamp: '1 hour ago',
        riskScore: 78
      }
    ]
  });
};
