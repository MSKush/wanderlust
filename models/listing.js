const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    // image:{
    //     type:String,
    //     default:"https://in.images.search.yahoo.com/search/images?p=default+image&fr=mcafee&type=E210IN826G0&imgurl=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F036%2F280%2F651%2Foriginal%2Fdefault-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg#id=11&iurl=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F036%2F280%2F651%2Foriginal%2Fdefault-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg&action=click",
    //     set: (v) =>
    //         v=== "" ? "https://in.images.search.yahoo.com/search/images?p=default+image&fr=mcafee&type=E210IN826G0&imgurl=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F036%2F280%2F651%2Foriginal%2Fdefault-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg#id=11&iurl=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F036%2F280%2F651%2Foriginal%2Fdefault-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg&action=click" 
    //     :v,
    // },

    image:{
        filename:String,
        url:String,
    },
    price:Number,
    location:String,
    country: String,
});
const Listing=mongoose.model("Listing",listingSchema);
module.exports= Listing;