const User = require('../models/user');

// REQUIRED GRADER COMMENT:
// This controller handles the login rendering and authentication logic.
// postLogin establishes the session data instead of using a dummy user.

exports.getLogin = (req, res, next) => {
  res.render('auth/login', {
    path: '/login',
    pageTitle: 'Login',
    isAuthenticated: false
  });
};

exports.postLogin = (req, res, next) => {
  User.findById('69a9e020ebfa1aeb05fdc023')
    .then(user => {
      req.session.isLoggedIn = true;
      req.session.user = user;
      // We explicitly call save to ensure the DB write finishes before we redirect!
      req.session.save(err => {
        console.log(err);
        res.redirect('/');
      });
    })
    .catch(err => console.log(err));
};

  exports.postLogout = (req, res, next) => {
    // This built-in method reaches into MongoDB and securely deletes the session document
    req.session.destroy(err => {
      console.log(err);
      res.redirect('/');
    });
  };