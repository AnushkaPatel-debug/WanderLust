const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");

const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(mongo_url);
}

const initdb = async () => {
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({
        ...obj,
        owner: new mongoose.Types.ObjectId("69ddb66b04e0892e5ba7138d")  
      }));
    await Listing.insertMany(initdata.data);
    console.log("Data was initialized");
};

main()
.then(async () => {
    console.log("connected");
    await initdb();
})
.catch((err) => {
    console.log(err);
});