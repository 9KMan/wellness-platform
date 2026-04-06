import 'package:equatable/equatable.dart';

enum Pillar {
  recovery,
  movement,
  metabolic,
  cognition,
  supplements;

  String get displayName {
    switch (this) {
      case Pillar.recovery:
        return 'Recovery';
      case Pillar.movement:
        return 'Movement';
      case Pillar.metabolic:
        return 'Metabolic';
      case Pillar.cognition:
        return 'Cognition';
      case Pillar.supplements:
        return 'Supplements';
    }
  }

  String get icon {
    switch (this) {
      case Pillar.recovery:
        return '🌙';
      case Pillar.movement:
        return '🏃';
      case Pillar.metabolic:
        return '🍎';
      case Pillar.cognition:
        return '🧠';
      case Pillar.supplements:
        return '💊';
    }
  }
}

class DailyAction extends Equatable {
  final String id;
  final int day;
  final Pillar pillar;
  final String actionType;
  final String title;
  final String? description;
  final int? duration;
  final bool completed;
  final bool skipped;
  final String? skipReason;
  final DateTime? completedAt;

  const DailyAction({
    required this.id,
    required this.day,
    required this.pillar,
    required this.actionType,
    required this.title,
    this.description,
    this.duration,
    required this.completed,
    required this.skipped,
    this.skipReason,
    this.completedAt,
  });

  factory DailyAction.fromJson(Map<String, dynamic> json) {
    return DailyAction(
      id: json['id'],
      day: json['day'],
      pillar: _parsePillar(json['pillar']),
      actionType: json['actionType'],
      title: json['title'],
      description: json['description'],
      duration: json['duration'],
      completed: json['completed'] ?? false,
      skipped: json['skipped'] ?? false,
      skipReason: json['skipReason'],
      completedAt: json['completedAt'] != null 
          ? DateTime.parse(json['completedAt']) 
          : null,
    );
  }

  static Pillar _parsePillar(String pillar) {
    switch (pillar.toUpperCase()) {
      case 'RECOVERY':
        return Pillar.recovery;
      case 'MOVEMENT':
        return Pillar.movement;
      case 'METABOLIC':
        return Pillar.metabolic;
      case 'COGNITION':
        return Pillar.cognition;
      case 'SUPPLEMENTS':
        return Pillar.supplements;
      default:
        return Pillar.recovery;
    }
  }

  DailyAction copyWith({
    bool? completed,
    bool? skipped,
    String? skipReason,
    DateTime? completedAt,
  }) {
    return DailyAction(
      id: id,
      day: day,
      pillar: pillar,
      actionType: actionType,
      title: title,
      description: description,
      duration: duration,
      completed: completed ?? this.completed,
      skipped: skipped ?? this.skipped,
      skipReason: skipReason ?? this.skipReason,
      completedAt: completedAt ?? this.completedAt,
    );
  }

  @override
  List<Object?> get props => [id, day, pillar, actionType, completed, skipped];
}
