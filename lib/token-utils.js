'use strict';

var jwt = require('jsonwebtoken');

function extractToken(req) {
  var authHeader = req.headers && req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
}

function verifyToken(token, secret) {
  return new Promise(function(resolve, reject) {
    jwt.verify(token, secret, function(err, decoded) {
      if (err) {
        reject(err);
      } else {
        resolve(decoded);
      }
    });
  });
}

function decodeToken(token) {
  return jwt.decode(token);
}

module.exports = {
  extractToken: extractToken,
  verifyToken: verifyToken,
  decodeToken: decodeToken
};
