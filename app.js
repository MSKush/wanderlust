const express=require("express");
const mongoose=require("mongoose");
const app=express();
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride = require('method-override')
const ejsMate=require("ejs-mate");


app.engine("ejs",ejsMate);
app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"views"));
app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"/Public")));

//mongodb connection
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
main()
    .then(()=>{
        console.log("connected to DB");
    })
    .catch((err)=>{
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}
// all listing
// app.get("/testListing", async(req, res)=>{
//     let sampleListing=new Listing({
//         title:"My new VIlla",
//         description:"By the beach",
//         price:1200,
//         location:"Calangute, Goa",
//         coutry:"India",
//     });

//     await sampleListing.save();
//     console.log("sample was save");
//     res.send("Successful Testing");
//     console.log(sampleListing);
// });
//Root path
app.get("/",(req,res)=>{
    res.send("HI, I am root");
});

//New Route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
});
//Create Route
app.post("/listings", async (req,res)=>{
    // let {title, description, image, price, country, location}=req.body;
    // let mklisting=req.body.listing;
    // console.log(mklisting);
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
});
//index route
app.get("/listings", async (req,res)=>{
    let allListings= await Listing.find({});
    res.render("listings/index.ejs",{allListings});
    console.log(allListings);
});
//  show / Read route
app.get("/listings/:id", async (req,res)=>{
    let {id}=req.params;
    let listing= await Listing.findById(id);
    console.log(listing);
    res.render("listings/show.ejs",{listing});
});
// Edit Route
app.get("/listings/:id/edit", async(req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
    console.log(listing);
    // res.send("hello");
});
//Update Route
app.put("/listings/:id", async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
});

//Delete Route
app.delete("/listings/:id", async (req,res)=>{
    let { id }=req.params;
    let listDelete= await Listing.findByIdAndDelete(id);
    console.log(listDelete);
    res.redirect("/listings");
})

app.listen(8080,()=>{
    console.log("server is listenig to port 8080");
});