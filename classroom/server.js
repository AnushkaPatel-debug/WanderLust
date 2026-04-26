const express= require("express");
const app= express();
const user= require("./routes/user.js");
const post= require("./routes/post.js");
const session=require("express-session");

app.use(session({secret: "mysupersecretstring"}));
app.get("/test", (req,res)=>{
    res.send("test succesful");
});


