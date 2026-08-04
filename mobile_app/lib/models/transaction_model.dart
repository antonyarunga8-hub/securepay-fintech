class TransactionModel {
  final String id;
  final String title;
  final String category;
  final double amount;
  final String currency;
  final String date;
  final bool isCredit;
  final String status;

  TransactionModel({
    required this.id,
    required this.title,
    required this.category,
    required this.amount,
    required this.currency,
    required this.date,
    required this.isCredit,
    required this.status,
  });

  factory TransactionModel.fromJson(Map<String, dynamic> json) {
    return TransactionModel(
      id: json['id'] ?? '',
      title: json['title'] ?? 'Transfer',
      category: json['category'] ?? 'P2P',
      amount: (json['amount'] ?? 0.0).toDouble(),
      currency: json['currency'] ?? 'KES',
      date: json['date'] ?? 'Today',
      isCredit: json['isCredit'] ?? false,
      status: json['status'] ?? 'Completed',
    );
  }
}
