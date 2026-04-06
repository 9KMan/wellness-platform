# AI Wellness Platform — Implementation Plan

## Project: WellnessOS MVP

**Budget:** $8,500 (Phase 1)  
**Timeline:** 6 weeks  
**Team:** 1 developer (Boos) + TuiNui squad  

---

## Phases

### Phase 1: Foundation (Week 1-2)

**Goal:** Core app + backend running with auth

#### Week 1: Scaffold

| Day | Task | Deliverable |
|-----|------|-------------|
| 1-2 | Project setup (Flutter + NestJS) | Repo created, CI/CD |
| 3-4 | Database schema (Prisma) | Users, PillarProgress, DailyAction |
| 5 | JWT auth (backend) | Login, register, refresh |
| 6-7 | Flutter auth screens | Login, register, splash |

#### Week 2: Core Features

| Day | Task | Deliverable |
|-----|------|-------------|
| 8-9 | Home dashboard UI | 5 action cards, pillar circles |
| 10-11 | API integration | Connect Flutter to NestJS |
| 12-13 | Onboarding flow | Goal selection, preferences |
| 14 | Polish + bug fixes | Working prototype |

**Week 2 Exit Criteria:**
- [ ] User can register/login
- [ ] Dashboard shows 5 placeholder actions
- [ ] Onboarding completes and saves preferences

---

### Phase 2: AI Agent Core (Week 3-4)

**Goal:** Ooddle + pillar agents + protocol engine working

#### Week 3: Agent Architecture

| Day | Task | Deliverable |
|-----|------|-------------|
| 15-16 | Agno setup | Ooddle agent with tools |
| 17-18 | LangGraph workflow | Central orchestrator |
| 19-20 | RAG setup | pgvector + health protocols |
| 21 | Test + debug | Agent working end-to-end |

#### Week 4: Protocol Engine

| Day | Task | Deliverable |
|-----|------|-------------|
| 22-23 | Protocol state machine | Day progression logic |
| 24-25 | Pillar agents | Recovery, Movement, Metabolic |
| 26-27 | Action generation | Daily 5 micro-actions |
| 28 | Integration testing | Full flow test |

**Week 4 Exit Criteria:**
- [ ] Ooddle responds to chat
- [ ] 5 actions generated daily
- [ ] Protocol advances day on completion
- [ ] RAG retrieves relevant health content

---

### Phase 3: Polish + Deployment (Week 5-6)

**Goal:** Shippable MVP with analytics

#### Week 5: Features

| Day | Task | Deliverable |
|-----|------|-------------|
| 29-30 | Progress tracking UI | Charts, stats |
| 31-32 | Push notifications | FCM integration |
| 33-34 | Analytics backend | Aggregations, insights |
| 35 | Flutter polish | Animations, error states |

#### Week 6: Ship

| Day | Task | Deliverable |
|-----|------|-------------|
| 36-37 | Testing | Unit + integration |
| 38-39 | iOS build | TestFlight/App Store |
| 40-41 | Android build | Play Store APK |
| 42 | Deploy | Railway backend, Vercel web |

**Week 6 Exit Criteria:**
- [ ] App on TestFlight
- [ ] Backend deployed
- [ ] Bug count < 5 critical
- [ ] Client sign-off

---

## Squad Coordination

### Agent Assignments

| Agent | Tasks |
|-------|-------|
| **Backend Engineer** | NestJS, Prisma, PostgreSQL, JWT, API |
| **Frontend Engineer** | Flutter screens, state management |
| **AI Engineer** | Agno agents, LangGraph, RAG |
| **QA Engineer** | Tests, bug reports |
| **DevOps** | Docker, CI/CD, deployment |

### Dispatch Order

1. **Week 1-2:** Backend + Frontend (parallel)
2. **Week 3-4:** AI Engineer (sequential after backend)
3. **Week 5-6:** QA + DevOps (parallel with finalization)

---

## Dependencies

### External Services
- OpenAI API ($50-100/month)
- PostgreSQL (Railway free tier)
- Redis (Railway free tier)
- pgvector (self-hosted or cloud)
- Firebase Cloud Messaging (free tier)

### Internal Dependencies
- Health protocols content (create or source)
- Brand guidelines (from client)

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| LLM cost overruns | Redis caching, prompt optimization |
| RAG quality | Manual review of health content |
| Scope creep | SPEC.md is contract, changes = extra |
| Timeline slip | Weekly check-ins, cut non-MVP features |

---

## Success Metrics (MVP)

- [ ] 50+ daily active users in Week 1
- [ ] 70% daily action completion rate
- [ ] < 5 critical bugs at launch
- [ ] Ooddle response time < 3s

---

## Future Phases

### Phase 2: Cognition + Supplements ($3,500)
- Cognition pillar (focus, mood tracking)
- Supplements pillar (protocol suggestions)
- Enhanced personalization

### Phase 3: Marketplace ($3,000)
- Expert profiles
- Product catalog
- Simple checkout

---

## Cost Estimate

| Resource | Monthly Cost |
|----------|-------------|
| OpenAI API | $50-100 |
| Railway (backend) | $5-20 |
| Vercel (web) | $0-20 |
| pgvector | $0-20 |
| FCM | $0 |
| **Total** | **$55-160/month** |
