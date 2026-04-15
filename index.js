const e=require("express");
const hbs=require("hbs");
const n=e();
n.get("/",(req,res)=>{
    res.render("Home.hbs");
})
n.use(e.urlencoded({extended:false}));
n.post("/getdata",(req,res)=>{
    console.log(req.body);
});
n.listen(1234,()=>{
    console.log("port connected");
});
