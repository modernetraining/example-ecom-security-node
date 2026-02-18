'use strict';

var passport = require('passport');
var JwtStrategy = require('passport-jwt').Strategy;
var ExtractJwt = require('passport-jwt').ExtractJwt;
var jwksRsa = require('jwks-rsa');
var url = require('url');

function configurePassport(options) {
  var jwksUri = (options && options.jwksUri) || 'http://keycloak:8180/realms/ecom-realm/protocol/openid-connect/certs';
  var parsedUri = url.parse(jwksUri);
  if (!parsedUri.hostname) {
    throw new Error('Invalid JWKS URI: ' + jwksUri);
  }

  var opts = {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKeyProvider: jwksRsa.passportJwtSecret({
      cache: true,
      rateLimit: true,
      jwksRequestsPerMinute: 5,
      jwksUri: url.format(parsedUri)
    }),
    algorithms: ['RS256']
  };

  passport.use(new JwtStrategy(opts, function(jwtPayload, done) {
    return done(null, jwtPayload);
  }));

  return passport;
}

module.exports = { configurePassport: configurePassport };
