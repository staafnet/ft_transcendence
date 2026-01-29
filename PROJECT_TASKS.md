# ft_transcendence - Lista Zadań

## OBOWIĄZKOWE (MANDATORY)

### Podstawy
- [ ] Frontend + Backend + Baza danych (web application)
- [ ] Użycie Git z czytelnymi commitami od wszystkich członków zespołu
- [ ] Deployment z Dockerem/Podmanem (uruchomienie jedną komendą)
- [ ] Kompatybilność z najnowszym Google Chrome
- [ ] Brak błędów w konsoli przeglądarki
- [ ] Strony Privacy Policy i Terms of Service (dostępne, z treścią)
- [ ] Wsparcie dla wielu użytkowników jednocześnie

### Wymagania techniczne
- [ ] Frontend responsywny + CSS framework (Tailwind/Bootstrap/itp.)
- [ ] Credentials w .env (z .env.example)
- [ ] Baza danych z jasnym schema i relacjami
- [ ] System zarządzania użytkownikami (rejestracja/logowanie, hasła zahashowane)
- [ ] Walidacja formularzy (frontend + backend)
- [ ] HTTPS wszędzie w backendzie

### Organizacja zespołu
- [ ] Przypisanie ról: Product Owner, Project Manager/Scrum Master, Technical Lead, Developers
- [ ] Dokumentacja ról w README.md
- [ ] Regularna komunikacja (spotkania, task tracking)

---

## MODUŁY (14 punktów minimum)

### WEB

#### Major Modules (2 punkty każdy)
- [ ] **[2pt]** Framework frontend + backend
- [ ] **[2pt]** WebSockets/real-time features
- [ ] **[2pt]** User interaction (chat, profile, friends system)
- [ ] **[2pt]** Public API (5+ endpointów, dokumentacja, rate limiting, API key)

#### Minor Modules (1 punkt każdy)
- [ ] **[1pt]** Framework frontend
- [ ] **[1pt]** Framework backend
- [ ] **[1pt]** ORM dla bazy danych
- [ ] **[1pt]** System notyfikacji (create/update/delete)
- [ ] **[1pt]** Real-time collaborative features (shared workspaces, live editing)
- [ ] **[1pt]** Server-Side Rendering (SSR)
- [ ] **[1pt]** Progressive Web App (PWA) z offline support
- [ ] **[1pt]** Custom design system (10+ reusable komponentów)
- [ ] **[1pt]** Zaawansowane wyszukiwanie (filtry, sorting, pagination)
- [ ] **[1pt]** System upload/zarządzania plikami

---

### ACCESSIBILITY & INTERNATIONALIZATION

#### Major Modules
- [ ] **[2pt]** WCAG 2.1 AA compliance (screen reader, keyboard navigation)

#### Minor Modules
- [ ] **[1pt]** Wsparcie 3+ języków (i18n system)
- [ ] **[1pt]** Wsparcie RTL (arabski/hebrajski)
- [ ] **[1pt]** Wsparcie 2+ dodatkowych przeglądarek (Firefox, Safari, Edge)

---

### USER MANAGEMENT

#### Major Modules
- [ ] **[2pt]** Standardowe zarządzanie użytkownikami (update profilu, avatar, friends, status online)
- [ ] **[2pt]** Zaawansowane uprawnienia (CRUD użytkowników, role: admin/user/guest/moderator)
- [ ] **[2pt]** System organizacji (create/edit/delete, dodawanie/usuwanie użytkowników)

#### Minor Modules
- [ ] **[1pt]** Statystyki gier + historia meczów **(wymaga gry)**
- [ ] **[1pt]** OAuth 2.0 (Google/GitHub/42)
- [ ] **[1pt]** 2FA (Two-Factor Authentication)
- [ ] **[1pt]** User activity analytics dashboard

---

### ARTIFICIAL INTELLIGENCE

#### Major Modules
- [ ] **[2pt]** AI przeciwnik w grze **(wymaga gry)**
- [ ] **[2pt]** RAG system (Retrieval-Augmented Generation)
- [ ] **[2pt]** LLM interface (generowanie tekstu/obrazów)
- [ ] **[2pt]** System rekomendacji (machine learning)

#### Minor Modules
- [ ] **[1pt]** AI moderacja treści (auto moderation/deletion/warning)
- [ ] **[1pt]** Integracja głosowa/mowa
- [ ] **[1pt]** Analiza sentymentu dla user-generated content
- [ ] **[1pt]** Rozpoznawanie obrazów + tagowanie

---

### CYBERSECURITY

#### Major Modules
- [ ] **[2pt]** WAF/ModSecurity (hardened) + HashiCorp Vault dla secrets

---

### GAMING & USER EXPERIENCE

#### Major Modules
- [ ] **[2pt]** Web-based game (multiplayer, live matches, 2D/3D)
- [ ] **[2pt]** Remote players (2 graczy na odległych komputerach)
- [ ] **[2pt]** Multiplayer 3+ graczy **(wymaga gry)**
- [ ] **[2pt]** Druga gra + historia + matchmaking **(wymaga pierwszej gry)**
- [ ] **[2pt]** Zaawansowana grafika 3D (Three.js/Babylon.js)

#### Minor Modules
- [ ] **[1pt]** Zaawansowany chat (blokowanie, invite do gier, notyfikacje, chat history) **(wymaga basic chat)**
- [ ] **[1pt]** System turniejowy (bracket, matchmaking) **(wymaga gry)**
- [ ] **[1pt]** Customizacja gry (power-upy, mapy, settings) **(wymaga gry)**
- [ ] **[1pt]** System gamifikacji (achievements/badges/leaderboards/XP/challenges - min 3)
- [ ] **[1pt]** Spectator mode **(wymaga gry)**

---

### DEVOPS

#### Major Modules
- [ ] **[2pt]** ELK stack (Elasticsearch, Logstash, Kibana)
- [ ] **[2pt]** Monitoring (Prometheus + Grafana + alerting)
- [ ] **[2pt]** Backend jako mikroservisy

#### Minor Modules
- [ ] **[1pt]** Health check + status page + automated backups

---

### DATA & ANALYTICS

#### Major Modules
- [ ] **[2pt]** Zaawansowany analytics dashboard (wykresy, real-time, export)

#### Minor Modules
- [ ] **[1pt]** Data export/import (JSON, CSV, XML)
- [ ] **[1pt]** GDPR compliance (request data, deletion, export)

---

### BLOCKCHAIN

#### Major Modules
- [ ] **[2pt]** Tournament scores na blockchain (Avalanche + Solidity)

#### Minor Modules
- [ ] **[1pt]** ICP backend (Internet Computer Protocol) **(niekompatybilny z SSR)**

---

### MODULES OF CHOICE

#### Major/Minor Modules
- [ ] **[2pt]** Custom Major module (własny pomysł + uzasadnienie w README)
- [ ] **[1pt]** Custom Minor module (mniejszy scope + uzasadnienie w README)

---

## README.MD - WYMAGANE SEKCJE

- [ ] Pierwsza linia: *"This project has been created as part of the 42 curriculum by <login1>, <login2>, ..."*
- [ ] **Description**: nazwa projektu, cel, overview, kluczowe features
- [ ] **Instructions**: prerequisites, step-by-step uruchomienie, .env setup
- [ ] **Resources**: dokumentacja, tutoriale, jak użyto AI (dla jakich zadań)
- [ ] **Team Information**: 
  - Role każdego członka (PO, PM, Tech Lead, Developer)
  - Responsibilities każdego członka
- [ ] **Project Management**: 
  - Organizacja pracy (task distribution, meetings)
  - Narzędzia (GitHub Issues/Trello/etc)
  - Komunikacja (Discord/Slack/etc)
- [ ] **Technical Stack**: 
  - Frontend technologies + frameworks
  - Backend technologies + frameworks
  - Database system + uzasadnienie wyboru
  - Inne ważne tech/libraries
  - Uzasadnienie wyborów technicznych
- [ ] **Database Schema**: 
  - Visual representation/diagram struktury
  - Tabele/collections i relacje
  - Key fields i data types
- [ ] **Features List**: 
  - Kompletna lista features
  - Kto pracował nad każdym feature
  - Opis funkcjonalności
- [ ] **Modules**: 
  - Lista wszystkich wybranych modułów (Major + Minor)
  - Obliczenie punktów (Major=2, Minor=1)
  - Uzasadnienie wyboru każdego modułu
  - Implementacja każdego modułu
  - Kto pracował nad każdym modułem
- [ ] **Individual Contributions**: 
  - Szczegółowy breakdown wkładu każdego członka
  - Konkretne features/modules/komponenty
  - Wyzwania i jak je rozwiązano
- [ ] README w języku **angielskim**

---

## PRZYKŁADOWE KOMBINACJE MODUŁÓW

### Przykład 1: Pong Game (14 punktów)
- Gaming: Web game (2) + Remote players (2) + Tournament (1) + Customization (1) = **6pt**
- User Management: Standard (2) + OAuth (1) = **3pt**
- Web: Frameworks (2) + ORM (1) = **3pt**
- AI: AI Opponent (2) = **2pt**
- **TOTAL: 14 punktów**

### Przykład 2: Social Network (14 punktów)
- Web: Frameworks (2) + User interaction (2) + Real-time features (2) + Notifications (1) + File upload (1) = **8pt**
- User Management: Standard (2) + OAuth (1) = **3pt**
- Gaming: Gamification system (1) = **1pt**
- Data: Advanced search (1) + Analytics dashboard (2) = **3pt**
- **TOTAL: 17 punktów** (safety margin)

### Przykład 3: Collaborative Platform (15 punktów)
- Web: Frameworks (2) + Real-time features (2) + Real-time collaborative (1) + ORM (1) = **6pt**
- User Management: Standard (2) + Organizations (2) + Advanced permissions (2) = **6pt**
- Web: File upload (1) + Notifications (1) = **2pt**
- Data: GDPR compliance (1) = **1pt**
- **TOTAL: 15 punktów**

---

##WAŻNE UWAGI

⚠️ **Zależności między modułami:**
- Gaming modules (AI, Tournament, Customization, Spectator, Multiplayer 3+, druga gra) wymagają **co najmniej jednej gry**
- Game Statistics wymaga **gry**
- Advanced chat wymaga **basic chat** z User interaction
- SSR jest **niekompatybilny** z ICP blockchain backend

⚠️ **Podczas ewaluacji:**
- Musicie zademonstrować każdy zadeklarowany moduł
- Tylko w pełni funkcjonalne moduły liczą się do punktów
- Niefunkcjonalne/niekompletne moduły = 0 punktów
- Wszyscy członkowie zespołu muszą umieć wyjaśnić projekt i swój wkład

⚠️ **Rekomendacje:**
- Celujcie w więcej niż 14 punktów (safety margin)
- Wybierajcie moduły, które dobrze współpracują
- Planujcie spójną aplikację, nie zbiór losowych features
- Regularnie commitujcie z czytelnymi wiadomościami
- Dokumentujcie decyzje techniczne

---

## OBLICZANIE PUNKTÓW

**Suma punktów: ___ / 14 (minimum)**

| Kategoria | Moduł | Punkty |
|-----------|-------|--------|
|           |       |        |
|           |       |        |
| **TOTAL** |       | **__** |
