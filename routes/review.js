const express= require("express");
const router=express.Router({mergeParams:true});
// const Listing = require("../models/listing.js");
const wrapasync= require("../utils/wrapasync.js");
// const ExpressError= require("../utils/expresserror.js");
const Review= require("../models/reviews.js");
const {validateReview,  isAuthor,isLoggedIn}= require("../middleware.js");
const ReviewController= require("../controllers/reviewss.js")


// //reviews route

router.post("/",  isLoggedIn, validateReview, wrapasync(ReviewController.createReview));


//delete review route
router.delete("/:reviewId",isLoggedIn,isAuthor, wrapasync( ReviewController.deleteReview));


module.exports = router;

