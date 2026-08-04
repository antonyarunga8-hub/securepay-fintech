import 'package:flutter/material.dart';

class SendMoneyScreen extends StatefulWidget {
  const SendMoneyScreen({Key? key}) : super(key: key);

  @override
  State<SendMoneyScreen> createState() => _SendMoneyScreenState();
}

class _SendMoneyScreenState extends State<SendMoneyScreen> {
  final recipientCtrl = TextEditingController(text: '0712345678');
  final amountCtrl = TextEditingController(text: '1500');
  bool requireBio = true;
  bool isProcessing = false;

  void processSend() {
    if (recipientCtrl.text.isEmpty || amountCtrl.text.isEmpty) return;

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: const Color(0xFF1E293B),
        title: const Text("Biometric Authentication", style: TextStyle(color: Colors.white)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: const [
            Icon(Icons.fingerprint, size: 60, color: Colors.blue),
            SizedBox(height: 12),
            Text("Confirm transaction payload with Touch ID / Face ID", textAlign: TextAlign.center, style: TextStyle(color: Colors.white70)),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text("Cancel")),
          ElevatedButton(
            onPressed: () {
              Navigator.pop(ctx);
              setState(() => isProcessing = true);
              Future.delayed(const Duration(seconds: 1), () {
                if (mounted) {
                  setState(() => isProcessing = false);
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text("Transferred KES ${amountCtrl.text} to ${recipientCtrl.text} successfully!"),
                      backgroundColor: Colors.green,
                    ),
                  );
                  Navigator.pop(context);
                }
              });
            },
            child: const Text("Authenticate"),
          )
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("P2P Money Transfer")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text("Recipient Details", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            TextField(
              controller: recipientCtrl,
              decoration: const InputDecoration(labelText: "Phone Number or SecurePay Tag", prefixIcon: Icon(Icons.person)),
            ),
            const SizedBox(height: 20),
            const Text("Amount (KES)", style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            TextField(
              controller: amountCtrl,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: "Enter Amount", prefixIcon: Icon(Icons.attach_money)),
            ),
            const SizedBox(height: 20),
            SwitchListTile(
              title: const Text("Require Touch ID Verification", style: TextStyle(color: Colors.white)),
              subtitle: const Text("Adds E2E cryptographic payload signing", style: TextStyle(color: Colors.white54)),
              value: requireBio,
              onChanged: (val) => setState(() => requireBio = val),
            ),
            const SizedBox(height: 30),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: isProcessing ? null : processSend,
                child: isProcessing ? const CircularProgressIndicator(color: Colors.white) : const Text("Transfer Money Now 🚀"),
              ),
            )
          ],
        ),
      ),
    );
  }
}
