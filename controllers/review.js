const Review=require("../models/review");
const Listing=require("../models/listing");
// post review
module.exports.postReview=async(req,res)=>{
let listing=await Listing.findById(req.params.id);

let newreview=new Review(req.body.review);
newreview.author = req.user._id;
listing.reviews.push(newreview);
await newreview.save();
await listing.save();
req.flash("success","review added");
console.log("new review save");
res.redirect(`/listings/${listing._id}`);
};
//delete review
module.exports.destroyReview=async(req,res,next)=>{
  let {id,reviewid}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
  await Review.findByIdAndDelete(reviewid);
  req.flash("success","review deleted");
  res.redirect(`/listings/${id}`);
};


