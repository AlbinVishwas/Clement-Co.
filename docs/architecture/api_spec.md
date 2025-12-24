# API Specification

> **Refinement Note**  
> This document was refined for clarity, consistency, and execution readiness.  
> No changes were made to scope, endpoints, or API design.

**Base URL:** `/api/v1`  
**Format:** JSON

---

## 1. Products

### List Products
`GET /products`

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": "regent-marquise",
      "name": "Regent Marquise",
      "price": 12500,
      "collection": "Regent",
      "thumbnail": "https://storage.../regent-thumb.jpg"
    }
  ],
  "meta": {
    "count": 8
  }
}
```

### Get Product by ID
`GET /products/:id`

**Parameters:**
- `id` (path parameter): Product slug

**Response (200 OK):**
```json
{
  "id": "regent-marquise",
  "name": "Regent Marquise",
  "description": "A masterpiece of European horology...",
  "specs": {
    "movement": "Caliber 3000",
    "case": "42mm Steel"
  },
  "images": ["url1", "url2"],
  "modelUrl": "url3"
}
```

---

## 2. Leads

### Submit Lead
`POST /leads`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Interested in the Regent Collection.",
  "productInterest": "regent-marquise"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "id": "lead_12345",
  "message": "Inquiry received successfully."
}
```

**Error (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid email format."
}
```

---

## 3. Newsletter Subscriptions

### Subscribe to Newsletter
`POST /subscribe`

**Request Body:**
```json
{
  "email": "john@example.com"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Subscribed successfully."
}
```

**Error (400 Bad Request):**
```json
{
  "success": false,
  "error": "Email address is required."
}
```
