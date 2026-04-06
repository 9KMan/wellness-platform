import 'package:flutter/material.dart';
import '../models/daily_action.dart';

class PillarProgressWidget extends StatelessWidget {
  const PillarProgressWidget({super.key});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceEvenly,
      children: [
        _PillarCircle(
          pillar: Pillar.recovery,
          progress: 0.75, // Mock data
          color: Colors.indigo,
        ),
        _PillarCircle(
          pillar: Pillar.movement,
          progress: 0.5,
          color: Colors.orange,
        ),
        _PillarCircle(
          pillar: Pillar.metabolic,
          progress: 0.9,
          color: Colors.green,
        ),
      ],
    );
  }
}

class _PillarCircle extends StatelessWidget {
  final Pillar pillar;
  final double progress;
  final Color color;

  const _PillarCircle({
    required this.pillar,
    required this.progress,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        SizedBox(
          width: 64,
          height: 64,
          child: Stack(
            fit: StackFit.expand,
            children: [
              CircularProgressIndicator(
                value: progress,
                strokeWidth: 6,
                backgroundColor: color.withOpacity(0.2),
                valueColor: AlwaysStoppedAnimation<Color>(color),
              ),
              Center(
                child: Text(
                  pillar.icon,
                  style: const TextStyle(fontSize: 24),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 8),
        Text(
          pillar.displayName,
          style: Theme.of(context).textTheme.bodySmall?.copyWith(
            fontWeight: FontWeight.w500,
          ),
        ),
        Text(
          '${(progress * 100).round()}%',
          style: Theme.of(context).textTheme.bodySmall?.copyWith(
            color: color,
            fontWeight: FontWeight.bold,
          ),
        ),
      ],
    );
  }
}
