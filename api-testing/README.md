# API Testing Project

## Overview

This project demonstrates API testing using a simple REST API created with json-server.

---

## API Setup

Database (db.json):  
Contains a list of users with basic attributes.

---

## Endpoints Tested

Base URL:  
http://localhost:3000/users

---

## Tests Performed

### GET – Retrieve Users

- Validate response status (200 OK)
- Validate response structure

### POST – Create New User

- Send new user data
- Validate creation (201 Created)

### PUT – Update User

- Replace full user data
- Validate updated response

### PATCH – Partial Update

- Update specific fields
- Validate changes

### DELETE – Remove User

- Delete user by ID
- Validate removal

---

## Tools Used

- Postman
- json-server

---

## Skills Demonstrated

- API Testing
- RESTful APIs
- CRUD Operations
- Request & Response Validation

---

## Requirements

- Node.js installed
- npm installed

---

## How to Run

To run the API locally:

```bash
npx json-server --watch db.json
```
