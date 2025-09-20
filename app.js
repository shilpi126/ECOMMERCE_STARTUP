const express = require("express");
const userRoutes = require("./routes/userRoutes")
const cartRoutes = require("./routes/cartRoutes")
const productRoutes = require("./routes/productRoutes")
const app = express();
const port = 3000;

app.get("/",(req,res)=>{
    res.send("<h1>Welcome To Ecommer Startup Project</h1>")
})
app.use("/users",userRoutes)
app.use("/products",productRoutes)
app.use("/cart",cartRoutes)

app.use((req,res)=>{
    res.status(404).send("<h1>404 -  Page Not Found !</h1>")
})


app.listen(port,()=>{
    console.log("server is running on port 3000")
})
