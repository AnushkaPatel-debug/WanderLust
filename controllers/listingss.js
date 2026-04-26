const Listing = require("../models/listing.js");
const ExpressError = require("../utils/expresserror.js");


module.exports.index =async (req, res)=>{
    console.log("ROUTE HIT");  
const alllisting= await Listing.find({});
    res.render("listing/index", { alllisting });
}

module.exports.renderNewForm= (req,res)=>{
    res.render("listing/new");
 }

module.exports.showListing=async(req, res)=>{
    let {id}= req.params;
    const listing = await Listing.findById(id).populate({path: "reviews", populate: {path:"author"}}).populate("owner");
  
    if(!listing){
      req.flash("error", "listing you requested for does not exist");
      return res.redirect("/listing");
    }
  
    res.render("listing/show", { listing });
  }

module.exports.createListing= async (req, res, next)=>{
    const newlisting = new Listing(req.body.listing);
    if (req.file) {
        newlisting.image = {
          url: req.file.path,
          filename: req.file.filename,
          
        };
      }
    
    newlisting.owner = req.user._id;  
    // newlisting.image={url, filename};
 await newlisting.save();
 req.flash("success", "New Listing Created");
    res.redirect("/listing");
    }


module.exports.editListing=async (req,res)=>{
        let {id}= req.params;
        const listing= await Listing.findById(id);

        let originalimage=listing.image.url;
        originalimage=originalimage.replace("/upload", "/upload/h_300,w_250");
        res.render("listing/edit", {listing, originalimage});
        }

        module.exports.updateListing = async (req, res) => {
            let { id } = req.params;
          
            if (!req.body.listing) {
              throw new ExpressError(400, "send valid data for listing");
            }
          
            let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
          
            // ✅ only update image if new file uploaded
            if (req.file) {
              listing.image = {
                url: req.file.path,
                filename: req.file.filename,
                
              };
              // listing.image = {url, filename},
              await listing.save();
            }
          
            req.flash("success", "listing Updated");
            res.redirect(`/listing/${id}`);
          };

module.exports.deleteListing=async (req,res)=>{
    let {id}= req.params;
    let deleted= await Listing.findByIdAndDelete(id);
req.flash("success", "Listing Deleted");

 res.redirect("/listing");
}