import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../services/auth_service.dart';
import 'otp_screen.dart';

class AuthScreen extends StatefulWidget {
  const AuthScreen({Key? key}) : super(key: key);

  @override
  State<AuthScreen> createState() => _AuthScreenState();
}

class _AuthScreenState extends State<AuthScreen> {
  bool isRegister = false;
  final nameCtrl = TextEditingController();
  final emailCtrl = TextEditingController(text: 'antonyarunga8@gmail.com');
  final phoneCtrl = TextEditingController(text: '0702398699');
  final passCtrl = TextEditingController(text: 'SecurePay2026!');
  bool isLoading = false;

  void handleSubmit() async {
    setState(() => isLoading = true);
    final auth = Provider.of<AuthService>(context, listen: false);

    if (isRegister) {
      await auth.register(nameCtrl.text, emailCtrl.text, phoneCtrl.text, passCtrl.text);
    } else {
      await auth.login(emailCtrl.text, passCtrl.text);
    }
    if (mounted) {
      setState(() => isLoading = false);
      Navigator.push(
        context,
        MaterialPageRoute(builder: (_) => OtpVerificationScreen(email: emailCtrl.text)),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SizedBox(height: 40),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: Theme.of(context).primaryColor,
                  borderRadius: BorderRadius.circular(16),
                ),
                child: const Icon(Icons.shield, size: 40, color: Colors.white),
              ),
              const SizedBox(height: 24),
              Text(
                isRegister ? "Create Free Wallet Account 💳" : "Welcome Back 👋",
                style: const TextStyle(fontSize: 28, fontWeight: FontWeight.bold, color: Colors.white),
              ),
              const SizedBox(height: 8),
              Text(
                isRegister ? "Join thousands of users on SecurePay" : "Sign in to access your digital mobile wallet",
                style: const TextStyle(color: Colors.white54, fontSize: 14),
              ),
              const SizedBox(height: 32),

              if (isRegister) ...[
                TextField(
                  controller: nameCtrl,
                  decoration: const InputDecoration(labelText: "Full Name", prefixIcon: Icon(Icons.person)),
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: phoneCtrl,
                  decoration: const InputDecoration(labelText: "Phone Number", prefixIcon: Icon(Icons.phone)),
                ),
                const SizedBox(height: 16),
              ],

              TextField(
                controller: emailCtrl,
                decoration: const InputDecoration(labelText: "Email Address", prefixIcon: Icon(Icons.email)),
              ),
              const SizedBox(height: 16),
              TextField(
                controller: passCtrl,
                obscureText: true,
                decoration: const InputDecoration(labelText: "Password", prefixIcon: Icon(Icons.lock)),
              ),
              const SizedBox(height: 24),

              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: isLoading ? null : handleSubmit,
                  child: isLoading
                      ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(color: Colors.white))
                      : Text(isRegister ? "Create Account" : "Sign In"),
                ),
              ),
              const SizedBox(height: 16),

              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    isRegister ? "Already have an account? " : "Don't have an account? ",
                    style: const TextStyle(color: Colors.white54),
                  ),
                  GestureDetector(
                    onTap: () => setState(() => isRegister = !isRegister),
                    child: Text(
                      isRegister ? "Sign In" : "Register",
                      style: TextStyle(color: Theme.of(context).primaryColor, fontWeight: FontWeight.bold),
                    ),
                  )
                ],
              )
            ],
          ),
        ),
      ),
    );
  }
}
