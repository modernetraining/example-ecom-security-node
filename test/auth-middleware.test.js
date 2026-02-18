'use strict';

var expect = require('chai').expect;
var authMiddleware = require('../lib/auth-middleware');

describe('authMiddleware', function() {
  describe('authenticate()', function() {
    it('should return a function', function() {
      var middleware = authMiddleware.authenticate();
      expect(middleware).to.be.a('function');
    });
  });

  describe('optionalAuth()', function() {
    it('should return a function', function() {
      var middleware = authMiddleware.optionalAuth();
      expect(middleware).to.be.a('function');
    });
  });
});
