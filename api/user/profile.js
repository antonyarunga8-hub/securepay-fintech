/**
 * GET /api/user/profile
 * PATCH /api/user/profile
 */

module.exports = async (req, res) => {
  if (req.method === 'GET') {
    return res.status(200).json({
      id: 'usr_demo_101',
      name: 'Antony Arunga',
      email: 'antonyarunga8@gmail.com',
      phone: '0702398699',
      role: 'User',
      twofa_enabled: true,
      bio_enabled: true,
      kyc_status: 'verified',
      country: 'KE'
    });
  }

  if (req.method === 'PATCH') {
    return res.status(200).json({
      message: 'Profile updated successfully',
      profile: req.body
    });
  }

  res.setHeader('Allow', ['GET', 'PATCH']);
  return res.status(405).json({ message: 'Method not allowed' });
};
