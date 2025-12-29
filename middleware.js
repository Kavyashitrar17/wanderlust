const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError");
const { reviewSchema } = require("./schema");

// ==========================
// AUTH CHECK
// ==========================
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in");
    return res.redirect("/login");
  }
  next();
};

// ==========================
// SAVE REDIRECT URL
// ==========================
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};

// ==========================
// LISTING OWNER CHECK
// ==========================
module.exports.isOwner = async (req, res, next) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings");
  }

  if (!req.user || !listing.owner.equals(req.user._id)) {
    req.flash("error", "You are not the owner of this listing");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

// ==========================
// REVIEW VALIDATION (JOI)
// ==========================
module.exports.validateReview = (req, res, next) => {
  if (req.body.review?.rating !== undefined) {
    let rating = req.body.review.rating;
    if (Array.isArray(rating)) rating = rating[rating.length - 1];
    req.body.review.rating = Number(rating);
  }

  const { error } = reviewSchema.validate(req.body);
  if (error) {
    const msg = error.details.map(el => el.message).join(",");
    return next(new ExpressError(400, msg));
  }

  next();
};

// ==========================
// REVIEW AUTHOR CHECK
// ==========================
module.exports.isReviewAuthor = async (req, res, next) => {
  const { id, reviewid } = req.params;
  const review = await Review.findById(reviewid);

  if (!review) {
    req.flash("error", "Review not found");
    return res.redirect(`/listings/${id}`);
  }

  if (!req.user || !review.author.equals(req.user._id)) {
    req.flash("error", "You cannot delete this review");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

