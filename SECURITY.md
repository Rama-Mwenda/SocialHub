# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | ✅ Yes             |
| < 1.0   | ❌ No              |

## Reporting a Vulnerability

If you discover a security vulnerability in SocialHub PWA, please email **security@socialhub.dev** with:

1. **Description** of the vulnerability
2. **Steps to reproduce** the issue
3. **Potential impact** of the vulnerability
4. **Suggested fix** (if available)

**Please do not open public issues for security vulnerabilities.**

## Security Best Practices

### For Users

- Keep your dependencies updated
- Use strong, unique passwords
- Enable two-factor authentication on your Manus account
- Never share your OAuth tokens or API keys
- Review connected social media accounts regularly

### For Developers

- Always use environment variables for secrets
- Never commit `.env` files
- Keep dependencies up to date: `pnpm update`
- Use TypeScript for type safety
- Validate all user inputs
- Use HTTPS for all connections
- Follow OWASP security guidelines

## Dependency Security

We use:
- **Dependabot** for automated dependency updates
- **npm audit** for vulnerability scanning
- **TypeScript** for type safety
- **Drizzle ORM** for SQL injection prevention

To check for vulnerabilities:
```bash
npm audit
pnpm audit
```

## OAuth Security

- OAuth tokens are stored securely in HTTP-only cookies
- Sessions are signed with JWT
- All OAuth flows use PKCE for added security
- Tokens are automatically refreshed

## Data Protection

- User data is encrypted in transit (HTTPS)
- Passwords are never stored (OAuth-based)
- Database connections use SSL/TLS
- User data is never shared with third parties

## Compliance

- ✅ GDPR compliant data handling
- ✅ CCPA compliant privacy policy
- ✅ SOC 2 security practices
- ✅ Regular security audits

## Security Headers

The application includes:
- Content-Security-Policy (CSP)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Strict-Transport-Security (HSTS)

## Incident Response

In case of a security incident:
1. We will investigate immediately
2. Affected users will be notified within 24 hours
3. A security advisory will be published
4. Patches will be released as soon as possible

## Third-Party Security

We use trusted third-party services:
- **Manus** for OAuth and AI features
- **Vercel** for hosting and CDN
- **AWS** for data storage (via Manus)

All third-party services are vetted for security compliance.

## Updates

Security updates are released as patches (1.0.x) and are applied immediately.

For security updates, subscribe to our GitHub security advisories.

---

**Last Updated:** October 26, 2025
**Maintained by:** SocialHub PWA Team

