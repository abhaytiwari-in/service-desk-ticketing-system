# Service Desk Ticketing Lab — Working Application

A browser-based service desk training system built with HTML, CSS and vanilla JavaScript. It is intended to let you practice the workflow described in the project brief: logging incidents and service requests, classifying and prioritizing them, assigning ownership, adding work notes, escalating to L2, resolving and closing tickets, and maintaining knowledge articles.

## Run it

1. Download and extract this folder.
2. Open `index.html` in a modern browser.
3. No package installation, build step, backend or internet connection is required (Google Fonts are optional; the app uses system fallbacks).

## Included functionality

- Dashboard with open, in-progress, L2 escalation and resolved/closed counts.
- Ten realistic sample tickets, including incidents and service requests.
- Create and edit ticket records.
- Automatic priority calculation from impact and urgency.
- Search and filter by status, priority and record type.
- Assign tickets to L1 analysts or L2 support groups.
- Ticket lifecycle: New → In Progress → L2 Escalation → Resolved → Closed.
- Resolution notes required before resolving; resolution required before closure.
- Work notes and timestamped activity history.
- Reopen a closed ticket for additional work.
- Three starter knowledge articles and the ability to add articles.
- Export ticket records to CSV.
- Browser localStorage persistence.

## Important scope note

This is a self-contained training simulation. It does not connect to a real ServiceNow instance, company directory, email system, SLA engine or production ticket database. Data is stored in the current browser profile. Clearing browser site data will remove locally saved records. Use **Export CSV** to keep a copy of your ticket data.

## Suggested practice exercise

1. Open a `New` ticket and select **Start work**.
2. Add investigation notes and assign it to an analyst.
3. Select **Escalate to L2** and choose the appropriate support group.
4. Add the specialist findings and resolution notes.
5. Select **Mark resolved**, then **Close ticket** after confirmation.
6. Review the activity history and export the records to CSV.

## Publish on GitHub

Create a repository, extract this project, then run these commands in the project directory:

```bash
git init
git add .
git commit -m "Build service desk ticketing lab"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own GitHub repository URL. Enable GitHub Pages from **Settings → Pages** and select the `main` branch / root folder to publish the app as a static website.
