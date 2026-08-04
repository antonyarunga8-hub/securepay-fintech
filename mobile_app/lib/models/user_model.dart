class UserModel {
  final String id;
  final String name;
  final String email;
  final String phone;
  final String role;
  final double balanceKes;
  final double balanceUsd;
  final double balanceEur;
  final double balanceGbp;

  UserModel({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
    required this.role,
    this.balanceKes = 142500.0,
    this.balanceUsd = 1100.0,
    this.balanceEur = 650.0,
    this.balanceGbp = 420.0,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'] ?? 'usr_1',
      name: json['name'] ?? 'Antony Arunga',
      email: json['email'] ?? 'antonyarunga8@gmail.com',
      phone: json['phone'] ?? '0702398699',
      role: json['role'] ?? 'User',
      balanceKes: (json['balanceKes'] ?? 142500.0).toDouble(),
      balanceUsd: (json['balanceUsd'] ?? 1100.0).toDouble(),
      balanceEur: (json['balanceEur'] ?? 650.0).toDouble(),
      balanceGbp: (json['balanceGbp'] ?? 420.0).toDouble(),
    );
  }

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'email': email,
        'phone': phone,
        'role': role,
        'balanceKes': balanceKes,
        'balanceUsd': balanceUsd,
        'balanceEur': balanceEur,
        'balanceGbp': balanceGbp,
      };
}
