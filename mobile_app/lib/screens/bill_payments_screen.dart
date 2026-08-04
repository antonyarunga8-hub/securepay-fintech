import 'package:flutter/material.dart';

class BillPaymentsScreen extends StatefulWidget {
  const BillPaymentsScreen({Key? key}) : super(key: key);

  @override
  State<BillPaymentsScreen> createState() => _BillPaymentsScreenState();
}

class _BillPaymentsScreenState extends State<BillPaymentsScreen> {
  String selectedCategory = 'KPLC Tokens';
  final accountCtrl = TextEditingController(text: '3719482019');
  final amountCtrl = TextEditingController(text: '2500');

  void payBill() {
    final tokenRef = "TOK-${1000 + (DateTime.now().millisecondsSinceEpoch % 9000)}";
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text("Paid $selectedCategory (Acc: ${accountCtrl.text}). Token: $tokenRef"),
        backgroundColor: Colors.green,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Utility & Bill Payments")),
      body: Padding(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            DropdownButtonFormField<String>(
              value: selectedCategory,
              decoration: const InputDecoration(labelText: "Biller Category"),
              dropdownColor: const Color(0xFF1E293B),
              items: ['KPLC Tokens', 'KPLC Postpaid', 'Safaricom Home Fibre', 'Zuku Fibre', 'Paybill / Till', 'Airtime Top-up']
                  .map((e) => DropdownMenuItem(value: e, child: Text(e, style: const TextStyle(color: Colors.white))))
                  .toList(),
              onChanged: (val) => setState(() => selectedCategory = val!),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: accountCtrl,
              decoration: const InputDecoration(labelText: "Meter / Account / Phone Number"),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: amountCtrl,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: "Amount (KES)"),
            ),
            const SizedBox(height: 24),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: payBill,
                child: const Text("Pay Bill Instantly ⚡"),
              ),
            )
          ],
        ),
      ),
    );
  }
}
