# Reclaim – C304 CA1

## About the Project

Reclaim is a campus lost and found web application that allows students and staff to report, search and claim lost belongings.

The aim of this project is to provide a more organised way of managing lost and found items on campus instead of relying on group chats and noticeboards.

## Technologies Used

- React (Create React App)
- JavaScript
- HTML
- CSS

## Getting Started

Install the required dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open http://localhost:3000 in your browser.

## Main Features

- Browse lost and found items
- Search and filter items
- Report lost or found items
- Manage personal reports
- View suggested item matches
- Submit ownership claims
- Approve or reject claims
- Update item return status

## Team Responsibilities

| Member | Responsibilities |
| --- | --- |
| Student 1 | Item board, item cards, search, filters and matching |
| Student 2 | Report form, image preview and report management |
| Student 3 | Navigation, item details, claim management and application integration |

## File Allocation

### Student 1

- ItemBoard.js
- ItemCard.js
- SearchFilter.js
- MatchSuggestions.js
- browse.css

### Student 2

- ReportForm.js
- ImagePreview.js
- MyReports.js
- reports.css

### Student 3

- App.js
- Navbar.js
- ItemDetailModal.js
- ClaimForm.js
- ClaimManagement.js
- claims.css
- index.css

### Shared Files

- mockData.js
- README.md

## Development

Each member will work on their assigned components using a separate Git branch.

- student1-browse
- student2-reports
- student3-claims

All completed features will be merged into the main branch and tested together.

## Project Status

The project is currently under development. Mock data is used to test the frontend features before integration. Data will reset when the page is refreshed.