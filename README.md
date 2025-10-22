# Keycloak and React Router v7 Demo

This project demonstrates how to integrate Keycloak with OpenID Connect (OIDC) in combination with the new React Router v7 framework mode. It serves as a practical example for developers exploring secure authentication and routing in modern React applications.

## Getting Started

### Prerequisites

- Docker and Docker Compose installed on your system.
- Node.js and npm installed.

### Setup Instructions

1. **Install Keycloak**  
   Run the following command to start Keycloak using Docker Compose:

   ```bash
   docker-compose up --build -d
   ```

2. **Configure Keycloak**
   - Create a new Realm, Client, and User in Keycloak.
   - Note down the necessary configuration details (e.g., Realm name, Client ID, and Client Secret).

3. **Set Up Environment Variables**
   - Create a `.env` file in the project root.
   - Add the Keycloak configuration details to the `.env` file. For example:
     ```
     KEYCLOAK_REALM=your-realm
     KEYCLOAK_CLIENT_ID=your-client-id
     KEYCLOAK_CLIENT_SECRET=your-client-secret
     ```

4. **Install Dependencies**  
   Run the following command to install the required Node.js packages:

   ```bash
   npm install
   ```

5. **Start the Development Server**  
   Run the following command to start the development server:
   ```bash
   npm run dev
   ```
   Your application will be available at `http://localhost:5173`.
