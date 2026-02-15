#!/bin/bash

echo "🧪 Testing AngularQuest Backend API..."
echo ""

BASE_URL="http://localhost:8080/api"

# Test 1: Register
echo "1️⃣ Testing Registration..."
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }')

echo "Response: $REGISTER_RESPONSE"
echo ""

# Extraire le token (nécessite jq)
TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.token')
echo "Token: $TOKEN"
echo ""

# Test 2: Login
echo "2️⃣ Testing Login..."
LOGIN_RESPONSE=$(curl -s -X POST $BASE_URL/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail": "testuser",
    "password": "password123"
  }')

echo "Response: $LOGIN_RESPONSE"
echo ""

# Test 3: Get Current User
echo "3️⃣ Testing Get Current User..."
curl -s -X GET $BASE_URL/users/me \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

# Test 4: Get All Lessons
echo "4️⃣ Testing Get All Lessons..."
curl -s -X GET $BASE_URL/lessons \
  -H "Authorization: Bearer $TOKEN"
echo ""
echo ""

echo "✅ Tests completed!"
