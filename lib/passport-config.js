'use strict';

var passport = require('passport');
var JwtStrategy = require('passport-jwt').Strategy;
var ExtractJwt = require('passport-jwt').ExtractJwt;
var jwksRsa = require('jwks-rsa');

function configurePassport(options) {
  var opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKeyProvider: jwksRsa.passportJwtSecret({
      cache: true,
      rateLimit: true,
      jwksRequestsPerMinute: 5,
      jwksUri: (options && options.jwksUri) || 'http://keycloak:8180/realms/ecom-realm/protocol/openid-connect/certs'
    }),
    algorithms: ['RS256']
  };

  passport.use(new JwtStrategy(opts, function(jwtPayload, done) {
    return done(null, jwtPayload);
  }));

  return passport;
}

module.exports = { configurePassport: configurePassport };
