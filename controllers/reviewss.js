const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js"); 
const ExpressError = require("../utils/expresserror.js");

module.exports.createReview=async (req, res)=>{
    console.log("REVIEW ROUTE HIT"); 
    let listing = await Listing.findById(req.params.id);
    if(!listing){
        throw new ExpressError(404, "Listing not found");
    }
if(!req.body.review){
        throw new ExpressError(400, "Review data missing");
    }
let newreview = new Review(req.body.review);

newreview.author= req.user._id;
listing.reviews.push(newreview);
 await newreview.save();
    await listing.save();
    req.flash("success", "New Review Created");

 res.redirect(`/listing/${listing._id}`); 
}


module.exports.deleteReview=async(req, res)=>{
    let{id,reviewId}= req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted");

    res.redirect(`/listing/${id}`);
    }