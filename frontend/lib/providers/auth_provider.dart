import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../models/user.dart';
import '../services/api_service.dart';

final authStateProvider = StateNotifierProvider<AuthNotifier, AsyncValue<User?>>((ref) {
  return AuthNotifier(ref);
});

class AuthNotifier extends StateNotifier<AsyncValue<User?>> {
  final Ref ref;
  final _storage = const FlutterSecureStorage();

  AuthNotifier(this.ref) : super(const AsyncValue.loading()) {
    _checkAuth();
  }

  Future<void> _checkAuth() async {
    try {
      final token = await _storage.read(key: 'access_token');
      if (token == null) {
        state = const AsyncValue.data(null);
        return;
      }

      final api = ref.read(apiServiceProvider);
      final userData = await api.getMe();
      state = AsyncValue.data(User.fromJson(userData));
    } catch (e, st) {
      state = AsyncValue.error(e, st);
    }
  }

  Future<void> register({
    required String email,
    required String password,
    String? name,
    Map<String, bool>? goals,
  }) async {
    state = const AsyncValue.loading();
    
    try {
      final api = ref.read(apiServiceProvider);
      final response = await api.register(
        email: email,
        password: password,
        name: name,
        goals: goals,
      );

      await _storage.write(key: 'access_token', value: response['accessToken']);
      await _storage.write(key: 'refresh_token', value: response['refreshToken']);

      state = AsyncValue.data(User.fromJson(response['user']));
    } catch (e, st) {
      state = AsyncValue.error(e, st);
    }
  }

  Future<void> login({
    required String email,
    required String password,
  }) async {
    state = const AsyncValue.loading();
    
    try {
      final api = ref.read(apiServiceProvider);
      final response = await api.login(
        email: email,
        password: password,
      );

      await _storage.write(key: 'access_token', value: response['accessToken']);
      await _storage.write(key: 'refresh_token', value: response['refreshToken']);

      state = AsyncValue.data(User.fromJson(response['user']));
    } catch (e, st) {
      state = AsyncValue.error(e, st);
    }
  }

  Future<void> logout() async {
    await _storage.delete(key: 'access_token');
    await _storage.delete(key: 'refresh_token');
    state = const AsyncValue.data(null);
  }

  Future<void> updatePreferences({
    Map<String, bool>? goals,
    String? activityLevel,
  }) async {
    try {
      final api = ref.read(apiServiceProvider);
      await api.updatePreferences(
        goals: goals,
        activityLevel: activityLevel,
      );
      
      // Refresh user data
      await _checkAuth();
    } catch (e) {
      // Handle error
    }
  }
}
