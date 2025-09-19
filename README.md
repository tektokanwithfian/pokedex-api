# Pokédex API Backend

This is the backend service for the Pokédex application. It is a modern, scalable Node.js application built with TypeScript, Express.js, and a CQRS (Command Query Responsibility Segregation) architecture.

## Features

-   **Layered Architecture:** Clear separation of concerns between API, Business Logic, and Data Access layers.
-   **CQRS Pattern:** Write operations are handled by a primary PostgreSQL database, while all read/query operations are served by a high-performance TypeSense search engine.
-   **Fully Type-Safe:** Built with TypeScript and Prisma for end-to-end type safety.
-   **Containerized:** Fully containerized with Docker and Docker Compose for a consistent and portable development environment.
-   **Production Ready:** Includes health checks, graceful shutdowns, and a multi-stage Dockerfile for optimized production builds.

## Tech Stack

-   **Runtime:** Node.js v20+
-   **Framework:** Express.js
-   **Language:** TypeScript
-   **Database (Write Model):** PostgreSQL
-   **ORM:** Prisma
-   **Search Engine (Read Model):** TypeSense
-   **Validation:** Zod
-   **Containerization:** Docker & Docker Compose

---

## Getting Started

Follow these instructions to get the backend service running on your local machine for development and testing.

### Prerequisites

-   **Node.js** (v20.x or later)
-   **pnpm** (or your preferred Node.js package manager)
-   **Docker** and **Docker Compose**

### 1. Clone the Repository

```bash
# Clone the main project repository
git clone <your-repo-url>
cd <your-repo-url>
```

### 2. Initial Project Setup

Install all the necessary dependencies using pnpm.

```bash
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `/backend` directory by copying the example file.

```bash
cp .env.example .env
```

The default values in `.env` are pre-configured to work with the Docker Compose setup.

**File: `.env`**
```
# This file is for local development and is used by Prisma Studio, etc.
# The docker-compose.yml file provides the environment variables for the containers.

# PostgreSQL Connection URL
DATABASE_URL="postgresql://admin:password@localhost:5432/pokedex?schema=public"

# Google Cloud Storage Configuration
GOOGLE_APPLICATION_CREDENTIALS=google-credentials.json
GOOGLE_STORAGE_BUCKET_NAME=some-gcs-private-bucket-name
GOOGLE_PROJECT_ID=my-gcp-project-id

# TypeSense Configuration
TYPESENSE_HOST=localhost
TYPESENSE_API_KEY=xyz
```

### 4. Set Up the Database

With your environment variables configured, you can now run the initial database migration. This will create the necessary tables in the database.

```bash
npx prisma migrate dev --name "init"
```

### 5. Run the Entire Stack with Docker Compose

This is the primary way to run the application for development. This single command will start the backend service, the PostgreSQL database, and the TypeSense search engine.

From the **root of the project** (the `pokedex-app` directory), run:

```bash
docker compose -f docker-compose.dev.yaml up
```

The backend server will now be running and accessible at `http://localhost:8080`. The service features **hot-reloading**, so any changes you make to the source code in the `/src` directory will automatically restart the server.

### 6. Available API Endpoints

You can now interact with the API using a tool like Postman, Insomnia, or `curl`.

-   **Search Pokémon:**
    -   **URL:** `http://localhost:8080/api/search`
    -   **Method:** `GET`
    -   **Query parans (req.query):**
        ```json
        {
          "query": {
            "filter": "types:[\"fire\"]",
            "order": "createdAt:desc",
          },
          "paging": {
            "limit": 10,
            "page": 1,
          },
        }
        ```

-   **Aggregate Pokémon:**
    -   **URL:** `http://localhost:8080/api/aggregate`
    -   **Method:** `GET`
    -   **Query parans (req.query):**
        ```json
        {
          "query": {
            "facet": {
              "by": "attack",
            },
            "filter": "types:[\"fire\"]",            
            "order": "createdAt:desc",
          },
        }
        ```

-   **Get signed Pokémon image URL:**
    -   **URL:** `http://localhost:8080/api/signedurl`
    -   **Method:** `POST`
    -   **Body (req.body):******
        ```json
        {
          "key": "image-url-key" # The key or the path of the image URL to be signed
        }
        ```

### Available Scripts

These scripts can be run from within the `/` directory.

-   `pnpm dev`: Starts the development server with hot-reloading (this is what Docker Compose uses).
-   `pnpm build`: Compiles the TypeScript code into JavaScript in the `/dist` folder.
-   `pnpm start`: Runs the compiled JavaScript code (for production).
-   `pnpm lint`: Lints the codebase for errors.
-   `pnpm lint:fix`: Automatically fixes linting errors.

### Project Structure Overview

```
.
├── src
│   ├── adapter
│   │   ├── database    # Database adapter (Prisma)
│   │   ├── search      # Search adapter (TypeSense)
│   │   └── storage     # Storage adapter (Google Cloud Storage)
│   ├── api
│   │   ├── aggregate   # Our /aggregate api
│   │   ├── search      # Our /search api
│   │   ├── signedurl   # Our /signedurl api
│   ├── modules
│   │   ├── search.ts   # Our search interface as an extension of the search adapter
│   │   └── storage.ts  # Our storage interface as an extension of the storage adapter
│   ├── types           # Shared TypeScript types
│   ├── app.ts          # Express app configuration
│   └── server.ts       # Server entry point
```

## Future Improvements & TODO

This section outlines planned architectural enhancements to make the system even more robust, resilient, and scalable.

-   **Implement Full CQRS Event-Driven Synchronization:**
    -   **Current State:** The application uses a synchronous "dual-write" approach where the `PokemonService` first saves to PostgreSQL and then immediately saves to TypeSense. While simple, this can introduce inconsistencies if the TypeSense write fails.
    -   **TODO:** Refactor this into an asynchronous, event-driven flow using **Prisma Middleware**.
    -   **Implementation Plan:** We will create a Prisma Middleware that intercepts successful `create`, `update`, and `delete` operations on the `Pokemon` model. After the database transaction successfully completes, this middleware will then trigger an asynchronous job (e.g., push to a message queue or directly call the TypeSense repository) to update the TypeSense index. This decouples the write model from the read model, increases resilience, and is the architecturally pure way to implement CQRS.

-   **Add a Resilient Job Queue:**
    -   For tasks that need to be asynchronous and guaranteed to run (like the TypeSense indexing described above), we will introduce a job queue system like **BullMQ** with **Redis**. This ensures that if the TypeSense server is temporarily down, the indexing job will be retried automatically until it succeeds.

-   **Implement Health Checks for All Services:**
    -   The current `/healthz` endpoint is basic. We will enhance it to perform a full suite of checks, including verifying connectivity to the PostgreSQL database and the TypeSense server. This will provide a more accurate health status to Kubernetes.

-   **Evolve to a GitOps Deployment Model:**
    -   As outlined in the architecture plan, migrate the current "push-based" CI/CD pipeline to a more secure and robust "pull-based" GitOps model using a tool, which in our case **GKE Config Management**