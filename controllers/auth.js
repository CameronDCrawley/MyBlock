const passport = require("passport");
const User = require("../app/models/User")

exports.getLogin = (req, res) => {
  if (req.user) {
    return res.redirect("/portal");
  }
  res.render("login", {
   role:req.query.role === 'organization' ? 'organization' : 'volunteer',
            message:[...req.flash('volunteerLoginMessage'),...req.flash('organizationLoginMessage')]  
           
  });
};

exports.postLogin = (req, res, next) => {
  const role = req.body.role === "organization" ? "organization" : "volunteer";
  passport.authenticate(`${role}-login`, (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.redirect(`/login?role=${role}`);
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      res.redirect(req.session.returnTo || "/portal");
    });
  })(req, res, next);
};

  


exports.logout = (req, res, next) => {
  req.logout((err) => {
  if (err) {
    return next(err)
  }
req.session.destroy((err) => {
    if (err)
      console.log("Error : Failed to destroy the session during logout.", err);
    req.user = null;
    res.redirect("/login");
  });
  })
  
};

exports.getSignup = (req, res) => {
  if (req.user) {
    return res.redirect("/portal");
  }
  res.render("signup", {
    message:req.flash("signupMessage"),
  });
};

exports.postSignup = (req, res, next) => {
 passport.authenticate("local-signup", (err, user, info) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      return res.redirect("/signup");
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      res.redirect("/portal");
    });
  })(req, res, next);

}

exports.postGuest = async (req, res, next) => {
  try {
    const role = req.body.role === "organization" ? "organization" : "volunteer";
    const guest = await User.create({
      guest: true,
      role: role,
      name: role === "organization" ? "Guest Organization" : "Guest",
    });

    req.logIn(guest, (err) => {
      if (err) {
        return next(err);
      }
      res.redirect("/portal");
    });
  } catch (err) {
    next(err);
  }
};
