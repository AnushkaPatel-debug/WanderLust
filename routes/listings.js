if(process.env.NODE_ENV != "production"){

require("dotenv").config();

}
console.log(process.env);
const express= require("express");
const router=express.Router();
const wrapasync= require("../utils/wrapasync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner,validateListing}= require("../middleware.js");
const ExpressError= require("../utils/expresserror.js");
const { populate } = require("../models/user.js");
const listingController= require("../controllers/listingss.js");
const multer  = require("multer");
const {storage}= require("../cloudconfig.js");
const upload = multer({ storage });




router.route("/")
.get( wrapasync(listingController.index))
// .post(isLoggedIn, validateListing , wrapasync(listingController.createListing))
.post(
    isLoggedIn,
    upload.single('listing[image]'),  // also fix name (see below)
    validateListing,
    wrapasync(listingController.createListing)
  );

//new route
router.get("/new",isLoggedIn, listingController.renderNewForm);


router.route("/:id")
.get( wrapasync(listingController.showListing))
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapasync(listingController.updateListing)
  )
.delete( isLoggedIn,isOwner, wrapasync (listingController.deleteListing)); 



//edit route
router.get("/:id/edit",isLoggedIn,isOwner, wrapasync (listingController.editListing));



    

module.exports=router;
