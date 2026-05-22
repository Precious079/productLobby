const express = require('express');
const mongoose = require('mongoose')
const app = express()
const port = 3000;
const Product = require('./modules/product.modules.js');

//Middleware
app.use(express.json());


app.get('/', (req, res) => {
    res.send("Hello form Node API Server Updated");
});


//CREATING PRODUCT API (POST)

app.post('/api/products', async (req, res) => {
    try{
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

//GETTING PRODUCT API (GET)

app.get('/api/products', async (req, res) => {
    try{
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

//GET PRODUCT API BY ID

app.get('/api/products/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findById(id);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

//UPDATE PRODUCT API

app.put('/api/products/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        
        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }

        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({message: error.message});
    }
});

//DELETE A PRODUCT (DELETE)

app.delete('/api/products/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);

        if(!product) {
            return res.status(404).json({message: "Product not found"});
        }
        res.status(200).json({message: "Product deleted successfully"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
})

mongoose.connect('mongodb://Loner_079:SaVaGEmOnSTER@ac-rkoxzck-shard-00-00.exesf0h.mongodb.net:27017,ac-rkoxzck-shard-00-01.exesf0h.mongodb.net:27017,ac-rkoxzck-shard-00-02.exesf0h.mongodb.net:27017/Node-API?ssl=true&replicaSet=atlas-11t7zc-shard-0&authSource=admin&appName=BackendDB')
.then(() => {
    console.log('Connected to database');
    app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    });
})
.catch(() => {
    console.log('Connection Failed');
});
