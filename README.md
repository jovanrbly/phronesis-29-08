# Phronesis Deposit Form

A web application with currency selection (USD/CAD) for processing deposits using the Rebilly API.

## Features

- Currency selection (USD/CAD) before form display
- Integration with Rebilly Cashier API
- Modern, responsive UI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set environment variables:
```bash
# Create a .env file with:
API_SECRET_KEY=your-rebilly-api-secret-key
ORGANIZATION_ID=your-organization-id
WEBSITE_ID=your-website-id
PORT=8080
```

3. Run the application:
```bash
npm start
```

## Environment Variables

- `API_SECRET_KEY`: Your Rebilly API secret key
- `ORGANIZATION_ID`: Your Rebilly organization ID
- `WEBSITE_ID`: Your Rebilly website ID
- `PORT`: Server port (defaults to 8080)

## API Endpoints

- `POST /create-cashier`: Creates a new cashier session with specified currency

## Deployment

This application is compatible with:
- Render (recommended)
- Railway
- Heroku
- DigitalOcean App Platform

For Vercel deployment, convert to serverless functions.
