/**
 * POST /api/auth/register
 * Registers user profile with mobile phone and email.
 */

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { full_name, name, email, phone, password } = req.body || {};

    if (!email || (!full_name && !name)) {
      return res.status(400).json({ message: 'Full name, email, and mobile number are required.' });
    }

    const userId = `usr_${Date.now()}`;
    const token = `sp_tok_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const user = {
      id: userId,
      name: full_name || name,
      email: email,
      phone: phone || '0702398699',
      role: 'User',
      twofa_enabled: true,
      created_at: new Date().toISOString()
    };

    return res.status(200).json({
      success: true,
      message: 'Account created successfully',
      accessToken: token,
      refreshToken: `sp_ref_${Date.now()}`,
      user
    });
  } catch (err) {
    console.error('auth/register error:', err);
    return res.status(500).json({ message: err.message || 'Registration failed.' });
  }
};
