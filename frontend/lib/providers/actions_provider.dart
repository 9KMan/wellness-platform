import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../models/daily_action.dart';
import '../services/api_service.dart';

final actionsProvider = StateNotifierProvider<ActionsNotifier, AsyncValue<List<DailyAction>>>((ref) {
  return ActionsNotifier(ref);
});

class ActionsNotifier extends StateNotifier<AsyncValue<List<DailyAction>>> {
  final Ref ref;

  ActionsNotifier(this.ref) : super(const AsyncValue.loading()) {
    loadTodayActions();
  }

  Future<void> loadTodayActions() async {
    state = const AsyncValue.loading();
    
    try {
      final api = ref.read(apiServiceProvider);
      final response = await api.getTodayActions();
      final actions = (response['actions'] as List)
          .map((json) => DailyAction.fromJson(json))
          .toList();
      state = AsyncValue.data(actions);
    } catch (e, st) {
      state = AsyncValue.error(e, st);
    }
  }

  Future<void> completeAction(String actionId, Pillar pillar) async {
    final api = ref.read(apiServiceProvider);
    
    try {
      await api.completeAction(
        actionId: actionId,
        pillar: pillar.name.toUpperCase(),
      );
      
      // Update local state
      state.whenData((actions) {
        final updated = actions.map((action) {
          if (action.id == actionId) {
            return action.copyWith(
              completed: true,
              completedAt: DateTime.now(),
            );
          }
          return action;
        }).toList();
        
        state = AsyncValue.data(updated);
      });
    } catch (e) {
      // Handle error
      rethrow;
    }
  }

  Future<void> skipAction(String actionId, Pillar pillar, String reason) async {
    final api = ref.read(apiServiceProvider);
    
    try {
      await api.skipAction(
        actionId: actionId,
        pillar: pillar.name.toUpperCase(),
        reason: reason,
      );
      
      // Update local state
      state.whenData((actions) {
        final updated = actions.map((action) {
          if (action.id == actionId) {
            return action.copyWith(
              skipped: true,
              skipReason: reason,
            );
          }
          return action;
        }).toList();
        
        state = AsyncValue.data(updated);
      });
    } catch (e) {
      rethrow;
    }
  }
}

// Derived providers
final completedActionsCount = Provider<int>((ref) {
  final actions = ref.watch(actionsProvider);
  return actions.when(
    data: (list) => list.where((a) => a.completed).length,
    loading: () => 0,
    error: (_, __) => 0,
  );
});

final totalActionsCount = Provider<int>((ref) {
  final actions = ref.watch(actionsProvider);
  return actions.when(
    data: (list) => list.length,
    loading: () => 0,
    error: (_, __) => 0,
  );
});
