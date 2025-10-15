# Product Requirements Document (PRD): PrefSense AI

---

## 1. Introduction

### 1.1 Document Overview
This PRD outlines the requirements for **PrefSense AI**, a locally-runnable, web-based AI chat application designed to provide a highly personalized and stateful conversational experience. The core differentiator is its ability to learn and inject user preferences (both personal and conversational) into every subsequent interaction.

### 1.2 Goals & Objectives
| Priority | Goal | Success Metric |
| :--- | :--- | :--- |
| **P1** | Deliver a stable, functional MVP runnable on a user's local machine. | Successful local deployment guide and passing all core acceptance tests. |
| **P1** | Establish a secure and persistent user authentication system. | Zero reported security vulnerabilities on initial login/signup flow. |
| **P1** | Implement the core "Learner" mechanism (Preference Injection). | Demonstrable improvement in AI responses based on preferences set in prior, unrelated chats. |
| **P2** | Provide an intuitive and clean user interface for chat management. | Average time to create a new chat and send a message is as early as possible. |

### 1.3 Target Audience
Individuals who need a **private, persistent, and personalized** AI assistant for daily tasks, creative writing, or knowledge retrieval, and prefer not to rely on cloud-hosted services for their personal data.

---

## 2. Scope & Features

### 2.1 Technology Stack (Fixed)
| Component | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend** | React | Modern, component-based UI development. |
| **Backend** | Python (FastAPI/Flask) | Simplicity, speed, and excellent LLM/API ecosystem. |
| **Database** | SQLite | File-based persistence, ideal for a local-first application. |
| **LLM** | Gemini API | Powerful, multi-turn conversational capabilities. |
| **Auth** | JWT (JSON Web Tokens) | Stateless authentication mechanism suitable for API services. |

### 2.2 Core Feature Requirements (MVP)

| ID | Feature Category | Requirement Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **AUTH.1** | User Authentication | Implement Sign-up (Email/Password), Login, and Logout functionality. | User can securely log in/out; credentials are **hashed** in the DB. |
| **AUTH.2** | Local Key Mgmt. | Require the user to input and store their **Gemini API Key** securely in the local DB. | AI chat is non-functional until a valid API key is stored. |
| **CHAT.1** | Chat Creation | User must be able to create multiple, distinct chat sessions. | New chat sessions appear in the sidebar/list immediately upon creation. |
| **CHAT.2** | Persistent Chats | All chat history must be preserved across user sessions and application restarts. | Closing and reopening the app/browser shows the full message history. |
| **CHAT.3** | Message Handling | Allow users to send messages and receive AI responses. | Messages are displayed in a familiar chat bubble format. |
| **CHAT.4** | Markdown Output | AI responses must be rendered accurately using **Markdown**. | Code blocks, lists, and bold text are correctly displayed on the frontend. |
| **PREF.1** | **Learner Mechanism (Preference Injection)** | The backend must dynamically inject the **User Preference Summary** into the system prompt for *every* LLM call. | AI demonstrates knowledge of a preference (e.g., "I like cats") set in a previous, separate chat session. |
| **PREF.2** | Context Window | The system must include the last **10 messages** from the *current* chat thread to maintain local conversational context. | The AI seamlessly follows up on the previous turn in the conversation. |
| **INFRA.1** | Local Deployment | The entire system (React, Python, SQLite) must be runnable via a simple command (e.g., `python run.py`). | Successful execution on major operating systems (Windows, macOS, Linux). |

---

## 3. Data Model & System Architecture

### 3.1 Data Model (SQLite Schema)
The system will rely on three primary tables:

| Table | Field | Data Type | Notes |
| :--- | :--- | :--- | :--- |
| `users` | `id` | INTEGER | Primary Key |
| | `email` | TEXT | Unique Index, Login ID |
| | `password_hash` | TEXT | Secure Hashed Password |
| | `gemini_api_key` | TEXT | Encrypted/Masked API Key (Optional) |
| | `pref_summary` | TEXT | **The core "Learner" data (JSON/Text)** |
| `chats` | `id` | INTEGER | Primary Key |
| | `user_id` | INTEGER | Foreign Key to `users` |
| | `title` | TEXT | User-editable chat name |
| `messages` | `id` | INTEGER | Primary Key |
| | `chat_id` | INTEGER | Foreign Key to `chats` |
| | `role` | TEXT | `user` or `assistant` |
| | `content` | TEXT | The message content (markdown) |
| | `timestamp` | DATETIME | Message send time |

### 3.2 High-Level Architecture Flow

The system is a monolithic application designed for local execution. The most critical component is the **LLM Gateway Service**:

1.  **Request Ingress:** Frontend sends message request (with JWT) to the Python Backend.
2.  **Context Retrieval:** The LLM Gateway retrieves:
    * Current Conversation History (last 10 turns).
    * **User Preference Summary** (`pref_summary` field from `users` table).
3.  **Prompt Construction:** The Gateway generates a single, comprehensive prompt including:
    * **System Instruction** (to act as PrefSense AI).
    * The **Preference Summary** block.
    * The **Current Chat History** block.
    * The **New User Message**.
4.  **LLM Call:** The complete prompt is sent via the Gemini API using the locally stored key.
5.  **Response & Persistence:** The AI's markdown response is received, saved to the `messages` table, and returned to the frontend.

---

## 4. Non-Functional Requirements (NFRs)

### 4.1 Security
* **Password Storage:** All passwords must be stored using a strong, salted hashing algorithm (e.g., **Bcrypt**).
* **API Key Storage:** The stored Gemini API Key must be handled securely (encrypted/masked) as it grants external access.
* **Authentication:** All backend API endpoints (except login/signup) must be protected by **JWT verification**.

### 4.2 Performance
* **Response Time:** AI responses must begin rendering within **5 seconds** of the user sending a message (dependent on external API performance).
* **Load Time:** Frontend should load and initialize (fetch chat list) in under **2 seconds**.

### 4.3 Maintainability
* **Code Quality:** Adhere to Python (e.g., PEP 8) and React standard linting rules.
* **Dependencies:** Minimize external library dependencies for easier local setup.

---

## 5. Future Considerations (Out of MVP Scope)

The following features are *not* required for the MVP but should be considered for a V2 roadmap:

* **Preference Learner Background Task:** A separate service that asynchronously analyzes chat history and updates the `pref_summary` field.
* **User-Editable Preferences:** A dedicated settings page where the user can manually view and edit the AI's learned preferences.
* **Chat Editing/Deletion:** Ability to modify the chat title or delete an entire thread.
* **File Uploads:** Allowing users to upload files (e.g., PDFs) for contextual conversation.