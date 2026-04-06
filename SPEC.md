# AI Wellness Platform — MVP Specification

## Project Overview

**Name:** AI Wellness Platform (codename: WellnessOS)  
**Core Functionality:** AI-powered personal health operating system with 5 pillars, 30-day protocol engine, and marketplace  
**Target Users:** Health-conscious individuals seeking structured, AI-guided wellness protocols  
**MVP Scope:** 3 pillars (Recovery, Movement, Metabolic) + AI agent + protocol engine  

---

## Architecture

```
Flutter Mobile App (iOS + Android)
    │
    ▼
NestJS Backend API
    │
    ├── User Service (auth, profiles, preferences)
    ├── Protocol Engine (30-day state machine)
    ├── Pillar Service (tracking, recommendations)
    └── Notification Service (FCM)
    │
    ▼
Agno AI Agent Layer
    │
    ├── Ooddle (central orchestrator)
    │   └── LangGraph workflow
    ├── Recovery Agent (sleep, meditation)
    ├── Movement Agent (strength, flexibility)
    └── Metabolic Agent (nutrition, energy)
    │
    ▼
Data Layer
    ├── PostgreSQL (users, tracking, protocol state)
    ├── pgvector (health protocols RAG)
    └── Redis (sessions, cache)
```

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Mobile | Flutter 3.x + Riverpod |
| Backend | NestJS + Prisma + PostgreSQL |
| AI | Agno (Phidata) + LangGraph + OpenAI GPT-4o |
| Vector DB | pgvector |
| Cache | Redis |
| Notifications | Firebase Cloud Messaging |
| Auth | JWT + refresh tokens |
| Deployment | Vercel (web) + Railway (backend) |

---

## Data Models

### User
```
id, email, name, avatar_url,
preferences: { goals, health_conditions, activity_level },
current_day: int (1-30),
created_at, updated_at
```

### ProtocolState
```
id, user_id, current_day, pillar_states: JSON,
completed_actions: JSON[], skipped_actions: JSON[],
adaptation_log: JSON[]
```

### DailyAction
```
id, user_id, day, pillar, action_type,
content, completed, completed_at
```

### PillarProgress
```
id, user_id, pillar, day,
metrics: JSON (sleep_hours, steps, etc.),
notes, created_at
```

---

## AI Agent Design

### Ooddle (Central Agent)

**System Prompt:**
```
You are Ooddle, an AI wellness guide. You help users complete their daily
5 micro-actions across Recovery, Movement, and Metabolic pillars.

You are empathetic, concise, and action-oriented. Never give medical advice.
Always encourage consistency over perfection.
```

**Tools:**
- `get_today_actions(user_id)` → Returns today's 5 micro-actions
- `log_progress(user_id, action_id, data)` → Records completion
- `get_pillar_insights(user_id, pillar)` → Returns pillar analytics
- `update_protocol_state(user_id, adaptations)` → Saves user changes

### Protocol Engine

```
State: { current_day, completed_today[], pillar_states{} }
Transitions:
  - Day complete → advance_day()
  - User skips → adapt_protocol()
  - User struggles → simplify_actions()
```

---

## UI/UX

### Screens

1. **Splash + Onboarding** (3 steps)
   - Goal selection (weight, energy, sleep, focus)
   - Health conditions (optional)
   - Notification preferences

2. **Home Dashboard**
   - Greeting + day progress (e.g., "Day 12 of 30")
   - 5 micro-actions (cards, tappable)
   - AI chat button (Ooddle)
   - Pillar summary (3 circles)

3. **AI Chat (Ooddle)**
   - ChatGPT-style interface
   - Quick actions: "What should I do today?", "I'm struggling with sleep"
   - Voice input support

4. **Pillar Detail**
   - Current pillar focus
   - Today's specific actions
   - Weekly progress chart
   - Tips based on RAG

5. **Profile + Settings**
   - Goals update
   - Notification settings
   - Data export

---

## API Endpoints

### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`

### Users
- `GET /users/me`
- `PATCH /users/me`
- `DELETE /users/me`

### Protocol
- `GET /protocol/current` → Today's state
- `POST /protocol/complete-action` → Mark action done
- `POST /protocol/skip-action` → Skip with reason
- `GET /protocol/progress` → Weekly/monthly stats

### AI Chat
- `POST /chat` → Ooddle conversation
- `GET /chat/history`

### Notifications
- `POST /notifications/register` → FCM token
- `PATCH /notifications/preferences`

---

## MVP Deliverables Checklist

### Week 1-2: Foundation
- [ ] Flutter app with auth flow
- [ ] NestJS backend scaffold
- [ ] PostgreSQL schema + Prisma
- [ ] JWT authentication
- [ ] Basic API endpoints

### Week 3-4: AI Core
- [ ] Ooddle agent (LangGraph)
- [ ] 3 pillar agents (Recovery, Movement, Metabolic)
- [ ] 30-day protocol engine
- [ ] RAG setup (pgvector + health content)
- [ ] Daily action generation

### Week 5-6: Polish
- [ ] Progress tracking UI
- [ ] Push notifications (FCM)
- [ ] Onboarding personalization
- [ ] Analytics dashboard
- [ ] iOS + Android builds
- [ ] Deployment

---

## Non-MVP (Future Phases)

- Cognition pillar
- Supplements pillar
- Marketplace
- Advanced ML personalization
- Social features
- Wearable integrations

---

## Quality Standards

- 80% unit test coverage on backend
- LLM responses logged for quality review
- Error boundaries in Flutter
- Offline support (cache actions locally)
- GDPR-compliant data handling
