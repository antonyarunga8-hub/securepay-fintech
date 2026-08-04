import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/auth_service.dart';
import 'send_money_screen.dart';
import 'bill_payments_screen.dart';
import 'cards_screen.dart';
import 'ai_insights_screen.dart';
import 'business_suite_screen.dart';
import 'security_center_screen.dart';
import 'developer_api_screen.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({Key? key}) : super(key: key);

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  String selectedCurrency = 'KES';
  double balance = 142500.0;

  void updateCurrency(String curr) {
    setState(() {
      selectedCurrency = curr;
      if (curr == 'KES') balance = 142500.0;
      if (curr == 'USD') balance = 1100.0;
      if (curr == 'EUR') balance = 650.0;
      if (curr == 'GBP') balance = 420.0;
    });
  }

  @override
  Widget build(BuildContext context) {
    final user = Provider.of<AuthService>(context).currentUser;

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: Theme.of(context).primaryColor,
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.account_balance_wallet, size: 20, color: Colors.white),
            ),
            const SizedBox(width: 10),
            Text(user?.name ?? 'SecurePay Wallet'),
          ],
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () {
              Provider.of<AuthService>(context, listen: false).logout();
            },
          )
        ],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Balance Card
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [Color(0xFF1E3A8A), Color(0xFF2563EB)],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(20),
                boxShadow: const [
                  BoxShadow(color: Colors.black26, blurRadius: 10, offset: Offset(0, 4))
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Text(
                        "Total Available Balance",
                        style: TextStyle(color: Colors.white70, fontSize: 14),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: Colors.white24,
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: DropdownButton<String>(
                          value: selectedCurrency,
                          dropdownColor: const Color(0xFF1E293B),
                          underline: const SizedBox(),
                          icon: const Icon(Icons.arrow_drop_down, color: Colors.white),
                          items: ['KES', 'USD', 'EUR', 'GBP'].map((String val) {
                            return DropdownMenuItem<String>(
                              value: val,
                              child: Text(val, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                            );
                          }).toList(),
                          onChanged: (val) {
                            if (val != null) updateCurrency(val);
                          },
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(
                    "$selectedCurrency ${balance.toStringAsFixed(2)}",
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 32,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 20),
                  Row(
                    children: [
                      Expanded(
                        child: ElevatedButton.icon(
                          onPressed: () {
                            Navigator.push(context, MaterialPageRoute(builder: (_) => const SendMoneyScreen()));
                          },
                          icon: const Icon(Icons.send, size: 18),
                          label: const Text("Send Money"),
                          style: ElevatedButton.styleFrom(backgroundColor: Colors.white, foregroundColor: Colors.blue[900]),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: () {
                            Navigator.push(context, MaterialPageRoute(builder: (_) => const BillPaymentsScreen()));
                          },
                          icon: const Icon(Icons.receipt_long, size: 18, color: Colors.white),
                          label: const Text("Pay Bills", style: TextStyle(color: Colors.white)),
                          style: OutlinedButton.styleFrom(side: const BorderSide(color: Colors.white)),
                        ),
                      ),
                    ],
                  )
                ],
              ),
            ),
            const SizedBox(height: 24),

            // Modules Grid
            const Text(
              "FinTech Core Modules",
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white),
            ),
            const SizedBox(height: 12),
            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: 3,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
              children: [
                _buildActionTile(context, "Bills & Utility", Icons.lightbulb, Colors.amber, () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const BillPaymentsScreen()));
                }),
                _buildActionTile(context, "Cards & Multi-FX", Icons.credit_card, Colors.blue, () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const CardsScreen()));
                }),
                _buildActionTile(context, "AI Insights", Icons.psychology, Colors.purple, () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const AIInsightsScreen()));
                }),
                _buildActionTile(context, "Business Suite", Icons.business_center, Colors.green, () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const BusinessSuiteScreen()));
                }),
                _buildActionTile(context, "Security Shield", Icons.security, Colors.red, () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const SecurityCenterScreen()));
                }),
                _buildActionTile(context, "Developer API", Icons.code, Colors.teal, () {
                  Navigator.push(context, MaterialPageRoute(builder: (_) => const DeveloperApiScreen()));
                }),
              ],
            ),
            const SizedBox(height: 24),

            // Recent Transactions
            const Text(
              "Recent Transactions",
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white),
            ),
            const SizedBox(height: 12),
            _buildTxItem("KPLC Electricity Token", "Utility Payment", "- KES 2,500.00", Colors.redAccent),
            _buildTxItem("Salary Payout Inflow", "Business Inflow", "+ KES 180,000.00", Colors.greenAccent),
            _buildTxItem("Safaricom Home Fibre", "Internet Bill", "- KES 3,999.00", Colors.redAccent),
          ],
        ),
      ),
    );
  }

  Widget _buildActionTile(BuildContext context, String title, IconData icon, Color color, VoidCallback onTap) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: const Color(0xFF1E293B),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.white10),
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: color, size: 28),
            const SizedBox(height: 8),
            Text(
              title,
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: Colors.white),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildTxItem(String title, String subtitle, String amount, Color amountColor) {
    return Card(
      color: const Color(0xFF1E293B),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: Colors.white10,
          child: Icon(amount.contains('+') ? Icons.arrow_downward : Icons.arrow_upward, color: amountColor),
        ),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white)),
        subtitle: Text(subtitle, style: const TextStyle(color: Colors.white54)),
        trailing: Text(
          amount,
          style: TextStyle(fontWeight: FontWeight.bold, color: amountColor, fontSize: 14),
        ),
      ),
    );
  }
}
