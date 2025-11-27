# POS Backend

This is the backend API for the POS (Point Of Sale) system. It provides user authentication via Google OAuth and integrates with Google Sheets to manage products and sales data.

## Prerequisites

- Node.js (v16 or higher recommended)
- npm (comes with Node.js)
- A Google Cloud project with OAuth 2.0 credentials (Google Client ID), visit [WIKI](https://github.com/carlodandan/pos-system-backend/wiki/POS-System-(Google‐related-WIKI)) to know how.

## Environment Setup

Create a `.env` file in the root directory with the following environment variables using this [.env.example](https://github.com/carlodandan/pos-system-backend/blob/dev/.env.example) as reference.

## Installation

```bash
npm install
```

## Running the Backend Locally

Start the server in development mode:

```bash
npm run dev
```

or in normal mode:

```bash
npm start
```

The server will run on [http://localhost:3001](http://localhost:3001) by default.

## API Overview

### Authentication

- `POST /api/auth/google` - Login using Google OAuth with an ID token.
- `POST /api/auth/connect-sheet` - Connect Google Sheets by providing a spreadsheet ID and access token.
- Includes session token management for authenticated requests.

### Sheets API (all routes require authentication)

These routes interact with Google Sheets to manage data:

- `GET /api/products` - Fetch all products.
- `POST /api/products` - Add a new product.
- `PUT /api/products/:id` - Update an existing product by id.
- `GET /api/sales` - Fetch all sales.
- `POST /api/sales` - Add a new sale.

## CORS Configuration

The server allows requests from these origins only:

- http://localhost:5173

But feel free to add more origins.

## Dependencies

- express: Web framework for Node.js.
- cors: Middleware to handle Cross-Origin Resource Sharing.
- dotenv: Loads environment variables from `.env`.
- googleapis: Google API client for Sheets interaction.

## Dev Dependencies

- nodemon: Automatically restart the server during development.

## Notes

- This backend integrates with a frontend, typically running on `http://localhost:5173`.
- Make sure to provide valid Google OAuth credentials and have proper access tokens to interact with Google Sheets.

---

## License
This project is licensed under the MIT License.
