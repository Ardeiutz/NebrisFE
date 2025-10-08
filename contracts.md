# API Contracts - Nebris Space Travel Website

## Overview
This document outlines the backend implementation requirements for the Nebris Space Travel website.

## Current State
- Frontend is fully functional with mock data
- Mock data location: `/app/frontend/src/mock.js`
- All UI interactions work with local state only

## Backend Requirements

### 1. Database Models

#### ContactMessage Model
```python
{
    "id": str (UUID),
    "name": str,
    "email": str,
    "message": str,
    "created_at": datetime,
    "status": str (default: "new")  # new, read, replied
}
```

#### NewsletterSubscriber Model
```python
{
    "id": str (UUID),
    "email": str (unique),
    "subscribed_at": datetime,
    "is_active": bool (default: True)
}
```

#### Review Model (for future booking integration)
```python
{
    "id": str (UUID),
    "name": str,
    "role": str,
    "rating": int (1-5),
    "text": str,
    "date": datetime,
    "is_approved": bool (default: False)
}
```

### 2. API Endpoints

#### Contact Form
- **POST** `/api/contact`
- **Request Body:**
  ```json
  {
    "name": "string",
    "email": "string",
    "message": "string"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Message sent successfully",
    "id": "uuid"
  }
  ```

#### Newsletter Subscription
- **POST** `/api/newsletter/subscribe`
- **Request Body:**
  ```json
  {
    "email": "string"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Successfully subscribed to newsletter"
  }
  ```
- **Error Response (duplicate):**
  ```json
  {
    "success": false,
    "message": "Email already subscribed"
  }
  ```

#### Get Reviews (already mocked)
- **GET** `/api/reviews`
- **Response:** Array of review objects
- **Note:** Currently using mock data from `mock.js`, can be migrated to DB later

### 3. Frontend Integration Points

#### Files to Update:
1. **HomePage.jsx** - Update form submission handlers:
   - `handleContactSubmit()` - Change from mock to API call
   - `handleNewsletterSubmit()` - Change from mock to API call

2. **Remove dependency on mock.js** for dynamic data (keep for gallery images if needed)

### 4. Implementation Steps

**Step 1: Backend Models**
- Create ContactMessage model in `/app/backend/models/` or in server.py
- Create NewsletterSubscriber model
- Add indexes for email fields

**Step 2: Backend Endpoints**
- Implement `/api/contact` POST endpoint with validation
- Implement `/api/newsletter/subscribe` POST endpoint with duplicate check
- Add proper error handling

**Step 3: Frontend Integration**
- Update HomePage.jsx to use axios for API calls
- Replace mock toast messages with actual API responses
- Add loading states for form submissions
- Handle errors gracefully with user-friendly messages

**Step 4: Testing**
- Test contact form submission
- Test newsletter subscription
- Test duplicate email handling
- Verify data is saved to MongoDB

### 5. Validation Requirements

#### Contact Form:
- Name: Required, min 2 characters
- Email: Required, valid email format
- Message: Required, min 10 characters

#### Newsletter:
- Email: Required, valid email format, unique

### 6. Error Handling
- Return appropriate HTTP status codes
- Provide clear error messages
- Log errors for debugging

## Mock Data to Keep
- `reviews` array - Can remain as frontend mock for now
- `contactInfo` object - Static business information
- `galleryImages` array - Static image URLs

## Mock Data to Remove After Backend
- Contact form mock submission
- Newsletter mock subscription

## Notes
- All endpoints use `/api` prefix as per Kubernetes ingress rules
- CORS is already configured in backend
- MongoDB connection is established in server.py
