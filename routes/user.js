const express = require("express");
const router = express.Router({mergeParams:true});
const User=require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware");
const userController=require("../controllers/users");

//signup route 
router.route("/signup")
.get(userController.rendersignupform)
.post(wrapAsync(userController.signup));

//login route 
router.route("/login")
.get(saveRedirectUrl,userController.renderloginform)
.post(
    passport.authenticate("local",
        {failureRedirect:"/login",
            failureFlash:true
        }),
wrapAsync(userController.login));

//logout route 
router.get("/logout", userController.renderlogoutform);


module.exports=router;