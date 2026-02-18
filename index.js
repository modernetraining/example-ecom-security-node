'use strict';

var passportConfig = require('./lib/passport-config');
var authMiddleware = require('./lib/auth-middleware');
var tokenUtils = require('./lib/token-utils');

module.exports = {
  configurePassport: passportConfig.configurePassport,
  authenticate: authMiddleware.authenticate,
  optionalAuth: authMiddleware.optionalAuth,
  extractToken: tokenUtils.extractToken,
  verifyToken: tokenUtils.verifyToken,
  decodeToken: tokenUtils.decodeToken
};
