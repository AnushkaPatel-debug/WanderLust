const express= require("express");
const app= express();
const mongoose= require("mongoose");
//const mongo_url="mongodb://127.0.0.1:27017/wanderlust";
const path= require("path");
const methodoverride= require("method-override");
const ejsmate= require("ejs-mate");
const ExpressError= require("./utils/expresserror.js");
const session= require("express-session");
const MongoStore = require("connect-mongo");
const flash= require("connect-flash");
const passport= require("passport");
const localStrategy= require("passport-local");
const User= require("./models/user.js");





const listingsRouter = require("./routes/listings.js");
const reviewsRouter = require("./routes/review.js");
const usersRouter = require("./routes/users.js");

const dbUrl=process.env.ATLASDB_URL;

async function main(){
    await mongoose.connect(dbUrl);
}
main().then(()=>{
    console.log("connected");
}).catch((err)=>{
    console.log(err);
});




// app.get("/",(req, res)=>{
//     res.send("hi");
// });


// 
const store = MongoStore.create({
    mongoUrl: dbUrl,
  });

store.on("error", (err) => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});
const sessionoptions={
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie:{
       expires:Date.now()+ 7*24*60*60*1000,
       maxAge: 7*24*60*60*1000,
       httpOnly: true,
   
    }
   
   }

   


app.use(session(sessionoptions));
app.use(flash());



app.use(passport.initialize());
app.use(passport.session());
passport.use( new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodoverride("_method"));
app.engine("ejs",ejsmate);
app.use(express.static(path.join(__dirname, "/public")));




app.use((req, res, next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser= req.user;
    next();
});


app.get("/demouser", async(req,res)=>{
 let fakeUser= new User({
    email:"student@gmail.com",
    username:"student",
 });

 let registeredUser = await User.register(fakeUser, "helloworld");
 res.send(registeredUser);
});

app.use("/listing" ,listingsRouter);
app.use("/listing/:id/reviews", reviewsRouter);
app.use("/", usersRouter);





app.use((req,res,next)=>{
    next(new ExpressError(404,"page not found"));
});



app.use((err, req, res, next) => {
    console.log("ERROR 👉", err);

    if (res.headersSent) {
        return next(err);   // 🔥 IMPORTANT
    }

    let { statusCode = 500, message = "something went wrong!" } = err;
    res.status(statusCode).render("error", { message });
});


app.listen(8088,(req,res)=>{
    console.log("server is lsitening to port 8088");
});

