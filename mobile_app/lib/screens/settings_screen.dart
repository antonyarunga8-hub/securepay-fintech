import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/auth_service.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({Key? key}) : super(key: key);

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  bool _biometricsEnabled = true;
  bool _emailOtpEnabled = true;
  bool _transferAlerts = true;
  bool _fraudShield = true;

  @override
  Widget build(BuildContext context) {
    final user = Provider.of<AuthService>(context).currentUser;

    return Scaffold(
      appBar: AppBar(
        title: const Text("Security & Settings"),
        elevation: 0,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // User Profile Card
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: const Color(0xFF1E293B),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: Colors.white10),
              ),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 28,
                    backgroundColor: Theme.of(context).primaryColor,
                    child: Text(
                      user?.name.isNotEmpty == true ? user!.name[0].toUpperCase() : 'U',
                      style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold, color: Colors.white),
                    ),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          user?.name ?? 'Antony Arunga',
                          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          user?.email ?? 'antonyarunga8@gmail.com',
                          style: const TextStyle(fontSize: 13, color: Colors.white60),
                        ),
                        const SizedBox(height: 4),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                          decoration: BoxDecoration(
                            color: Colors.green.withOpacity(0.2),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: const Text(
                            "✓ Tier 3 Verified Account",
                            style: TextStyle(color: Colors.greenAccent, fontSize: 11, fontWeight: FontWeight.bold),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Biometrics & Authentication
            const Text(
              "Biometrics & Authentication",
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
            ),
            const SizedBox(height: 10),
            _buildSettingCard(
              children: [
                SwitchListTile(
                  secondary: const Icon(Icons.fingerprint, color: Colors.purpleAccent),
                  title: const Text("Touch ID / Face ID Authentication", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  subtitle: const Text("Require hardware biometric scan for P2P transfers & card actions", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  value: _biometricsEnabled,
                  activeColor: Theme.of(context).primaryColor,
                  onChanged: (val) {
                    setState(() => _biometricsEnabled = val);
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text(val ? "✓ Biometrics & Face ID enrolled for payouts" : "Biometric authorization disabled")),
                    );
                  },
                ),
                const Divider(color: Colors.white10, height: 1),
                SwitchListTile(
                  secondary: const Icon(Icons.mark_email_read, color: Colors.blueAccent),
                  title: const Text("Email OTP Verification PIN", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  subtitle: const Text("Send 6-digit OTP code to registered email upon signing in", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  value: _emailOtpEnabled,
                  activeColor: Theme.of(context).primaryColor,
                  onChanged: (val) {
                    setState(() => _emailOtpEnabled = val);
                    ScaffoldMessenger.of(context).showSnackBar(
                      SnackBar(content: Text(val ? "✓ Email OTP 2FA activated" : "Email OTP disabled")),
                    );
                  },
                ),
                const Divider(color: Colors.white10, height: 1),
                ListTile(
                  leading: const Icon(Icons.lock_reset, color: Colors.amberAccent),
                  title: const Text("Change Account Password", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  trailing: const Icon(Icons.chevron_right, color: Colors.white54),
                  onTap: () {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text("Password reset email sent to your registered inbox.")),
                    );
                  },
                ),
              ],
            ),
            const SizedBox(height: 24),

            // AI Cybersecurity & Threat Protection
            const Text(
              "Cybersecurity & Fraud Shield",
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
            ),
            const SizedBox(height: 10),
            _buildSettingCard(
              children: [
                SwitchListTile(
                  secondary: const Icon(Icons.shield, color: Colors.redAccent),
                  title: const Text("AI Fraud & Velocity Rule Engine", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  subtitle: const Text("Auto-block high-risk anomalies (> KES 50,000 threshold & rapid bursts)", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  value: _fraudShield,
                  activeColor: Theme.of(context).primaryColor,
                  onChanged: (val) => setState(() => _fraudShield = val),
                ),
                const Divider(color: Colors.white10, height: 1),
                SwitchListTile(
                  secondary: const Icon(Icons.notifications_active, color: Colors.greenAccent),
                  title: const Text("Real-Time Transaction Push Alerts", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  subtitle: const Text("Instant push notifications for sends, deposits and logins", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  value: _transferAlerts,
                  activeColor: Theme.of(context).primaryColor,
                  onChanged: (val) => setState(() => _transferAlerts = val),
                ),
              ],
            ),
            const SizedBox(height: 24),

            // Active Sessions
            const Text(
              "Active Sessions & Devices",
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white),
            ),
            const SizedBox(height: 10),
            _buildSettingCard(
              children: [
                ListTile(
                  leading: const Icon(Icons.phone_iphone, color: Colors.tealAccent),
                  title: const Text("iPhone 15 Pro • iOS 18", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  subtitle: const Text("Nairobi, Kenya • Active Now (This Device)", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  trailing: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(color: Colors.green.withOpacity(0.2), borderRadius: BorderRadius.circular(4)),
                    child: const Text("Current", style: TextStyle(color: Colors.greenAccent, fontSize: 10, fontWeight: FontWeight.bold)),
                  ),
                ),
                const Divider(color: Colors.white10, height: 1),
                ListTile(
                  leading: const Icon(Icons.laptop_mac, color: Colors.white60),
                  title: const Text("MacBook Pro • Chrome Browser", style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w600)),
                  subtitle: const Text("Nairobi, Kenya • Active 20 mins ago", style: TextStyle(color: Colors.white54, fontSize: 12)),
                  trailing: TextButton(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(
                        const SnackBar(content: Text("Session revoked successfully.")),
                      );
                    },
                    child: const Text("Revoke", style: TextStyle(color: Colors.redAccent, fontSize: 12)),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 32),

            // Sign out button
            SizedBox(
              width: double.infinity,
              child: OutlinedButton.icon(
                onPressed: () {
                  Provider.of<AuthService>(context, listen: false).logout();
                  Navigator.pop(context);
                },
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(color: Colors.redAccent),
                  foregroundColor: Colors.redAccent,
                  padding: const EdgeInsets.symmetric(vertical: 14),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                ),
                icon: const Icon(Icons.logout, size: 20),
                label: const Text("Sign Out of SecurePay", style: TextStyle(fontWeight: FontWeight.bold)),
              ),
            ),
            const SizedBox(height: 20),
          ],
        ),
      ),
    );
  }

  Widget _buildSettingCard({required List<Widget> children}) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFF1E293B),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white10),
      ),
      child: Column(children: children),
    );
  }
}
