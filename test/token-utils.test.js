'use strict';

var expect = require('chai').expect;
var jwt = require('jsonwebtoken');
var tokenUtils = require('../lib/token-utils');

describe('tokenUtils', function() {
  var secret = 'test-secret';
  var payload = { sub: 'user-123', name: 'Test User' };

  describe('extractToken()', function() {
    it('should extract token from Bearer header', function() {
      var req = { headers: { authorization: 'Bearer my-token-123' } };
      expect(tokenUtils.extractToken(req)).to.equal('my-token-123');
    });

    it('should return null if no authorization header', function() {
      var req = { headers: {} };
      expect(tokenUtils.extractToken(req)).to.be.null;
    });

    it('should return null if not Bearer scheme', function() {
      var req = { headers: { authorization: 'Basic abc123' } };
      expect(tokenUtils.extractToken(req)).to.be.null;
    });
  });

  describe('verifyToken()', function() {
    it('should resolve with decoded payload for valid token', function(done) {
      var token = jwt.sign(payload, secret);
      tokenUtils.verifyToken(token, secret)
        .then(function(decoded) {
          expect(decoded.sub).to.equal('user-123');
          expect(decoded.name).to.equal('Test User');
          done();
        })
        .catch(done);
    });

    it('should reject for invalid token', function(done) {
      tokenUtils.verifyToken('invalid-token', secret)
        .then(function() {
          done(new Error('Should have rejected'));
        })
        .catch(function(err) {
          expect(err).to.exist;
          done();
        });
    });
  });

  describe('decodeToken()', function() {
    it('should decode token without verification', function() {
      var token = jwt.sign(payload, secret);
      var decoded = tokenUtils.decodeToken(token);
      expect(decoded.sub).to.equal('user-123');
    });

    it('should return null for invalid token', function() {
      var decoded = tokenUtils.decodeToken('not-a-jwt');
      expect(decoded).to.be.null;
    });
  });
});
