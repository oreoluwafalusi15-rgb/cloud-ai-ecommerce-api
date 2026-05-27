const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Sneakers", category: "Shoes", price: 25000, description: "Comfortable everyday sneakers" },
  { id: 2, name: "Hoodie", category: "Clothes", price: 18000, description: "Warm cotton hoodie" },
  { id: 3, name: "Laptop Bag", category: "Accessories", price: 12000, description: "Durable laptop bag" },
  { id: 4, name: "Phone Case", category: "Accessories", price: 5000, description: "Protective phone case" },
  { id: 5, name: "Smart Watch", category: "Electronics", price: 45000, description: "Fitness and notification smart watch" }
];

const cart = [];
const orders = [];

app.get("/", (req, res) => {
  res.send("Cloud AI E-commerce API is running successfully");
});

app.get("/api/products", (req, res) => {
  res.json({ message: "Products fetched successfully", products });
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(item => item.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ message: "Product fetched successfully", product });
});

app.post("/api/ai/recommend", (req, res) => {
  const { preference } = req.body;

  if (!preference) {
    return res.status(400).json({ message: "Please provide a product preference" });
  }

  const recommendations = products.filter(product =>
    product.category.toLowerCase().includes(preference.toLowerCase()) ||
    product.name.toLowerCase().includes(preference.toLowerCase()) ||
    product.description.toLowerCase().includes(preference.toLowerCase())
  );

  res.json({
    message: "Cloud AI product recommendation generated successfully",
    userPreference: preference,
    recommendations
  });
});

app.post("/api/ai/search", (req, res) => {
  const { searchTerm } = req.body;

  if (!searchTerm) {
    return res.status(400).json({ message: "Please provide a search term" });
  }

  const results = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  res.json({
    message: "AI search completed successfully",
    searchTerm,
    results
  });
});

app.post("/api/cart", (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(item => item.id === Number(productId));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const cartItem = {
    productId: product.id,
    name: product.name,
    price: product.price,
    quantity: quantity || 1
  };

  cart.push(cartItem);

  res.json({ message: "Product added to cart successfully", cartItem, cart });
});

app.get("/api/cart", (req, res) => {
  res.json({ message: "Cart fetched successfully", cart });
});

app.post("/api/orders", (req, res) => {
  const { customerName, items, total } = req.body;

  if (!customerName || !items || !total) {
    return res.status(400).json({ message: "Please provide customerName, items, and total" });
  }

  const order = {
    id: orders.length + 1,
    customerName,
    items,
    total,
    status: "Pending"
  };

  orders.push(order);

  res.json({ message: "Order created successfully", order });
});

app.get("/api/orders", (req, res) => {
  res.json({ message: "Orders fetched successfully", orders });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
