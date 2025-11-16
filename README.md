# Contactapp CLI

A simple Node.js command-line contact manager.

Prerequisites

- Node.js
- Install dependencies: `npm install`

Usage

- Add a contact:

Calls [`contacts.saveContact`](contacts.js).

- List all contacts:

Calls [`contacts.listContact`](contacts.js).

- Show contact details:

Calls [`contacts.detailsContact`](contacts.js).

- Delete a contact:

Calls [`contacts.deleteContact`](contacts.js).

Notes

- Data is stored in `./data/data.json` (created automatically).
- CLI commands are defined in [app.js](app.js) and use the functions in [contacts.js](contacts.js).
