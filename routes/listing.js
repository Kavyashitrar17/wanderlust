
const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const { listingSchema, reviewSchema } = require("../schema.js");
const Review = require("../models/review");
const Listing = require("../models/listing"); // <-- add this
const ExpressError = require("../utils/ExpressError");
const {isLoggedIn}=require("../middleware.js");
const{isOwner}=require("../middleware.js");
const validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);

  if (error) {
    const msg = error.details.map(el => el.message).join(",");
    return next(new ExpressError(400, msg));
  }
  next();
};

const listingController=require("../controllers/listings.js");
const multer=require("multer");
const {storage}=require('../cloudconfig.js');
const upload=multer({storage});
// CREATE
router.route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
  );

// NEW FORM
router.get("/new", isLoggedIn, listingController.rendernewform);

// SHOW / UPDATE / DELETE
router.route("/:id")
  .get(wrapAsync(listingController.showRoute))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.updateListing)
  )
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing)
  );

// EDIT FORM
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);


 
 module.exports=router;