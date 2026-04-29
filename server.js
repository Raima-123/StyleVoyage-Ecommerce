const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to serve static files (HTML, CSS, JS)
app.use(express.static('./'));
app.use(express.json());


const products = [
    {
        id: 1,
        name: "Classic Denim Jacket",
        price: 89.99,
        category: "Men's Wear",
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3e674f11-4e9d-4657-ace1-837b830d835f.png"
    },
    {
        id: 2,
        name: "Floral Summer Dress",
        price: 49.99,
        category: "Women's Wear",
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/cdaccc94-d159-4ee7-9926-dd3b25e7c65b.png"
    },
    {
        id: 3,
        name: "Designer Handbag",
        price: 199.99,
        category: "Accessories",
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/6293df01-3842-4e87-9c06-74f43582d2cd.png"
    }
];

// API Route to fetch products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Start the server
app.listen(PORT, () => {
    console.log(`✅ StyleVoyage server is running at http://localhost:${PORT}`);
    console.log('No database connected. Using local data array.');
});