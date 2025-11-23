const productModel = require('../models/product.model');

// Create and Save a new Product
async function createProduct(req, res) {
    const { image, title, name, description, category, price:{amount, currency} } = req.body;
try{
    const product= await productModel.create({
        image,title,name,description,category,price:{amount,currency}
    });
    res.status(201).json("Product created successfully",product);
}catch(error){
    res.status(500).json({message:"Error creating product", error:error.message});
    
}
}

// get Item
async function getItem(req, res) {
  try {
    const products = await productModel.find();

    res.status(200).json({
      message: "Products fetched successfully",
      data: products
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message
    });
  }
}


module.exports = { createProduct, getItem};