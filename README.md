# GymBeam – Picking Optimization (Node.js Case Study)

This repository contains a solution for the GymBeam **Node.js Developer (Level 2)** case study.

The goal of the assignment is to design and implement a simple HTTP service that optimizes warehouse order picking by minimizing the total distance a worker needs to travel when collecting products from storage positions.

---

## 🧠 Problem Overview

- An order consists of a list of product IDs.
- Each product can be stored at multiple warehouse positions.
- A warehouse worker starts at a given 3D position `(x, y, z)`.
- The task is to:
    1. Select **one valid warehouse position per product**
    2. Determine the **order of picking**
    3. Minimize the **total travel distance** (3D Euclidean distance)

The output is:

- an ordered list of `(productId, positionId)`
- the total distance required to pick all products

---

## 🏗️ Architecture Overview

The application is structured using a simple layered architecture:

- **Controller** – HTTP layer (Express)
- **Service** – orchestration and use-case logic
- **Algorithm** – pure picking optimization logic
- **Warehouse client** – data source abstraction (API or mock)
- **Config & types** – shared configuration and contracts

Key principles:

- separation of concerns
- external dependencies isolated behind interfaces
- core algorithm independent of HTTP and data source

---

## ⚙️ Configuration

External service configuration is centralized in a TypeScript config module.

### `src/config/env.ts`

```ts
export const config = {
    warehouseApi: {
        baseUrl: "https://dev.aux.boxpi.com/case-study",
        apiKey: "MVGBMS0VQI555bTery9qJ91BfUpi53N24SkKMf9Z",
    },
};
```

## ▶️ Running the Server

### Development mode (TypeScript + watch)

```
npm install
npm run dev
```

Server starts at:

http://localhost:3000

### Production-like mode

```
npm run build
npm start
```

This runs the compiled JavaScript from the dist/ directory.

## 🌐 HTTP Endpoint

### POST /picking/optimize

Example request body

```
{
  "products": ["product-1", "product-2", "product-3"],
  "startingPosition": { "x": 0, "y": 0, "z": 0 }
}
```

Example response

```
{
  "pickingOrder": [
    { "productId": "product-1", "positionId": "position-31" },
    { "productId": "product-2", "positionId": "position-210" },
    { "productId": "product-3", "positionId": "position-333" }
  ],
  "distance": 14
}
```

## 🧪 Manual Testing (without HTTP)

A simple manual test script is included to validate the service and algorithm without Express:

```
npx tsx src/tests/test-picking-service.ts
```

This test verifies:

- correct warehouse data source usage

- service orchestration

- picking optimization logic

- distance calculation

### ⚠️ External API, HTTP 403 and Mock Data

While implementing the external warehouse API client according to the provided specification, all programmatic requests from a Node.js runtime (both axios and native fetch) consistently returned HTTP 403 Forbidden.

The same endpoint and API key worked from browser-based tools, which indicates server-side restrictions such as bot protection or WAF rules.

Design Decision

To keep the solution:

- deterministic

- testable

- focused on the core problem

the warehouse data source was abstracted behind an interface, and a mock implementation was introduced for runtime usage.

The real API client remains in the codebase to demonstrate correct API integration according to the assignment, while the mock client allows the rest of the system to function end-to-end.

This mirrors real-world backend practice when external dependencies are unreliable or restricted.
