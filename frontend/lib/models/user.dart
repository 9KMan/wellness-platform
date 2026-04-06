import 'package:equatable/equatable.dart';

class User extends Equatable {
  final String id;
  final String email;
  final String? name;
  final String? avatarUrl;
  final int currentDay;
  final Map<String, bool>? goals;
  final String? activityLevel;

  const User({
    required this.id,
    required this.email,
    this.name,
    this.avatarUrl,
    required this.currentDay,
    this.goals,
    this.activityLevel,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      email: json['email'],
      name: json['name'],
      avatarUrl: json['avatarUrl'],
      currentDay: json['currentDay'] ?? 1,
      goals: json['goals'] != null 
          ? Map<String, bool>.from(json['goals']) 
          : null,
      activityLevel: json['activityLevel'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'name': name,
      'avatarUrl': avatarUrl,
      'currentDay': currentDay,
      'goals': goals,
      'activityLevel': activityLevel,
    };
  }

  @override
  List<Object?> get props => [id, email, name, currentDay, goals];
}

class AuthResponse {
  final User user;
  final String accessToken;
  final String refreshToken;

  AuthResponse({
    required this.user,
    required this.accessToken,
    required this.refreshToken,
  });

  factory AuthResponse.fromJson(Map<String, dynamic> json) {
    return AuthResponse(
      user: User.fromJson(json['user']),
      accessToken: json['accessToken'],
      refreshToken: json['refreshToken'],
    );
  }
}
