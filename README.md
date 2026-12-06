# Reclaim — Campus Lost & Found System

## 1. Team members


| Member    | Name     | Student ID | GitHub username | Responsibility                                |
| --------- | -------- | ---------- | --------------- | --------------------------------------------- |
| Student 1 | Kyler    | 25026679   | asdgjhajsd      | Browse board and item matching                |
| Student 2 | Ally     | 25005860   | azhh28          | Item reporting and report management          |
| Student 3 | Wei Keat | 25031451   | weikeatrp       | Item details, navigation and claim management |

## 2. Setup and run instructions

### Prerequisites

- Node.js and npm
- A web browser
- Visual Studio Code or another code editor

### Running the application

1. Extract the submitted source code folder or clone the team repository.
2. Open the `c304_ca1` project folder (the folder containing `package.json`) in VS Code.
3. Open a terminal and install dependencies:

```bash
npm install
```

4. Start the React application:

```bash
npm start
```

5. Open http://localhost:3000 in your browser, or the URL shown in the terminal.
6. Press `Ctrl+C` in the terminal to stop the application.

The project uses React (Create React App), JavaScript, HTML and CSS. CA1 uses mock data and simulated users; no backend server, database or real login is required.

## 3. Problem statement and proposed solution

### Problem statement

Students and staff who lose or find belongings on campus may rely on scattered messages, physical noticeboards or word of mouth. Reports can become difficult to locate over time, and users may not know whether an item has already been returned. Finders may also have difficulty checking whether a claimant is the rightful owner.

### Proposed solution

Reclaim is a centralised campus lost and found web application that supports structured lost and found reporting, searching, filtering, suggested item matches and manual ownership claim review. It helps users track the recovery process while retaining resolved reports for reference.

The project falls under resource tracking and organisational workflow support.

### Target users and user needs


| Target user                    | User needs                                                                                                        |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Students                       | Report missing or found belongings quickly, search relevant listings, submit ownership evidence and track claims. |
| Lecturers                      | Report belongings, locate matching items and arrange their return.                                                |
| Campus facility/security staff | Review ownership evidence, manage claim decisions and confirm physical returns.                                   |

### Why a web application is suitable

A responsive website allows users to report and search for belongings using phones or laptops without installing an application. A centralised platform can provide consistent item and claim statuses and can later be connected to a shared backend database.

## 4. Feature list and page navigation


| Page / view       | Features                                                                                    | Owner    |
| ----------------- | ------------------------------------------------------------------------------------------- | -------- |
| Browse            | Item cards, keyword search, filters, sorting, empty states                                  | Kyler    |
| Suggested matches | Rule based comparison of lost and found reports using item characteristics                  | Kyler    |
| Report Item       | Structured Lost/Found form, input validation, image preview and feedback                    | Ally     |
| My Reports        | View, edit and delete eligible personal reports                                             | Ally     |
| Item Detail Modal | Item information, available actions, private verification details for authorised mock users | Wei Keat |
| Claim Form        | Ownership evidence, last seen information and optional linked lost report                   | Wei Keat |
| Claims            | My Claims, Claims to Review, approval/rejection, return confirmation and status history     | Wei Keat |
| Navbar            | Navigation between views and simulated user switching                                       | Wei Keat |

### Page/navigation flow

```text
Navbar
├── Browse (default)
│   └── Select item → Item Detail Modal
│       ├── Select suggested match → Item Detail Modal
│       └── Eligible found item → Claim Form → Claims
├── Report Item → Submit valid report
├── My Reports → View / Edit / Delete eligible reports
└── Claims
    ├── My Claims → View claim status
    └── Claims to Review → Approve / Reject → Confirm return
```

### Ownership claim workflow


| Action                              | Report status | Claim status |
| ----------------------------------- | ------------- | ------------ |
| Found item reported                 | Open          | No claim     |
| Eligible student submits claim      | Pending Claim | Pending      |
| Finder or staff rejects claim       | Open          | Rejected     |
| Finder or staff approves claim      | Approved      | Approved     |
| Reviewer confirms physical handover | Returned      | Returned     |

The finder or staff manually compares the claimant's evidence with private identifying details. Approval is separate from physical return. An eligible linked lost report can also be marked Returned when the item is handed back. Frontend role checks simulate permissions only they are not genuine security controls.

## 5. Component tree for pages

```text
App.js (shared state and page selection)
├── Navbar.js [Student 3]
├── ItemBoard.js [Student 1]
│   ├── SearchFilter.js [Student 1]
│   └── ItemCard.js [Student 1] (repeated for each item)
├── ReportForm.js [Student 2]
│   └── ImagePreview.js [Student 2]
├── MyReports.js [Student 2]
├── ItemDetailModal.js [Student 3]
│   ├── MatchSuggestions.js [Student 1]
│   └── ClaimForm.js [Student 3]
└── ClaimManagement.js [Student 3]
```

The component tree shows the intended parentchild relationships. The shared mock data is stored in `src/data/mockData.js`. Styles are separated into CSS files, including `browse.css`, `reports.css` and `claims.css` where used.


| Component                       | Responsibility                                                                           |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| App                             | Holds shared data, current user and selected view passes data and callbacks to children. |
| ItemBoard / ItemCard            | Render and display item listings.                                                        |
| SearchFilter / MatchSuggestions | Search, filter and suggest related reports.                                              |
| ReportForm / ImagePreview       | Collect report information and preview selected images.                                  |
| MyReports                       | Manage the current user's reports.                                                       |
| Navbar                          | Navigate and switch between demo users.                                                  |
| ItemDetailModal                 | Show selected item details and eligible actions.                                         |
| ClaimForm                       | Validate and submit ownership evidence.                                                  |
| ClaimManagement                 | Display claims and process review decisions and returns.                                 |

## 6. Mock data and planned backend entities

### Mock data used in CA1

The prototype uses JavaScript arrays of objects representing users, item reports and ownership claims. IDs connect related records. React state allows the interface to demonstrate changes without a backend.


| Mock data    | Purpose                                                                 |
| ------------ | ----------------------------------------------------------------------- |
| Users        | Simulate students and staff with different roles.                       |
| Item reports | Store Lost/Found item information, reporter, location, date and status. |
| Claims       | Store the claimant, associated report, evidence and review status.      |

```js
const user = { id: "u1", name: "Alex Tan", role: "Student" };

const initialReports = {
  id: "r1",
  type: "Found",
  name: "Black water bottle",
  category: "Drinkware",
  colour: "Black",
  location: "Library",
  date: "2026-12-02",
  description: "Matte black bottle found near the reading area.",
  reporterId: 'u2',
  icon: 'bottle',
  status: 'open',
  image: '',
  privateDetails: "Red sticker inside the lid and a dent on the base.",
  contact: "@jamie_demo",
};

const initialClaim = {
  id: "c1",
  reportId: "r5",
  claimantId: "u1",
  evidence: "There is a small star sticker underneath the case.",
  lastSeen: "Block E1 bench after class.",
  linkedReportId: "",
  status: "Pending",
  date: "2026-12-01"
};
```

### Planned database entities for CA2


| Entity        | Planned fields                                                                                                                                                                  | Purpose                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Users         | `id` (PK), `name`, `email`, `passwordHash`, `role`                                                                                                                              | User accounts and permissions       |
| ItemReports   | `id` (PK), `reporterId` (FK), `type`, `name`, `category`, `colour`, `location`, `date`, `description`, `image`, `privateDetails`, `contact`, `status`, `createdAt`, `updatedAt` | Lost and found reports              |
| ClaimRequests | `id` (PK), `reportId` (FK), `claimantId` (FK), `linkedReportId` (optional FK), `evidence`, `lastSeen`, `status`, `date`, `reviewerId` (optional FK), `reviewedAt`, `returnedAt` | Ownership claims and review history |

Relationships:

- One user can create many item reports.
- One user can submit many claims.
- One found report can have multiple historical claims, with at most one active claim under the proposed workflow.
- A claim can optionally reference the claimant's existing lost report.
- A claim can reference the authorised user who reviewed it.

## 7. Planned API endpoints for CA2

These endpoints are proposed for future Node.js backend implementation; they are not implemented in CA1. The authenticated user will be identified by the server rather than trusting a client-supplied user ID.


| Method | Path                       | Purpose                    | Expected request data                                                                     | Expected response data                                   |
| ------ | -------------------------- | -------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| POST   | `/api/auth/register`       | Register account           | name, email, password                                                                     | Created user (without password)                          |
| POST   | `/api/auth/login`          | Authenticate user          | email, password                                                                           | Session/token and user details                           |
| GET    | `/api/me`                  | Retrieve current user      | Authentication                                                                            | User ID, name, role                                      |
| GET    | `/api/reports`             | Browse reports             | Optional search, type, category, location, status, sort                                   | Public report array                                      |
| GET    | `/api/reports/:id`         | Retrieve item details      | Report ID                                                                                 | Report details; private fields only for authorised users |
| GET    | `/api/reports/:id/matches` | Retrieve suggested matches | Report ID                                                                                 | Matching public reports and reasons/scores if used       |
| POST   | `/api/reports`             | Create a report            | type, name, category, colour, location, date, description, image, privateDetails, contact | Created report                                           |
| GET    | `/api/me/reports`          | Retrieve personal reports  | Authentication                                                                            | Own report array                                         |
| PATCH  | `/api/reports/:id`         | Edit eligible report       | Report ID and permitted updated fields                                                    | Updated report                                           |
| DELETE | `/api/reports/:id`         | Delete eligible report     | Report ID                                                                                 | 204 No Content on success                                |
| POST   | `/api/reports/:id/claims`  | Submit claim               | Report ID, evidence, lastSeen, optional linkedReportId                                    | Created claim and updated report status                  |
| GET    | `/api/me/claims`           | View submitted claims      | Authentication                                                                            | Own claim array                                          |
| GET    | `/api/claims/received`     | Retrieve review queue      | Authentication                                                                            | Authorised claims and verification details               |
| PATCH  | `/api/claims/:id/review`   | Approve or reject claim    | Claim ID, decision (`Approved` or `Rejected`)                                             | Updated claim and report                                 |
| PATCH  | `/api/claims/:id/return`   | Confirm physical return    | Claim ID                                                                                  | Updated claim and affected report(s)                     |

Expected error responses: `400` invalid input, `401` unauthenticated, `403` unauthorised, `404` record not found, `409` conflicting status or active claim.

CA2 will add authentication, database storage, server-side validation, authorisation, API integration and deployment. The backend should enforce claim eligibility and valid status transitions, protect private details and update related records together.

## 8. Teamwork distribution and individual contribution evidence

### Student 1 — Browse Board & Item Matching

**Name:**
Kyler Beh
**Student ID:**
25026679
**Responsibilities:**

* Browse board and reusable item cards
* Search, filtering and sorting
* Item matching suggestions

**Files owned:**

* `ItemBoard.js`
* `ItemCard.js`
* `SearchFilter.js`
* `MatchSuggestions.js`
* `browse.css`

**Improvement notes:** Initially, the browse page only displayed all reports without advanced filtering. After testing, it became difficult to locate specific items when multiple reports were present. To improve usability, category, location, and status filters were added together with keyword searching and date sorting. This allows users to find relevant reports more quickly and efficiently.

### Student 2 — Item Reporting & Report Management

**Name:** Ally

**Student ID:** 25005860

**Responsibilities:**

* Lost and found item reporting
* Form validation and image preview
* Viewing, editing and deleting personal reports

**Files owned:**

* `ReportForm.js`
* `ImagePreview.js`
* `MyReports.js`
* `reports.css`

**Improvement notes:** After integration testing and code review, I standardised the report schema (`Lost`/`Found`type values,`colour`property, and shared dropdown options from`mockData.js`), added conditional private verification details and collection contact fields for Found reports to support Student 3's claim workflow, and enforced lifecycle locks in `MyReports.js` so reports with active claims or linked lost reports cannot be edited, deleted, or manually marked as recovered.

### Student 3 — Item Details & Claim Management

**Name:** Wei Keat

**Student ID:** 25031451

**Responsibilities:**

* Navigation bar and item detail modal
* Ownership claim submission and validation
* Claim approval and rejection
* Item return confirmation and claim history

**Files owned:**

* `Navbar.js`
* `ItemDetailModal.js`
* `ClaimForm.js`
* `ClaimManagement.js`
* `claims.css`

**Improvement notes:** After code review, I improved the claim validation to prevent duplicate claims and users from claiming their own reported items. I also added permission checks to ensure that only the finder or staff can approve, reject or confirm the return of an item. The claim status and report status are updated together to maintain consistency across the application. When a return is confirmed, the linked lost report is also marked as Returned if eligible. These improvements help prevent invalid actions and ensure a more reliable claim process.

### Shared Responsibilities

All team members contributed to project planning, code integration, application testing and documentation.

## 9. GitHub repository and contribution insights

**Repository link:** [weikeatrp/C304\_CA1](https://github.com/weikeatrp/C304_CA1)

### GitHub Insights — commit distribution


| Student   | GitHub username | Commit count |
| --------- | --------------- | ------------ |
| Student 1 | asdgjhajsd      | 6            |
| Student 2 | azhh28          | 10           |
| Student 3 | weikeatrp       | 6            |

## 10. Screenshots of core application features

**ALL STUDENTS TO DO:** Create a `screenshots` folder beside this README. Capture the actual running merged application, not design mockups. Save images using the filenames below, or update the Markdown paths to match your actual filenames. Use fictional data and hide any real personal information. Remove the TODO text once screenshots are inserted.

### Student 1 — Browse and matching

#### Browse board

![Browse Board](screenshots/browse.jpg)

Displays available lost and found reports using reusable item cards.

#### Search and filtering


![Search and filtering](screenshots/search-filter.jpg)

Demonstrates narrowing down the report list based on user input.

#### Suggested matches

![Suggested matches](screenshots/suggested-matches.jpg)


Displays potentially related lost and found reports. Suggestions are not proof of ownership.

### Student 2 — Reporting and report management

#### Report item

![Report form](screenshots/reportform.png)


Demonstrates structured item reporting.

#### Form validation

![Form validation](screenshots/formvalidation.png)


Demonstrates feedback when required information is missing or invalid.

#### My Reports

![My reports](screenshots/myreports.png)


Demonstrates management of personal item reports.

### Student 3 — Item details and claims

#### Item details

![Item details](screenshots/item-details.png)


Displays selected item information and actions available to the current mock user.

#### Ownership claim form

![Claim form](screenshots/claim-form.png)


Allows an eligible user to submit ownership evidence.

#### Claim review

![Claim review](screenshots/claim-review.png)


Demonstrates manual comparison of private item details with claimant evidence and approval/rejection actions.

#### Completed return

![Completed return](screenshots/completed-return.png)


Demonstrates status updates after the reviewer confirms physical return.
