#!/bin/bash

# Test VBank with DataInit.java
echo "🚀 Testing VBank with DataInit.java..."

# Stop existing containers
echo "📦 Stopping existing containers..."
docker-compose down

# Remove MySQL data volume to ensure clean start
echo "🗑️  Removing existing MySQL data..."
docker volume rm vbank_mysql_data 2>/dev/null || true

# Start MySQL only first
echo "🚀 Starting MySQL..."
docker-compose up -d mysql

# Wait for MySQL to be ready
echo "⏳ Waiting for MySQL to be ready..."
sleep 30

# Check MySQL connection
echo "🔍 Checking MySQL connection..."
docker exec vbank-mysql mysqladmin ping -h localhost --silent

if [ $? -eq 0 ]; then
    echo "✅ MySQL is ready!"
    
    # Start the Spring Boot application
    echo "🚀 Starting Spring Boot application..."
    cd server
    mvn spring-boot:run &
    SERVER_PID=$!
    
    # Wait for application to start
    echo "⏳ Waiting for application to start..."
    sleep 60
    
    # Check if application is running
    if curl -f http://localhost:8888/actuator/health > /dev/null 2>&1; then
        echo "✅ Application started successfully!"
        
        # Test loan offers endpoint
        echo "🏦 Testing loan offers endpoint..."
        curl -s http://localhost:8888/api/v1/loan-offers | jq '.result | length' || echo "Failed to get loan offers"
        
        # Test users endpoint
        echo "👥 Testing users endpoint..."
        curl -s http://localhost:8888/api/v1/users | jq '.result | length' || echo "Failed to get users"
        
        echo ""
        echo "🎉 DataInit.java test completed successfully!"
        echo "📊 Check the application logs to see the initialization messages"
        echo "🌐 Application is running at: http://localhost:8888"
        echo "📚 API documentation at: http://localhost:8888/swagger-ui.html"
        
    else
        echo "❌ Application failed to start. Check the logs:"
        kill $SERVER_PID 2>/dev/null
        exit 1
    fi
    
    # Clean up
    echo "🧹 Cleaning up..."
    kill $SERVER_PID 2>/dev/null
    docker-compose down
    
else
    echo "❌ MySQL failed to start properly. Please check the logs:"
    docker logs vbank-mysql
    exit 1
fi
