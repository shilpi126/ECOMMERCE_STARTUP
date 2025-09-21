

const getProducts = ()=>{
return "Fetching all products";
}


const addNewProduct = ()=>{
return "Adding a new product"
}


const fetchProductById = (id)=>{
   
return `Fetching product with ID :${id}`
}


module.exports = {
    getProducts,
    fetchProductById,
    addNewProduct,
}