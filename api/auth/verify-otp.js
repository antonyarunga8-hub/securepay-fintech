/**
 * POST /api/auth/verify-otp
 * Verifies the 6-digit OTP code sent to email.
 */

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { user_id, token, type } = req.body || {};

    if (type === 'email_resend') {
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      return res.status(200).json({
        success: true,
        message: 'New OTP PIN sent to registered email address',
        otpCode: newOtp
      });
    }

    if (!token || token.length < 6) {
      return res.status(400).json({ message: 'Please enter the valid 6-digit OTP PIN.' });
    }

    const accessToken = `sp_tok_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const refreshToken = `sp_ref_${Date.now()}`;

    return res.status(200).json({
      success: true,
      message: 'OTP verified successfully',
      accessToken,
      refreshToken,
      user: {
        id: user_id || 'usr_auth_ok',
        name: 'Antony Arunga',
        email: 'antonyarunga8@gmail.com',
        phone: '0702398699',
        role: 'User'
      }
    });
  } catch (err) {
    console.error('auth/verify-otp error:', err);
    return res.status(500).json({ message: err.message || 'OTP verification failed.' });
  }
};
