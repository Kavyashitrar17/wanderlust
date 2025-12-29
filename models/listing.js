const mongoose=require("mongoose");
const Schema=mongoose.Schema;
const Review=require("./review.js");
const listingSchema=new Schema({
    title:String,
    description:String,
    image: {
    filename: { type: String, default: "listingimage" },
    url: { 
      type: String, 
      default:  "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60" 
    }
  },
    price:{
    type: Number,
    required: true // Good practice to prevent this error
  },
    location:String,
    country:String,
    reviews:[
      {
      type:Schema.Types.ObjectId,
      ref:"Review",

    }],
    owner:{
      type:Schema.Types.ObjectId,
      ref:"User"

    },
    geometry:{
     
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  
    }
});
listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
  await Review.deleteMany({id:{$in:listing.reviews}});
  }
});
const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;


