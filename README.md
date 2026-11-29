# Enterprise Cloud Service Catalog

This project is a Node.js web application developed using the Express framework. It provides an Enterprise Cloud Service Catalog interface and two JSON API endpoints for cloud services and system status.

## Local Port vs Cloud PaaS Port

When the application runs locally, it uses port 8080 because the server is configured with `process.env.PORT || 8080`. This means that if no environment port is provided, Express starts the application on port 8080, which can be accessed through `http://localhost:8080`. When deployed on Vercel, the platform provides the required environment and manages the production port automatically. The application therefore uses the port supplied through `process.env.PORT` instead of forcing port 8080. This allows the same server configuration to work both locally and in the cloud.

## API Endpoints

- `/api/services` - Returns the available cloud services.
- `/api/status` - Returns the current system status.

## Technologies Used

- Node.js
- Express.js
- HTML
- CSS
- Vercel
- GitHub