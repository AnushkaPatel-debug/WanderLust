const mongoose = require("mongoose");
const Review = require("./reviews");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        filename: {
            type: String,
            default: "listingimage",
        },
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
            set: (v) =>
                v === ""
                    ? "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
                    : v,
        },
    },
    price: Number,
    location: {
        type: String,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },

    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref: "Review", 
        }

    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
    },

    // category:{
    //     type: String,
    //     enum:["mountains","arctic","farms","deserts"]    }
});
listingSchema.post("findOneAndDelete", async function (doc) {
    if (doc) {
      await Review.deleteMany({ _id: { $in: doc.reviews } });
    }
  });
const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;