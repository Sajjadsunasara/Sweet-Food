const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const db = require("./db/Connection")
const Categories = require("./routes/categoriesRoute/CategoriesRoute")
const adminlogin = require("../server/routes/authRoute/AdminLoginRoute")
const Products = require("./routes/productRoute/ProductRoute")

const app = express();
const PORT = process.env.PORT || 3000;
const URL = process.env.URL || `http://localhost:${PORT}`

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));


app.use("/",Categories);
app.use("/",adminlogin);
app.use("/",Products);



db.connect((err)=>{
    if(err){
        console.err("Database Connection Failed!",err);
        return;
    }   
    app.listen(PORT, ()=>{
        console.log(`Connected!! Server Running On ${URL}`);
    })
})