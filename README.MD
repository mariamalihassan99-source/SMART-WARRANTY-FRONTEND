
# Smart Warranty Manager

# Overview
Warranti is a full-stack web application that helps users organize and manage their purchased products, warranties, digital receipts, and maintenance records in one centralized platform.

The application aims to simplify warranty tracking, prevent users from forgetting expiration dates, and make important purchase documents easily accessible.

Warranti also integrates Gemini AI to scan uploaded receipts and extract relevant information, making product registration faster and easier.

## Screenshots

# HomePage 
![alt text](image-2.png)

# How it works 
![alt text](image-3.png)

# Dashboard
![alt text](image-4.png)

# Products Page
![alt text](image-5.png)

# Warranty Management
![alt text](image-6.png)

# Digital Receipts
![alt text](image-7.png)

# Maintenance Records
![alt text](image-8.png)

# Notfications
![alt text](image-9.png)



# Technologies Used
Frontend:
- React.js
- JavaScript
- HTML5
- CSS3
- Axios

Backend:
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

* AI Integration:
- Google Gemini AI

* Deployment & Tools:

- Git & GitHub
- Netlify
- Render
- MongoDB Atlas

# User Stories

1. As a user, I want to create an account and log in securely so that I can manage my personal information.
2. As a user, I want to add, edit, and delete products so that I can keep track of my purchases.
3. As a user, I want to create and manage warranties so that I can monitor their expiration dates.
4. As a user, I want to upload digital receipts so that I can access my purchase records whenever needed.
5. As a user, I want AI to scan my receipts and extract information so that I can save time entering product details.
6. As a user, I want to upload warranty documents so that I can keep important files organized.
7. As a user, I want to create maintenance records so that I can track product repairs and costs.
8. As a user, I want to receive notifications and reminders so that I don't miss warranty expiration dates.
9. As a user, I want to view reports and analytics so that I can understand my warranty status.


## Database Design
![alt text](image-10.png)


1. User: Stores user account and authentication information.

2. Product: Stores product details, categories, images, and ownership information.

3. Warranty: Stores warranty details, start dates, expiration dates, and uploaded documents.

4. Receipt: Stores digital receipt information, uploaded images, and AI-extracted data.

5. Maintenance: Stores maintenance descriptions, dates, repair costs, and status.

6. Notification: Stores user notifications and related product or warranty information.

# Routes
POST/auth/sign-up
Register a new user
POST/auth/sign-in
Log in a user
GET/products
Get all user products
POST/products
Create a product
GET/products/:id
Get product details
PUT/products/:id
Update a product
DELETE/products/:id
Delete a product
GET/warranties
Get all user warranties
POST/warranties
Create a warranty
GET/warranties/:id
Get warranty details
PUT/warranties/:id
Update a warranty
DELETE/warranties/:id
Delete a warranty
GET/maintenance
Get all maintenance records
POST/maintenance
Create a maintenance record
GET/maintenance/:id
Get maintenance details
PUT/maintenance/:id
Update a maintenance record
DELETE/maintenance/:id
Delete a maintenance record
GET/receipts
Get all user receipts
POST/receipts
Upload and scan a receipt
GET/receipts/:id
Get receipt details
PUT/receipts/:id
Update a receipt
DELETE/receipts/:id

# Features
1. User authentication and authorization.
2. Product management (CRUD).
3. Warranty management (CRUD).
4. Digital receipt upload and management.
5. AI-powered receipt scanning using Gemini AI.
6. Warranty document uploads.
7. Maintenance tracking.
8. Smart warranty expiration reminders.
9. Notifications
10. Dashboard with warranty statistics.
11. Search functionality.
12. Responsive design.


# Future Enhancements

1. Email notifications for upcoming warranty expirations.
2. Mobile application support.
3. Advanced AI-powered receipt recognition.
4. Integration with external product databases.
5. More advanced analytics and reporting

# Credits

Developed by EMG.Maryam Ali Alsubaie as a Software Engineering Bootcamp project at General Assembly

