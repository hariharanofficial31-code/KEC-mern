let express=require('express');
var userRoute=require("./Routing/userRouting")
var productRoute=require("./Routing/productRouter")
var cartRoute=require("./Routing/cartRouter")
let database=require('./Config/db');
var env=require("dotenv")
var port =5000;
let cors=require('cors');
env.config()
let server=express();
server.use(express.json());
database();
server.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}));

server.use("/auth",userRoute);
server.use("/product",productRoute);
server.use("/cart",cartRoute);

server.listen(port,()=>{
    console.log("server is a running successfully");
})
