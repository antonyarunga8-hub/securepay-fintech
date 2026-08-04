import 'package:flutter/material.dart';

class SecurityCenterScreen extends StatelessWidget {
  const SecurityCenterScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Cybersecurity Shield")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.green.withOpacity(0.15),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: Colors.green),
              ),
              child: Row(
                children: const [
                  Icon(Icons.shield, color: Colors.green, size: 36),
                  SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      "Security Status: 100% Protected. E2E AES-256 Encryption & WebAuthn Active.",
                      style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold),
                    ),
                  )
                ],
              ),
            ),
            const SizedBox(height: 24),
            const Text("Real-Time Security Event Stream", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            _buildLogTile("SEC-901", "Successful 2FA Authentication", "197.232.44.12 • Nairobi", "Risk: 5/100", Colors.green),
            _buildLogTile("SEC-902", "API Signature Hash Verified", "197.232.44.12 • Nairobi", "Risk: 2/100", Colors.green),
            _buildLogTile("SEC-903", "Unusual IP Access Prevented", "45.142.120.9 • VPN (Frankfurt)", "Risk: 78/100", Colors.red),
          ],
        ),
      ),
    );
  }

  Widget _buildLogTile(String id, String event, String details, String risk, Color riskColor) {
    return Card(
      color: const Color(0xFF1E293B),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        title: Text("$id: $event", style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14)),
        subtitle: Text(details, style: const TextStyle(color: Colors.white54, fontSize: 12)),
        trailing: Container(
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
          decoration: BoxDecoration(color: riskColor.withOpacity(0.2), borderRadius: BorderRadius.circular(8)),
          child: Text(risk, style: TextStyle(color: riskColor, fontWeight: FontWeight.bold, fontSize: 11)),
        ),
      ),
    );
  }
}
