import 'package:flutter/material.dart';

class NotificationItem {
  final String id;
  final String title;
  final String description;
  final String time;
  final IconData icon;
  final Color iconColor;
  bool isRead;

  NotificationItem({
    required this.id,
    required this.title,
    required this.description,
    required this.time,
    required this.icon,
    required this.iconColor,
    this.isRead = false,
  });
}

class NotificationsScreen extends StatefulWidget {
  const NotificationsScreen({Key? key}) : super(key: key);

  @override
  State<NotificationsScreen> createState() => _NotificationsScreenState();
}

class _NotificationsScreenState extends State<NotificationsScreen> {
  String _selectedTab = 'All';

  final List<NotificationItem> _notifications = [
    NotificationItem(
      id: 'n1',
      title: 'Money Received',
      description: 'You received KES 5,000.00 from James Mwangi via P2P Transfer.',
      time: '5 mins ago',
      icon: Icons.arrow_downward,
      iconColor: Colors.greenAccent,
      isRead: false,
    ),
    NotificationItem(
      id: 'n2',
      title: 'Security Alert: New Sign-in',
      description: 'New login detected from Mobile App on iPhone 15 Pro, Nairobi.',
      time: '1 hour ago',
      icon: Icons.shield,
      iconColor: Colors.blueAccent,
      isRead: false,
    ),
    NotificationItem(
      id: 'n3',
      title: 'Biometric Shield Enabled',
      description: 'Touch ID / Face ID has been activated for high-value transfers.',
      time: '3 hours ago',
      icon: Icons.fingerprint,
      iconColor: Colors.purpleAccent,
      isRead: false,
    ),
    NotificationItem(
      id: 'n4',
      title: 'KPLC Token Generated',
      description: 'Token 4821-9018-2940-1920 processed for Account 14289012.',
      time: 'Yesterday',
      icon: Icons.electric_bolt,
      iconColor: Colors.amberAccent,
      isRead: true,
    ),
    NotificationItem(
      id: 'n5',
      title: 'Bulk Payroll Disbursed',
      description: 'Monthly payroll of KES 340,000 sent to 3 employees.',
      time: '3 days ago',
      icon: Icons.business_center,
      iconColor: Colors.tealAccent,
      isRead: true,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    List<NotificationItem> displayed = _selectedTab == 'All'
        ? _notifications
        : _notifications.where((n) => !n.isRead).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text("Notifications"),
        elevation: 0,
        actions: [
          TextButton(
            onPressed: () {
              setState(() {
                for (var n in _notifications) {
                  n.isRead = true;
                }
              });
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text("All notifications marked as read.")),
              );
            },
            child: const Text("Mark All Read", style: TextStyle(color: Colors.blueAccent)),
          ),
        ],
      ),
      body: Column(
        children: [
          // Filter Tabs
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16.0, vertical: 8.0),
            child: Row(
              children: ['All', 'Unread'].map((tab) {
                final isSelected = _selectedTab == tab;
                final count = tab == 'All'
                    ? _notifications.length
                    : _notifications.where((n) => !n.isRead).length;

                return Padding(
                  padding: const EdgeInsets.only(right: 8.0),
                  child: ChoiceChip(
                    label: Text("$tab ($count)"),
                    selected: isSelected,
                    onSelected: (_) => setState(() => _selectedTab = tab),
                    selectedColor: Theme.of(context).primaryColor,
                    labelStyle: TextStyle(
                      color: isSelected ? Colors.white : Colors.white70,
                      fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                    ),
                    backgroundColor: const Color(0xFF1E293B),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 8),

          // Notifications List
          Expanded(
            child: displayed.isEmpty
                ? const Center(
                    child: Text("No notifications here. You're all caught up!", style: TextStyle(color: Colors.white54)),
                  )
                : ListView.builder(
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    itemCount: displayed.length,
                    itemBuilder: (context, index) {
                      final item = displayed[index];
                      return Container(
                        margin: const EdgeInsets.only(bottom: 10),
                        decoration: BoxDecoration(
                          color: item.isRead ? const Color(0xFF1E293B) : const Color(0xFF24334C),
                          borderRadius: BorderRadius.circular(14),
                          border: Border.all(
                            color: item.isRead ? Colors.white10 : Colors.blueAccent.withOpacity(0.3),
                          ),
                        ),
                        child: ListTile(
                          onTap: () {
                            setState(() => item.isRead = true);
                          },
                          leading: CircleAvatar(
                            backgroundColor: item.iconColor.withOpacity(0.15),
                            child: Icon(item.icon, color: item.iconColor, size: 22),
                          ),
                          title: Row(
                            children: [
                              Expanded(
                                child: Text(
                                  item.title,
                                  style: TextStyle(
                                    fontWeight: item.isRead ? FontWeight.w600 : FontWeight.bold,
                                    color: Colors.white,
                                    fontSize: 14,
                                  ),
                                ),
                              ),
                              if (!item.isRead)
                                Container(
                                  width: 8,
                                  height: 8,
                                  decoration: const BoxDecoration(
                                    color: Colors.blueAccent,
                                    shape: BoxShape.circle,
                                  ),
                                ),
                            ],
                          ),
                          subtitle: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const SizedBox(height: 4),
                              Text(
                                item.description,
                                style: const TextStyle(color: Colors.white70, fontSize: 12),
                              ),
                              const SizedBox(height: 6),
                              Text(
                                item.time,
                                style: const TextStyle(color: Colors.white38, fontSize: 11),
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
}
