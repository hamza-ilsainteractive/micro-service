# Microservices Architecture with NestJS

This project demonstrates a microservices architecture using NestJS with TCP transport and an API Gateway pattern.

## Architecture Overview

The system consists of four main components:

1. **API Gateway** (Port 3000) - Single entry point for all client requests
2. **Order Service** (Port 3001) - Handles order management
3. **Product Service** (Port 3002) - Handles product catalog
4. **User Service** (Port 3003) - Handles user management

## Message Patterns

Each microservice controller implements specific message patterns for inter-service communication:

### Order Service Controller Patterns
- `create_order` - Create a new order
- `get_order` - Get order by ID
- `get_orders` - Get all orders or orders by user
- `update_order_status` - Update order status

### Product Service Controller Patterns
- `create_product` - Create a new product
- `get_product` - Get product by ID
- `get_products` - Get all products or products by category
- `update_product_stock` - Update product stock
- `update_product` - Update product details

### User Service Controller Patterns
- `create_user` - Create a new user
- `get_user` - Get user by ID
- `get_user_by_email` - Get user by email
- `get_users` - Get all users or users by role
- `update_user` - Update user details
- `delete_user` - Delete user

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies for all services:
```bash
npm install
cd apps/order-service && npm install
cd ../product-service && npm install
cd ../user-service && npm install
cd ../api-gateway && npm install
```

### Running the Services

1. **Start Order Service:**
```bash
cd apps/order-service
npm run start:dev
```

2. **Start Product Service:**
```bash
cd apps/product-service
npm run start:dev
```

3. **Start User Service:**
```bash
cd apps/user-service
npm run start:dev
```

4. **Start API Gateway:**
```bash
cd apps/api-gateway
npm run start:dev
```

## API Endpoints

### Users
- `POST /users` - Create a new user
- `GET /users` - Get all users (optional: ?role=admin)
- `GET /users/:id` - Get user by ID
- `GET /users/email/:email` - Get user by email
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Products
- `POST /products` - Create a new product
- `GET /products` - Get all products (optional: ?category=electronics)
- `GET /products/:id` - Get product by ID
- `PUT /products/:id` - Update product
- `PUT /products/:id/stock` - Update product stock

### Orders
- `POST /orders` - Create a new order
- `GET /orders` - Get all orders (optional: ?userId=123)
- `GET /orders/:id` - Get order by ID
- `PUT /orders/:id/status` - Update order status

## Example Usage

### Create a User
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "name": "John Doe",
    "password": "password123",
    "role": "customer"
  }'
```

### Create a Product
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest iPhone model",
    "price": 999.99,
    "stock": 50,
    "category": "electronics"
  }'
```

### Create an Order
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "123",
    "productId": "456",
    "quantity": 2,
    "totalAmount": 1999.98
  }'
```

## Project Structure

```
micro-service/
├── apps/
│   ├── api-gateway/          # API Gateway (Port 3000)
│   │   ├── src/
│   │   │   ├── controllers/  # REST API controllers
│   │   │   ├── services/     # Client services for microservices
│   │   │   └── dto/          # Data Transfer Objects
│   ├── order-service/        # Order Microservice (Port 3001)
│   │   ├── src/
│   │   │   ├── order/        # Order module
│   │   │   │   ├── dto/      # Order DTOs
│   │   │   │   ├── order.service.ts    # Business logic
│   │   │   │   └── order.controller.ts # Message patterns
│   ├── product-service/      # Product Microservice (Port 3002)
│   │   ├── src/
│   │   │   ├── product/      # Product module
│   │   │   │   ├── dto/      # Product DTOs
│   │   │   │   ├── product.service.ts    # Business logic
│   │   │   │   └── product.controller.ts # Message patterns
│   └── user-service/         # User Microservice (Port 3003)
│       ├── src/
│       │   ├── users/        # User module
│       │   │   ├── dto/      # User DTOs
│       │   │   ├── users.service.ts    # Business logic
│       │   │   └── users.controller.ts # Message patterns
└── packages/                 # Shared packages
```

## Development

### Adding New Message Patterns

1. Add the message pattern handler in the respective controller
2. Add the corresponding business logic method in the service
3. Add the corresponding method in the client service
4. Add the REST endpoint in the API gateway controller

### Error Handling

The services include basic error handling for common scenarios:
- Resource not found
- Validation errors
- Business logic violations

### Data Persistence

Currently, all services use in-memory storage. For production, you would want to:
- Add database connections (PostgreSQL, MongoDB, etc.)
- Implement proper data persistence
- Add data validation and sanitization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
