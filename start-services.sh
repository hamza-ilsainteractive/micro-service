#!/bin/bash

echo "Starting Microservices Architecture..."

# Function to start a service
start_service() {
    local service_name=$1
    local service_path=$2
    local port=$3
    
    echo "Starting $service_name on port $port..."
    cd "$service_path"
    npm run start:dev &
    cd ../..
    sleep 2
}

# Start all services
start_service "Order Service" "apps/order-service" "3001"
start_service "Product Service" "apps/product-service" "3002"
start_service "User Service" "apps/user-service" "3003"
start_service "API Gateway" "apps/api-gateway" "3000"

echo "All services started!"
echo "API Gateway is available at: http://localhost:3000"
echo ""
echo "Available endpoints:"
echo "- Users: http://localhost:3000/users"
echo "- Products: http://localhost:3000/products"
echo "- Orders: http://localhost:3000/orders"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for all background processes
wait
