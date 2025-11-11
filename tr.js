const express= require("express");
const app= express();

app.get("/",function(req,res){
    console.log("thomas roka is unstopable. I am godfather of grok");
})
app.listen(3000);