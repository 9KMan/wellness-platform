import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

final apiServiceProvider = Provider<ApiService>((ref) {
  return ApiService();
});

final dioProvider = Provider<Dio>((ref) {
  final dio = Dio(BaseOptions(
    baseUrl: 'http://localhost:3000',
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 10),
    headers: {
      'Content-Type': 'application/json',
    },
  ));

  dio.interceptors.add(AuthInterceptor(ref));
  dio.interceptors.add(LogInterceptor(
    requestBody: true,
    responseBody: true,
  ));

  return dio;
});

class AuthInterceptor extends Interceptor {
  final Ref ref;

  AuthInterceptor(this.ref);

  @override
  void onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    final storage = const FlutterSecureStorage();
    final token = await storage.read(key: 'access_token');
    
    if (token != null) {
      options.headers['Authorization'] = 'Bearer $token';
    }
    
    handler.next(options);
  }

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    if (err.response?.statusCode == 401) {
      // Token expired, try to refresh
      // For now, just pass the error
    }
    handler.next(err);
  }
}

class ApiService {
  late final Dio _dio;

  ApiService() {
    _dio = Dio(BaseOptions(
      baseUrl: 'http://localhost:3000',
      connectTimeout: const Duration(seconds: 10),
      receiveTimeout: const Duration(seconds: 10),
    ));
  }

  // Auth endpoints
  Future<Map<String, dynamic>> register({
    required String email,
    required String password,
    String? name,
    Map<String, bool>? goals,
  }) async {
    final response = await _dio.post('/auth/register', data: {
      'email': email,
      'password': password,
      'name': name,
      'goals': goals,
    });
    return response.data;
  }

  Future<Map<String, dynamic>> login({
    required String email,
    required String password,
  }) async {
    final response = await _dio.post('/auth/login', data: {
      'email': email,
      'password': password,
    });
    return response.data;
  }

  Future<Map<String, dynamic>> refreshToken(String refreshToken) async {
    final response = await _dio.post('/auth/refresh', data: {
      'refreshToken': refreshToken,
    });
    return response.data;
  }

  // User endpoints
  Future<Map<String, dynamic>> getMe() async {
    final response = await _dio.get('/users/me');
    return response.data;
  }

  Future<Map<String, dynamic>> updatePreferences({
    Map<String, bool>? goals,
    String? activityLevel,
  }) async {
    final response = await _dio.patch('/users/me/preferences', data: {
      if (goals != null) 'goals': goals,
      if (activityLevel != null) 'activityLevel': activityLevel,
    });
    return response.data;
  }

  // Protocol endpoints
  Future<Map<String, dynamic>> getProtocolState() async {
    final response = await _dio.get('/protocol/current');
    return response.data;
  }

  Future<Map<String, dynamic>> completeAction({
    required String actionId,
    required String pillar,
  }) async {
    final response = await _dio.post('/protocol/complete-action', data: {
      'actionId': actionId,
      'pillar': pillar,
    });
    return response.data;
  }

  Future<Map<String, dynamic>> skipAction({
    required String actionId,
    required String pillar,
    required String reason,
  }) async {
    final response = await _dio.post('/protocol/skip-action', data: {
      'actionId': actionId,
      'pillar': pillar,
      'reason': reason,
    });
    return response.data;
  }

  Future<Map<String, dynamic>> getProgress({int days = 7}) async {
    final response = await _dio.get('/protocol/progress', queryParameters: {
      'days': days,
    });
    return response.data;
  }

  // Actions endpoints
  Future<Map<String, dynamic>> getTodayActions() async {
    final response = await _dio.get('/actions/today');
    return response.data;
  }

  // Chat endpoints
  Future<Map<String, dynamic>> chat(String message) async {
    final response = await _dio.post('/chat', data: {
      'message': message,
    });
    return response.data;
  }

  Future<List<Map<String, dynamic>>> getChatHistory({int limit = 50}) async {
    final response = await _dio.get('/chat/history', queryParameters: {
      'limit': limit,
    });
    return List<Map<String, dynamic>>.from(response.data['messages']);
  }
}
