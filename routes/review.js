const express = require("express");
const router = express.Router({mergeParams:true}); // mergeParams allows access to :id
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const Listing = require("../models/listing"); // <-- IMPORT Listing!
const ExpressError = require('../utils/ExpressError');
const {validateReview, isLoggedIn,isReviewAuthor}=require("../middleware");

const reviewController=require("../controllers/review");

//reviews route 
//post route
router.post("/",isLoggedIn, validateReview ,wrapAsync(reviewController.postReview));
//delete review route 
router.delete("/:reviewid",isLoggedIn,isReviewAuthor,wrapAsync (reviewController.destroyReview));

module.exports=router;