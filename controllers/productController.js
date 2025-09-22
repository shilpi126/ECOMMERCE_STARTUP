const productServices = require("../services/productServices");
const { sendErrorResponse, sendResponse } = require("../utils/response");

const getAllProducts = (req,res)=>{
    const result = productServices.getProducts();
    res.send(result);

}


const addProduct = (req,res)=>{
    const result = productServices.addNewProduct()
res.send(result)
}


const getProductById = (req,res)=>{
 try{
       const id = req.params.id;
    if(id > 10){
        let err=new Error("User not found");
        err.statusCode = 404;
        throw err;
    }
    const result = productServices.fetchProductById(id)
    //res.send(result)
    return sendResponse(res,result,200);
 }catch(error){
    return sendErrorResponse(res, error)
 }
}


module.exports ={
    getAllProducts,
    addProduct,
    getProductById
}