# @example-ecom/security

Shared Passport.js JWT middleware for Keycloak OAuth2 token validation.

## Usage

```javascript
var security = require('@example-ecom/security');

security.configurePassport({
  jwksUri: 'http://keycloak:8180/realms/ecom-realm/protocol/openid-connect/certs'
});

app.use('/api/protected', security.authenticate(), handler);
```

## Testing

```bash
npm test
```
