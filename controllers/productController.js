const productServices = require("../services/productServices")

const getAllProducts = (req,res)=>{
    const result = productServices.getProducts();
    res.send(result);

}


const addProduct = (req,res)=>{
    const result = productServices.addNewProduct()
res.send(result)
}


const getProductById = (req,res)=>{
    const id = req.params.id;
    const result = productServices.fetchProductById(id)
res.send(result)
}


module.exports ={
    getAllProducts,
    addProduct,
    getProductById
}