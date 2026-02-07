# Rajdhani Total Care – Internship Assignment

This project is a responsive product showcase website created as part of the Internshala Internship Assignment for Rajdhani Chem Industries (Rajdhani Total Care).

The website displays cleaning products, allows category filtering, shows customer testimonials and articles, and includes a working distributor enquiry form connected to a backend database.

---

## Features

- Modern grocery-style UI
- Product listing loaded dynamically using JSON
- Category-wise product filtering
- Product enquiry modal
- Customer testimonials & articles section
- Distributor email submission form
- Backend integration using Node.js & MySQL

---

## Technologies Used

Frontend:
- HTML
- CSS
- JavaScript

Backend:
- Node.js
- Express.js
- MySQL

---

## Project Structure

rajdhani-totalcare/
│
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── main.js
│   ├── counters.js
│   └── faq.js
│
├── data/
│   ├── products.json
│   ├── testimonials.json
│   └── articles.json
│
├── images/
│   └── products/
│
├── backend/
│   ├── server.js
│   └── db.js
│
└── README.md

---

## How to Run the Project

### Frontend

1. Open the project folder
2. Double-click index.html  
   OR  
3. Open with VS Code Live Server

---

### Backend

1. Open terminal / PowerShell
2. Navigate to project folder:
   npm install
3. Start server:
   node backend/server.js

Server will run on port 3000.

---

## Database Setup

1. Open MySQL Command Line
2. Run:

   CREATE DATABASE rajdhani_totalcare;
   USE rajdhani_totalcare;

   CREATE TABLE newsletters (
     id INT AUTO_INCREMENT PRIMARY KEY,
     email VARCHAR(100),
     subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );

---

## Testing the Website

- Category buttons filter products
- Enquire Now opens product enquiry modal
- Distributor email is saved to database
- Testimonials and articles load from JSON files

---

## Developed By

Sujal Sargar  
Internshala Internship Assignment – 2026

---

This project is created for educational and internship evaluation purposes.
