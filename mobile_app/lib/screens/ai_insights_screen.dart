import 'package:flutter/material.dart';

class AIInsightsScreen extends StatelessWidget {
  const AIInsightsScreen({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("AI Financial Insights")),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: Colors.purple.withOpacity(0.15),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: Colors.purple),
              ),
              child: Row(
                children: const [
                  Icon(Icons.psychology, color: Colors.purple, size: 36),
                  SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      "AI Model: DeepInsights v2.4 Active. Analyzing spending velocity and automated savings.",
                      style: TextStyle(color: Colors.white, fontSize: 13),
                    ),
                  )
                ],
              ),
            ),
            const SizedBox(height: 20),
            const Text("AI Recommendations", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            _buildInsightTile("High Subscription Expenses", "Save ~15% by converting monthly streaming bills to annual plans.", Icons.lightbulb, Colors.amber),
            _buildInsightTile("Payday Auto-Save Window", "Optimal transfer window between 25th-5th. Auto-save KES 5,000.", Icons.trending_up, Colors.green),
            const SizedBox(height: 20),
            const Text("Automated Savings Rules", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
            const SizedBox(height: 12),
            _buildRuleTile("Spare Change Round-Up", "Nearest KES 100", true),
            _buildRuleTile("Payday Salary Auto-Save", "10% of Inflow", true),
          ],
        ),
      ),
    );
  }

  Widget _buildInsightTile(String title, String desc, IconData icon, Color color) {
    return Card(
      color: const Color(0xFF1E293B),
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Row(
          children: [
            Icon(icon, color: color, size: 32),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white)),
                  const SizedBox(height: 4),
                  Text(desc, style: const TextStyle(color: Colors.white70, fontSize: 12)),
                ],
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildRuleTile(String title, String subtitle, bool isActive) {
    return Card(
      color: const Color(0xFF1E293B),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        title: Text(title, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
        subtitle: Text(subtitle, style: const TextStyle(color: Colors.white54)),
        trailing: Switch(value: isActive, onChanged: (v) {}, activeColor: Colors.green),
      ),
    );
  }
}
