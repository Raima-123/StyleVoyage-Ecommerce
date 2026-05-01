const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

// Middleware - To serve your HTML, CSS, and JS files
app.use(express.static('./'));
app.use(express.json());

// Updated Product Data with high-reliability image links
const products = [
    {
        id: 1,
        name: "Classic Denim Jacket",
        price: 89.99,
        category: "Men's Wear",
        image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 2,
        name: "Floral Summer Dress",
        price: 49.99,
        category: "Women's Wear",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 3,
        name: "Designer Handbag",
        price: 199.99,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=400"
    }
];

// API Route to fetch products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Start the StyleVoyage Server
app.listen(PORT, () => {
    console.log(`✅ StyleVoyage server is running at http://localhost:${PORT}`);
    console.log('Local product data is active with stable image links.');
});