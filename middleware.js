const Listing= require("./models/listing");
const {reviewSchema}= require("./schema.js");
const ExpressError= require("./utils/expresserror.js");
const {listingSchema }= require("./schema.js");
const Review = require("./models/reviews"); 

module.exports.validateReview=(req,res,next)=>{
    let {error}= reviewSchema.validate(req.body);
    if(error){
    let errmsg=error.details.map((el)=>el.message).join(",");
    throw new ExpressError(400,errmsg);
}else{
        next();
    }}

    module.exports.validateListing = (req, res, next) => {
        let { error } = listingSchema.validate(req.body);   // ✅ THIS LINE
    
        if (error) {
            let errmsg = error.details.map((el) => el.message).join(",");
            throw new ExpressError(400, errmsg);
        } else {
            next();
        }
    };

module.exports.isLoggedIn=(req, res, next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl= req.originalUrl;
        req.flash("error", "you must be logged in to create listing");
        return res.redirect("/login"); 
    }

    next();

}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }

    next();
}

module.exports.isOwner= async (req,res,next)=>{
    if(!req.user) {
        req.flash("error","Please login first");
        return res.redirect("/login");
    }
    let { id } = req.params;

    let listing= await Listing.findById(id);

    if (!listing || !listing.owner || !listing.owner.equals(req.user._id)) {
        req.flash("error", "You dont have permission");
         return res.redirect(`/listing/${id}`);
       };
       next();

}

module.exports.isAuthor= async (req,res,next)=>{

    let { id,reviewId } = req.params;

    if(!req.user){
        req.flash("error","Please login first");
        return res.redirect("/login");
    }

    let review = await Review.findById(reviewId);

    if (!review) {
        req.flash("error","Review not found");
        return res.redirect(`/listing/${id}`);
    }
    

    if (!review.author.equals(req.user._id)) {
        req.flash("error", "You dont have permission");
         return res.redirect(`/listing/${id}`);
       };
       next();

}


// module.exports.validateListing=(req,res,next)=>{
//     let {error}= listingSchema.validate(req.body);
//     if(error) 
//         {
//     let errmsg=error.details.map((el)=>el.message).join(",");
//     throw new ExpressError(400,errmsg);
//          }
//     else
//     {
//         next();
//     }}

