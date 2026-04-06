import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/auth_provider.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authStateProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Profile'),
      ),
      body: user.when(
        data: (userData) {
          if (userData == null) {
            return const Center(child: Text('Not logged in'));
          }

          return SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: Column(
              children: [
                // Profile Header
                CircleAvatar(
                  radius: 50,
                  backgroundColor: Theme.of(context).colorScheme.primaryContainer,
                  child: Text(
                    userData.name?.substring(0, 1).toUpperCase() ?? 
                    userData.email.substring(0, 1).toUpperCase(),
                    style: Theme.of(context).textTheme.headlineLarge?.copyWith(
                      color: Theme.of(context).colorScheme.onPrimaryContainer,
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Text(
                  userData.name ?? 'User',
                  style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
                Text(
                  userData.email,
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                    color: Colors.grey[600],
                  ),
                ),
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  decoration: BoxDecoration(
                    color: Theme.of(context).colorScheme.primaryContainer,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    'Day ${userData.currentDay} of 30',
                    style: TextStyle(
                      color: Theme.of(context).colorScheme.onPrimaryContainer,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),

                const SizedBox(height: 32),

                // Goals Section
                _SectionTitle(title: 'Your Goals'),
                const SizedBox(height: 12),
                if (userData.goals != null)
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: userData.goals!.entries.map((entry) {
                      if (entry.value) {
                        return Chip(
                          avatar: Icon(
                            _getGoalIcon(entry.key),
                            size: 18,
                          ),
                          label: Text(_getGoalLabel(entry.key)),
                        );
                      }
                      return const SizedBox.shrink();
                    }).toList(),
                  )
                else
                  Text(
                    'No goals set yet',
                    style: TextStyle(color: Colors.grey[600]),
                  ),

                const SizedBox(height: 32),

                // Settings Section
                _SectionTitle(title: 'Settings'),
                const SizedBox(height: 12),
                _SettingsTile(
                  icon: Icons.edit_outlined,
                  title: 'Edit Goals',
                  subtitle: 'Update your wellness goals',
                  onTap: () {
                    // Navigate to goals edit
                  },
                ),
                _SettingsTile(
                  icon: Icons.notifications_outlined,
                  title: 'Notifications',
                  subtitle: 'Manage reminder settings',
                  onTap: () {
                    // Navigate to notifications settings
                  },
                ),
                _SettingsTile(
                  icon: Icons.lock_outline,
                  title: 'Privacy',
                  subtitle: 'Data and privacy settings',
                  onTap: () {
                    // Navigate to privacy settings
                  },
                ),

                const SizedBox(height: 32),

                // Account Section
                _SectionTitle(title: 'Account'),
                const SizedBox(height: 12),
                _SettingsTile(
                  icon: Icons.help_outline,
                  title: 'Help & Support',
                  subtitle: 'FAQs and contact support',
                  onTap: () {},
                ),
                _SettingsTile(
                  icon: Icons.info_outline,
                  title: 'About',
                  subtitle: 'App version 1.0.0',
                  onTap: () {},
                ),
                _SettingsTile(
                  icon: Icons.logout,
                  title: 'Sign Out',
                  subtitle: 'Sign out of your account',
                  textColor: Colors.red,
                  onTap: () {
                    ref.read(authStateProvider.notifier).logout();
                  },
                ),
              ],
            ),
          );
        },
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => Center(child: Text('Error: $e')),
      ),
    );
  }

  IconData _getGoalIcon(String key) {
    switch (key) {
      case 'weight':
        return Icons.monitor_weight_outlined;
      case 'energy':
        return Icons.bolt;
      case 'sleep':
        return Icons.nightlight_outlined;
      case 'focus':
        return Icons.psychology_outlined;
      default:
        return Icons.check_circle_outline;
    }
  }

  String _getGoalLabel(String key) {
    switch (key) {
      case 'weight':
        return 'Weight';
      case 'energy':
        return 'Energy';
      case 'sleep':
        return 'Sleep';
      case 'focus':
        return 'Focus';
      default:
        return key;
    }
  }
}

class _SectionTitle extends StatelessWidget {
  final String title;

  const _SectionTitle({required this.title});

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: Alignment.centerLeft,
      child: Text(
        title,
        style: Theme.of(context).textTheme.titleMedium?.copyWith(
          fontWeight: FontWeight.bold,
          color: Colors.grey[700],
        ),
      ),
    );
  }
}

class _SettingsTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;
  final Color? textColor;

  const _SettingsTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.onTap,
    this.textColor,
  });

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Icon(icon, color: textColor ?? Theme.of(context).colorScheme.primary),
      title: Text(
        title,
        style: TextStyle(color: textColor),
      ),
      subtitle: Text(subtitle),
      trailing: const Icon(Icons.chevron_right),
      onTap: onTap,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
      ),
    );
  }
}
