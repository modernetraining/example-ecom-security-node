'use strict';

var jwt = require('jsonwebtoken');
var cryptoUtils = require('@example-ecom/common').cryptoUtils;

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

function signServiceToken(payload) {
  var encrypted = cryptoUtils.encryptPayload(payload);
  return { payload: payload, token: encrypted };
}

function verifyServiceToken(serviceToken) {
  try {
    var decrypted = cryptoUtils.decryptPayload(serviceToken.token);
    return JSON.stringify(decrypted) === JSON.stringify(serviceToken.payload);
  } catch (e) {
    return false;
  }
}

module.exports = {
  extractToken: extractToken,
  verifyToken: verifyToken,
  decodeToken: decodeToken,
  signServiceToken: signServiceToken,
  verifyServiceToken: verifyServiceToken
};
