import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/daily_action.dart';
import '../providers/actions_provider.dart';

class ActionCard extends ConsumerWidget {
  final DailyAction action;

  const ActionCard({super.key, required this.action});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final isCompleted = action.completed;
    final isSkipped = action.skipped;
    final isPending = !isCompleted && !isSkipped;

    return Card(
      elevation: isPending ? 2 : 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: isCompleted
            ? BorderSide(color: Colors.green.shade300, width: 2)
            : isSkipped
                ? BorderSide(color: Colors.grey.shade300, width: 1)
                : BorderSide.none,
      ),
      child: InkWell(
        onTap: isPending
            ? () => _showCompleteDialog(context, ref)
            : null,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              // Pillar Icon
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  color: isCompleted
                      ? Colors.green.shade100
                      : isSkipped
                          ? Colors.grey.shade100
                          : _getPillarColor(action.pillar).withOpacity(0.1),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: Center(
                  child: Text(
                    action.pillar.icon,
                    style: const TextStyle(fontSize: 24),
                  ),
                ),
              ),
              const SizedBox(width: 16),
              
              // Content
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: Text(
                            action.title,
                            style: Theme.of(context).textTheme.titleMedium?.copyWith(
                              fontWeight: FontWeight.w600,
                              decoration: isCompleted
                                  ? TextDecoration.lineThrough
                                  : null,
                              color: isSkipped ? Colors.grey : null,
                            ),
                          ),
                        ),
                        if (isCompleted)
                          Icon(Icons.check_circle, color: Colors.green.shade600, size: 20),
                        if (isSkipped)
                          Icon(Icons.skip_next, color: Colors.grey.shade400, size: 20),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      action.description ?? action.pillar.displayName,
                      style: Theme.of(context).textTheme.bodySmall?.copyWith(
                        color: Colors.grey[600],
                      ),
                    ),
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: _getPillarColor(action.pillar).withOpacity(0.1),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            action.pillar.displayName,
                            style: TextStyle(
                              fontSize: 12,
                              color: _getPillarColor(action.pillar),
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ),
                        if (action.duration != null) ...[
                          const SizedBox(width: 8),
                          Icon(Icons.timer_outlined, size: 14, color: Colors.grey[500]),
                          const SizedBox(width: 4),
                          Text(
                            '${action.duration} min',
                            style: TextStyle(
                              fontSize: 12,
                              color: Colors.grey[500],
                            ),
                          ),
                        ],
                      ],
                    ),
                  ],
                ),
              ),
              
              // Actions
              if (isPending)
                PopupMenuButton<String>(
                  onSelected: (value) {
                    if (value == 'complete') {
                      ref.read(actionsProvider.notifier).completeAction(
                        action.id,
                        action.pillar,
                      );
                    } else if (value == 'skip') {
                      _showSkipDialog(context, ref);
                    }
                  },
                  itemBuilder: (context) => [
                    const PopupMenuItem(
                      value: 'complete',
                      child: Row(
                        children: [
                          Icon(Icons.check, color: Colors.green),
                          SizedBox(width: 8),
                          Text('Complete'),
                        ],
                      ),
                    ),
                    const PopupMenuItem(
                      value: 'skip',
                      child: Row(
                        children: [
                          Icon(Icons.skip_next, color: Colors.orange),
                          SizedBox(width: 8),
                          Text('Skip'),
                        ],
                      ),
                    ),
                  ],
                ),
            ],
          ),
        ),
      ),
    );
  }

  Color _getPillarColor(Pillar pillar) {
    switch (pillar) {
      case Pillar.recovery:
        return Colors.indigo;
      case Pillar.movement:
        return Colors.orange;
      case Pillar.metabolic:
        return Colors.green;
      case Pillar.cognition:
        return Colors.purple;
      case Pillar.supplements:
        return Colors.teal;
    }
  }

  void _showCompleteDialog(BuildContext context, WidgetRef ref) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Complete Action'),
        content: Text('Mark "${action.title}" as completed?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () {
              ref.read(actionsProvider.notifier).completeAction(
                action.id,
                action.pillar,
              );
              Navigator.pop(context);
            },
            child: const Text('Complete'),
          ),
        ],
      ),
    );
  }

  void _showSkipDialog(BuildContext context, WidgetRef ref) {
    final reasonController = TextEditingController();
    
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Skip Action'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('Why are you skipping "${action.title}"?'),
            const SizedBox(height: 16),
            TextField(
              controller: reasonController,
              decoration: const InputDecoration(
                hintText: 'e.g., Too tired, No time...',
                border: OutlineInputBorder(),
              ),
              maxLines: 2,
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () {
              ref.read(actionsProvider.notifier).skipAction(
                action.id,
                action.pillar,
                reasonController.text.isNotEmpty 
                    ? reasonController.text 
                    : 'Skipped',
              );
              Navigator.pop(context);
            },
            child: const Text('Skip'),
          ),
        ],
      ),
    );
  }
}
