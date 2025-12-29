const Listing=require("../models/listing");
const ExpressError = require("../utils/ExpressError");
const mbxGeocoding= require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

//index route 
module.exports.index=async (req,res,next)=>{
const alllistings=await Listing.find({});
if (!alllistings) {
      throw new ExpressError(404, "Listing Not Found");
    }
res.render("listings/index",{alllistings});
 
};
//new route 
module.exports.rendernewform=(req,res)=>{
  res.render("listings/new");
};

//show route 
module.exports.showRoute=async(req,res)=>{
  let {id}=req.params;
  
  const listing=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
  if(!listing){
    req.flash("error","listing does not exists");
    res.redirect("/listings");
  }
  
  res.render("listings/show",{listing});
  
  

};
//edit route 
module.exports.renderEditForm = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist");
    return res.redirect("/listings");
  }

  let originalImageUrl = null;

  if (listing.image && listing.image.url) {
    originalImageUrl = listing.image.url.replace(
      "/upload/",
      "/upload/h_300,w_250/"
    );
  }

  res.render("listings/edit", { listing, originalImageUrl });
};

//create route 
module.exports.createListing=async(req,res,)=>{
  let response=await geocodingClient.forwardGeocode({
  query:req.body.listing.location,
  limit: 1
})
  .send();
  
  let filename=req.file.filename;
  let url=req.file.path;
 const newListing=new Listing(req.body.listing);
 newListing.owner=req.user._id;
 newListing.image={url,filename};
 newListing.geometry=response.body.features[0].geometry
  let savedListing=await newListing.save();
  console.log(savedListing);
  req.flash("success","new listing created");
  res.redirect("/listings");
    
    };

//update route 
// update route (CORRECT)
module.exports.updateListing = async (req, res,next) => {
  let {id}=req.params;
  let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
if(typeof req.file !==undefined){
let filename=req.file.filename;
  let url=req.file.path;
 listing.image={url,filename};
 await listing.save();
}

  req.flash("success", "Listing updated");
  res.redirect(`/listings/${id}`);
};

 module.exports.deleteListing=async(req,res)=>{
   let {id}=req.params;
   let deletedListing=await Listing.findByIdAndDelete(id);
   req.flash("success"," listing  deleted");
   res.redirect("/listings");
 };   