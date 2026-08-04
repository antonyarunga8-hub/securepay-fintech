import 'package:flutter/material.dart';

class DeveloperApiScreen extends StatefulWidget {
  const DeveloperApiScreen({Key? key}) : super(key: key);

  @override
  State<DeveloperApiScreen> createState() => _DeveloperApiScreenState();
}

class _DeveloperApiScreenState extends State<DeveloperApiScreen> {
  final List<Map<String, String>> keys = [
    {"label": "Production E-Commerce Key", "key": "sp_live_99a8b7c6d5e4f3a2b1c0", "env": "Live"},
    {"label": "Sandbox Testing App Key", "key": "sp_test_11223344556677889900", "env": "Test"},
  ];

  void generateKey() {
    setState(() {
      keys.insert(0, {
        "label": "Mobile SDK Key ${keys.length + 1}",
        "key": "sp_live_${DateTime.now().millisecondsSinceEpoch}",
        "env": "Live"
      });
    });
    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("New Live API Key Generated!")));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Developer API Portal")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text("API Keys", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
                ElevatedButton.icon(
                  onPressed: generateKey,
                  icon: const Icon(Icons.add),
                  label: const Text("Generate"),
                )
              ],
            ),
            const SizedBox(height: 12),
            ...keys.map((k) => Card(
                  color: const Color(0xFF1E293B),
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    title: Text(k['label']!, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                    subtitle: Text(k['key']!, style: const TextStyle(color: Colors.blueAccent, fontFamily: 'monospace', fontSize: 12)),
                    trailing: Chip(
                      label: Text(k['env']!, style: const TextStyle(fontSize: 10, color: Colors.white)),
                      backgroundColor: k['env'] == 'Live' ? Colors.red : Colors.blue,
                    ),
                  ),
                )),
            const SizedBox(height: 24),
            const Text("POS & E-Commerce Integration Widget", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 8),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(color: Colors.black, borderRadius: BorderRadius.circular(12)),
              child: const Text(
                '<script src="https://cdn.securepay.co.ke/v1/checkout.js"></script>\n<button onclick="SecurePay.init({...})">Pay with SecurePay</button>',
                style: TextStyle(color: Colors.lightBlueAccent, fontFamily: 'monospace', fontSize: 12),
              ),
            )
          ],
        ),
      ),
    );
  }
}
