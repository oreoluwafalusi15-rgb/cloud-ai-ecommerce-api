# Cloud AI E-commerce API

This is a simple Node.js and Express API for an e-commerce platform. It includes product listing, cart, orders, AI product recommendation, and AI product search.

## Project Features

- View all products
- View one product by ID
- Add product to cart
- View cart
- Create orders
- View orders
- AI product recommendation
- AI product search

## How to Run

```bash
npm install
npm start
```

The server will run on:

```txt
http://localhost:5000
```

## API Endpoints

### Home
GET /

### Products
GET /api/products

GET /api/products/:id

### AI Recommendation
POST /api/ai/recommend

Example body:

```json
{
  "preference": "Shoes"
}
```

### AI Search
POST /api/ai/search

Example body:

```json
{
  "searchTerm": "watch"
}
```

### Cart
POST /api/cart

Example body:

```json
{
  "productId": 1,
  "quantity": 2
}
```

GET /api/cart

### Orders
POST /api/orders

Example body:

```json
{
  "customerName": "Michael",
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ],
  "total": 50000
}
```

GET /api/orders
