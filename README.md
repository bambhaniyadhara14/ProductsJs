# 🛍️ Product Management System

A simple, responsive, and user-friendly **Product Management System** built using **HTML, CSS, and JavaScript**.

This project allows users to manage products directly from the browser. Users can add new products, view products, edit product details, delete products, and sort products according to price.

Product information is stored using **Browser LocalStorage**, so the data remains available even after refreshing or reopening the page.

---

## 🌟 Features

### ➕ Add Product

Users can add a new product by entering:

- Product Name
- Product Price
- Product Category
- Product Image URL

### 📋 View Products

All available products are displayed dynamically as product cards.

Each product card contains:

- Product Image
- Product Name
- Product Price
- Product Category
- Edit Button
- Delete Button

### ✏️ Edit Product

Users can update existing product information whenever required.

Users can edit:

- Product Name
- Product Price
- Product Category
- Product Image

### 🗑️ Delete Product

Users can remove products easily.

Before deleting a product, a confirmation message is displayed.

### 💰 Product Sorting

Products can be sorted according to their price.

Available sorting options:

- All Products
- Price Low To High
- Price High To Low

### 💾 LocalStorage

Product information is stored in the browser using **LocalStorage**.

The data remains available even after:

- Page Refresh
- Browser Reload
- Closing and Reopening the Browser

---

## 🛠️ Technologies Used

- **HTML5** – For creating the structure of the application
- **CSS3** – For styling and responsive design
- **JavaScript** – For functionality and dynamic product management
- **JSON** – For handling product data
- **LocalStorage** – For storing product information in the browser

---

## 📸 Project Preview

![Product Management System](./product.png)

---

## 🔄 CRUD Operations

This project demonstrates basic **CRUD functionality**.

| Operation | Description |
|----------|-------------|
| 🟢 Create | Add a new product |
| 🔵 Read | Display stored products |
| 🟡 Update | Edit product information |
| 🔴 Delete | Remove a product |

---

## 📚 Concepts Practiced

This project helped me understand and practice:

- JavaScript Basics
- Variables
- Arrays
- Objects
- Functions
- Conditional Statements
- Events
- DOM Manipulation
- Dynamic HTML Elements
- Array Methods
- JSON
- LocalStorage
- CRUD Operations
- User Input
- Browser Storage
- Sorting
- `JSON.stringify()`
- `JSON.parse()`
- `prompt()`
- `confirm()`

---

## ⚙️ How It Works

### 1. Product Data

The application contains product information such as:

- Product Name
- Product Price
- Product Category
- Product Image

### 2. LocalStorage

Product data is converted into JSON format and stored in the browser using LocalStorage.

### 3. Display Products

JavaScript retrieves product data from LocalStorage and dynamically creates product cards on the webpage.

### 4. Add Product

Clicking the **Add Product** button allows users to enter:

- Product Name
- Product Price
- Product Category
- Product Image URL

The new product is then added to LocalStorage.

### 5. Edit Product

The **Edit** button allows users to update existing product information.

### 6. Delete Product

The **Delete** button removes the selected product after confirmation.

### 7. Sort Products

The dropdown menu allows users to sort products by price:

- Price Low To High
- Price High To Low

---

## 🧩 Main JavaScript Functions

| Function | Purpose |
|----------|---------|
| `addProduct()` | Adds a new product |
| `displayProducts()` | Displays products dynamically |
| `getProducts()` | Sorts products according to price |
| `editProduct()` | Updates product information |
| `deleteProduct()` | Deletes a product |

---

## 📂 Project Structure

```text
Product-Management-System
│
├── index.html
├── style.css
├── scrpit.js
├── product.png
└── README.md

---

## 👩‍💻 Author

### Dhara Bambhaniya

**Frontend / Full Stack Fresher Developer**

GitHub: **bambhaniyadhara14**

---

⭐ If you like this project, please consider giving it a star on GitHub! ❤️
