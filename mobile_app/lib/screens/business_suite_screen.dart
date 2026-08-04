import 'package:flutter/material.dart';

class BusinessSuiteScreen extends StatelessWidget {
  const BusinessSuiteScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Business Suite")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: ElevatedButton.icon(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("New Invoice created!")));
                    },
                    icon: const Icon(Icons.add),
                    label: const Text("Create Invoice"),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: () {
                      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("QuickBooks CSV exported!")));
                    },
                    icon: const Icon(Icons.download, color: Colors.white),
                    label: const Text("Export CSV", style: TextStyle(color: Colors.white)),
                  ),
                )
              ],
            ),
            const SizedBox(height: 24),
            const Text("Digital Invoices", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            _buildInvoiceTile("INV-2026-001", "Acme Corp Kenya", "KES 145,000", "PAID", Colors.green),
            _buildInvoiceTile("INV-2026-002", "Nexus Digital Tech", "KES 82,000", "PENDING", Colors.amber),
            const SizedBox(height: 24),
            const Text("Bulk Salary Payroll", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            Card(
              color: const Color(0xFF1E293B),
              child: ListTile(
                leading: const Icon(Icons.people, color: Colors.blue),
                title: const Text("Run Monthly Payroll", style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                subtitle: const Text("3 Employees • Total: KES 525,000", style: TextStyle(color: Colors.white54)),
                trailing: ElevatedButton(
                  onPressed: () {
                    ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text("Payroll disbursed to M-Pesa/Bank accounts!")));
                  },
                  child: const Text("Process"),
                ),
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildInvoiceTile(String id, String client, String amount, String status, Color statusColor) {
    return Card(
      color: const Color(0xFF1E293B),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        title: Text("$id - $client", style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
        subtitle: Text(amount, style: const TextStyle(color: Colors.white70)),
        trailing: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
          decoration: BoxDecoration(color: statusColor.withOpacity(0.2), borderRadius: BorderRadius.circular(12)),
          child: Text(status, style: TextStyle(color: statusColor, fontWeight: FontWeight.bold, fontSize: 12)),
        ),
      ),
    );
  }
}
