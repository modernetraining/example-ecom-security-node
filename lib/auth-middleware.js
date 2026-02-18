'use strict';

var passport = require('passport');

function authenticate() {
  return passport.authenticate('jwt', { session: false });
}

function optionalAuth() {
  return function(req, res, next) {
    passport.authenticate('jwt', { session: false }, function(err, user) {
      if (user) {
        req.user = user;
      }
      next();
    })(req, res, next);
  };
}

module.exports = {
  authenticate: authenticate,
  optionalAuth: optionalAuth
};
