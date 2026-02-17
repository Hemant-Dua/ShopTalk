# **Requirements Document — Voice Command Shopping Assistant (MVP)**

## 1. Objective

Build a minimal, production-ready **voice-driven shopping list application** that allows users to manage a shopping list using natural language voice commands and receive basic smart suggestions.

Success = correct voice recognition, accurate list updates, clean UX, deployable app.

---

## 2. In Scope (MVP)

### 2.1 Voice Input

**Functional Requirements**

* User can trigger voice input via a microphone button
* Application converts speech to text in real time
* Application processes English voice commands

**Supported Voice Commands**

* Add item:

  * “Add milk”
  * “Add 2 apples”
* Remove item:

  * “Remove milk”
* View list:

  * “Show my list”

**Constraints**

* English language only
* Browser-based speech recognition

---

### 2.2 Natural Language Processing

**Functional Requirements**

* System extracts:

  * Intent: add / remove / view
  * Item name
  * Quantity (optional, default = 1)

**Implementation Scope**

* Rule-based parsing (keywords + patterns)
* No ML model training required

---

### 2.3 Shopping List Management

**Data Model**

```json
{
  "item": "milk",
  "quantity": 2,
  "category": "dairy",
  "addedAt": "timestamp"
}
```

**Functional Requirements**

* Add item to list
* Remove item from list
* Update quantity if item already exists
* Persist list data during session

---

### 2.4 Item Categorization

**Functional Requirements**

* Automatically assign category based on predefined mapping

**Example Categories**

* Dairy
* Produce
* Snacks
* Beverages
* Household

**Constraints**

* Static category mapping only

---

### 2.5 Smart Suggestions

**Functional Requirements**

* Suggest items based on:

  * Previously added items
  * Simple frequency logic

**Suggestion Rules**

* If an item is added ≥2 times → eligible for suggestion
* Seasonal suggestions from static list

**Constraints**

* No predictive ML models
* Suggestions displayed as text hints

---

### 2.6 UI / UX

**Functional Requirements**

* Single-page interface
* Microphone button to start voice input
* Shopping list displayed in real time
* Display recognized voice command text
* Confirmation message after each action

**Non-Functional Requirements**

* Minimalist design
* Mobile-friendly layout
* Clear loading and error states

---

### 2.7 Error Handling

**Functional Requirements**

* Handle:

  * Unrecognized voice input
  * Unsupported commands
  * Empty speech input

**User Feedback**

* Clear error message displayed on UI

---

### 2.8 Deployment

**Functional Requirements**

* Application must be publicly accessible via URL
* Frontend and backend deployed separately or together

**Hosting Constraints**

* Use any free-tier cloud service
* Application must be functional without local setup

---

## 3. Out of Scope (Explicitly Excluded)

* Multilingual voice input
* Brand or price-based search
* User authentication
* Persistent user profiles
* Advanced ML recommendations
* Voice-only (screenless) interface

---

## 4. Non-Functional Requirements

* Clean, readable codebase
* Modular structure
* Basic inline documentation
* README with setup and design decisions
* Total development time ≤ 8 hours

---

## 5. Deliverables

1. Deployed application URL
2. GitHub repository with source code
3. README with:

   * Architecture overview
   * Feature scope
   * Future enhancements

---

## 6. Acceptance Criteria

* User can add and remove items via voice
* Quantities are correctly parsed
* UI updates immediately
* Suggestions appear logically
* Application runs without crashes
