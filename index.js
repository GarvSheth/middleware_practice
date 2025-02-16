const express=require("express");
const { default: ExpressError } = require("./ExpressError");
const app = express();

app.listen("8000", () => {
    console.log("started..");
})

const giveaccess= function(){
    const {token} = req.query;
    if(token === "allow"){
        return next();
    }
    throw new ExpressError(403,"Access Denied");
};

app.use((err,req,res,next) => {
    console.log("abc");
    // let {status=500, message="Access Denied"}=req.query;
    // res.status(status).send("not allowed");
});

app.get("/admin",giveaccess,(req,res) => {
    res.send("You got the access");
});

app.get("/", (req,res)=>{
    res.send("This is home page");
})

app.use("/call", (err, req, res, next) => {
    console.log("Error!");
    res.send(err);
})

app.get("/call", (req,res) => {
    abcd=sakbv;
})

