module.exports = {
  ensureAuth: function (req, res, next) {
    if (req.isAuthenticated()) {
      return next();
    } else {
      res.redirect("/login");
    }
  },
  requireRole: function (role) {
    return(req, res, next) => {
    if (req.user && req.user.role === role) {
      return next();
    } else {
      res.redirect("/portal");
    }
  }
  },
};
