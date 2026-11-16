import 'package:flutter/material.dart';
import '../models/transaction_model.dart';

class TransactionsScreen extends StatefulWidget {
  const TransactionsScreen({Key? key}) : super(key: key);

  @override
  State<TransactionsScreen> createState() => _TransactionsScreenState();
}

class _TransactionsScreenState extends State<TransactionsScreen> {
  String _selectedFilter = 'All';
  String _searchQuery = '';

  final List<TransactionModel> _allTransactions = [
    TransactionModel(
      id: 'TXN-9081',
      title: 'Salary Payout Inflow',
      category: 'Business / Payroll',
      amount: 180000.0,
      currency: 'KES',
      date: 'Today at 09:30 AM',
      isCredit: true,
      status: 'Completed',
    ),
    TransactionModel(
      id: 'TXN-9082',
      title: 'KPLC Electricity Token',
      category: 'Utilities / Power',
      amount: 2500.0,
      currency: 'KES',
      date: 'Yesterday at 04:15 PM',
      isCredit: false,
      status: 'Completed',
    ),
    TransactionModel(
      id: 'TXN-9083',
      title: 'Transfer to Faith Wanjiku',
      category: 'P2P Transfer',
      amount: 4500.0,
      currency: 'KES',
      date: '14 Nov 2026',
      isCredit: false,
      status: 'Completed',
    ),
    TransactionModel(
      id: 'TXN-9084',
      title: 'Safaricom Home Fibre',
      category: 'Internet & WiFi',
      amount: 3999.0,
      currency: 'KES',
      date: '12 Nov 2026',
      isCredit: false,
      status: 'Completed',
    ),
    TransactionModel(
      id: 'TXN-9085',
      title: 'Freelance Design Payment',
      category: 'Direct Deposit',
      amount: 45000.0,
      currency: 'KES',
      date: '10 Nov 2026',
      isCredit: true,
      status: 'Completed',
    ),
    TransactionModel(
      id: 'TXN-9086',
      title: 'Nairobi Water Utility',
      category: 'Water & Sewerage',
      amount: 1250.0,
      currency: 'KES',
      date: '08 Nov 2026',
      isCredit: false,
      status: 'Completed',
    ),
    TransactionModel(
      id: 'TXN-9087',
      title: 'M-Pesa Express Deposit',
      category: 'Wallet Top Up',
      amount: 10000.0,
      currency: 'KES',
      date: '05 Nov 2026',
      isCredit: true,
      status: 'Completed',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    List<TransactionModel> filtered = _allTransactions.where((t) {
      final matchesSearch = t.title.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          t.category.toLowerCase().contains(_searchQuery.toLowerCase()) ||
          t.id.toLowerCase().contains(_searchQuery.toLowerCase());

      if (_selectedFilter == 'All') return matchesSearch;
      if (_selectedFilter == 'Money In') return matchesSearch && t.isCredit;
      if (_selectedFilter == 'Money Out') return matchesSearch && !t.isCredit;
      if (_selectedFilter == 'Bills') return matchesSearch && (t.category.contains('Utility') || t.category.contains('Internet'));
      return matchesSearch;
    }).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text("Transaction History"),
        elevation: 0,
        actions: [
          IconButton(
            icon: const Icon(Icons.download),
            tooltip: "Export Statement",
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("PDF Statement generated and downloaded.")),
              );
            },
          ),
        ],
      ),
      body: Column(
        children: [
          // Search Bar
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
            child: TextField(
              onChanged: (val) => setState(() => _searchQuery = val),
              decoration: InputDecoration(
                hintText: "Search transactions, reference ID, category...",
                prefixIcon: const Icon(Icons.search, color: Colors.white54),
                filled: true,
                fillColor: const Color(0xFF1E293B),
                contentPadding: const EdgeInsets.symmetric(vertical: 12),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: BorderSide.none,
                ),
              ),
            ),
          ),

          // Filter Chips
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            child: Row(
              children: ['All', 'Money In', 'Money Out', 'Bills'].map((filter) {
                final isSelected = _selectedFilter == filter;
                return Padding(
                  padding: const EdgeInsets.only(right: 8.0),
                  child: FilterChip(
                    label: Text(filter),
                    selected: isSelected,
                    onSelected: (_) => setState(() => _selectedFilter = filter),
                    selectedColor: Theme.of(context).primaryColor,
                    labelStyle: TextStyle(
                      color: isSelected ? Colors.white : Colors.white70,
                      fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    ),
                    backgroundColor: const Color(0xFF1E293B),
                    checkmarkColor: Colors.white,
                  ),
                );
              }).toList(),
            ),
          ),

          // Transactions Count
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 4),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  "${filtered.length} Transactions Found",
                  style: const TextStyle(fontSize: 12, color: Colors.white54, fontWeight: FontWeight.w600),
                ),
                const Text(
                  "Real-Time Sync",
                  style: TextStyle(fontSize: 12, color: Colors.greenAccent),
                ),
              ],
            ),
          ),
          const SizedBox(height: 6),

          // Transactions List
          Expanded(
            child: filtered.isEmpty
                ? const Center(
                    child: Text(
                      "No transactions matching your criteria.",
                      style: TextStyle(color: Colors.white54),
                    ),
                  )
                : ListView.builder(
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    itemCount: filtered.length,
                    itemBuilder: (context, index) {
                      final tx = filtered[index];
                      return Card(
                        color: const Color(0xFF1E293B),
                        margin: const EdgeInsets.only(bottom: 10),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                        child: ListTile(
                          onTap: () => _showTxDetails(context, tx),
                          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
                          leading: CircleAvatar(
                            backgroundColor: tx.isCredit
                                ? Colors.green.withOpacity(0.15)
                                : Colors.red.withOpacity(0.15),
                            child: Icon(
                              tx.isCredit ? Icons.arrow_downward : Icons.arrow_upward,
                              color: tx.isCredit ? Colors.greenAccent : Colors.redAccent,
                              size: 20,
                            ),
                          ),
                          title: Text(
                            tx.title,
                            style: const TextStyle(fontWeight: FontWeight.bold, color: Colors.white, fontSize: 14),
                          ),
                          subtitle: Text(
                            "${tx.category} • ${tx.date}",
                            style: const TextStyle(color: Colors.white54, fontSize: 12),
                          ),
                          trailing: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            crossAxisAlignment: CrossAxisAlignment.end,
                            children: [
                              Text(
                                "${tx.isCredit ? '+' : '-'}${tx.currency} ${tx.amount.toStringAsFixed(2)}",
                                style: TextStyle(
                                  fontWeight: FontWeight.bold,
                                  color: tx.isCredit ? Colors.greenAccent : Colors.redAccent,
                                  fontSize: 14,
                                ),
                              ),
                              const SizedBox(height: 4),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                decoration: BoxDecoration(
                                  color: Colors.green.withOpacity(0.2),
                                  borderRadius: BorderRadius.circular(4),
                                ),
                                child: Text(
                                  tx.status,
                                  style: const TextStyle(color: Colors.greenAccent, fontSize: 10, fontWeight: FontWeight.bold),
                                ),
                              ),
                            ],
                          ),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }

  void _showTxDetails(BuildContext context, TransactionModel tx) {
    showModalBottomSheet(
      context: context,
      backgroundColor: const Color(0xFF1E293B),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) {
        return Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Colors.white24,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text("Transaction Details", style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Colors.white)),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(
                      color: Colors.green.withOpacity(0.2),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(tx.status, style: const TextStyle(color: Colors.greenAccent, fontWeight: FontWeight.bold, fontSize: 12)),
                  )
                ],
              ),
              const Divider(color: Colors.white10, height: 24),
              _detailRow("Reference ID", tx.id),
              _detailRow("Description", tx.title),
              _detailRow("Category", tx.category),
              _detailRow("Timestamp", tx.date),
              _detailRow("Gross Amount", "${tx.currency} ${tx.amount.toStringAsFixed(2)}"),
              _detailRow("Transaction Fee", "KES 0.00 (Zero Fee)"),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  onPressed: () {
                    Navigator.pop(context);
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text("Receipt shared successfully.")),
                    );
                  },
                  icon: const Icon(Icons.share, size: 18),
                  label: const Text("Share Official Receipt"),
                ),
              ),
            ],
          ),
        );
      },
    );
  }

  Widget _detailRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6.0),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(color: Colors.white54, fontSize: 13)),
          Text(value, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w600, fontSize: 13)),
        ],
      ),
    );
  }
}
