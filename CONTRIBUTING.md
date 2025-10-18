# Contributing to SocialHub PWA

Thank you for your interest in contributing to SocialHub PWA! This document provides guidelines and instructions for contributing.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and adhere to our Code of Conduct:

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive criticism
- Report unacceptable behavior to the maintainers

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm 8+
- Git
- A GitHub account

### Setting Up Your Development Environment

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/SocialHubPWA.git
   cd SocialHubPWA
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/SocialHubPWA.git
   ```

4. **Install dependencies**
   ```bash
   pnpm install
   ```

5. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Before You Start
- Check existing issues and pull requests
- Open an issue for new features (get feedback first)
- Discuss breaking changes with maintainers

### Making Changes

1. **Keep your branch updated**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Make your changes**
   - Follow the code style (see below)
   - Write clear commit messages
   - Test your changes locally

3. **Run quality checks**
   ```bash
   pnpm lint        # Check code style
   pnpm type-check  # TypeScript type checking
   pnpm test        # Run tests
   pnpm build       # Build the project
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

### Commit Message Format

Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process, dependencies, etc.

**Examples:**
```
feat(feed): add infinite scroll to feed
fix(auth): resolve OAuth token expiration issue
docs(readme): update installation instructions
```

### Pushing Your Changes

1. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create a Pull Request**
   - Go to GitHub and click "New Pull Request"
   - Fill in the PR template
   - Link related issues
   - Request reviewers

## Code Style

### TypeScript
- Use strict mode (`strict: true` in tsconfig.json)
- Avoid `any` types
- Use meaningful variable names
- Add JSDoc comments for public functions

```typescript
/**
 * Fetches user data from the API
 * @param userId - The user's ID
 * @returns Promise resolving to user data
 */
export async function getUser(userId: string): Promise<User> {
  // Implementation
}
```

### React Components
- Use functional components with hooks
- Keep components focused and reusable
- Use TypeScript for props
- Add prop documentation

```typescript
interface ButtonProps {
  /** Button text content */
  children: React.ReactNode;
  /** Button variant style */
  variant?: 'primary' | 'secondary';
  /** Callback when button is clicked */
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
}) => {
  // Implementation
};
```

### Styling
- Use Tailwind CSS utilities
- Follow the design tokens in `index.css`
- Avoid inline styles
- Keep component styles scoped

```typescript
<div className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors">
  Click me
</div>
```

### File Organization
```
src/
├── components/        # Reusable components
│   ├── Button.tsx
│   └── Card.tsx
├── pages/            # Page components
│   └── Home.tsx
├── hooks/            # Custom hooks
│   └── useAuth.ts
├── contexts/         # React contexts
│   └── ThemeContext.tsx
├── lib/              # Utilities
│   └── trpc.ts
└── types/            # TypeScript types
    └── index.ts
```

## Testing

### Writing Tests
- Write tests for new features
- Aim for >80% code coverage
- Use descriptive test names

```typescript
describe('Button component', () => {
  it('should render with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('should call onClick handler when clicked', () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalled();
  });
});
```

### Running Tests
```bash
pnpm test              # Run all tests
pnpm test --watch      # Watch mode
pnpm test:coverage     # With coverage report
```

## Documentation

### Updating Documentation
- Keep README.md up to date
- Document new features
- Add examples for complex features
- Update API documentation

### Writing Good Documentation
- Use clear, simple language
- Include code examples
- Add diagrams for complex concepts
- Keep it DRY (Don't Repeat Yourself)

## Pull Request Process

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Resolve conflicts** (if any)
   ```bash
   # Fix conflicts, then:
   git add .
   git rebase --continue
   ```

3. **Push your changes**
   ```bash
   git push origin feature/your-feature-name -f
   ```

4. **PR Review Process**
   - At least one approval required
   - All checks must pass
   - Address review comments
   - Maintainers will merge when ready

## Reporting Issues

### Bug Reports
Include:
- Clear description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/videos if applicable
- Environment (OS, browser, Node version)

### Feature Requests
Include:
- Clear description of the feature
- Use case and motivation
- Possible implementation approach
- Any related issues or discussions

## Performance Considerations

- Minimize bundle size
- Optimize images and assets
- Use code splitting for routes
- Implement lazy loading where appropriate
- Profile performance before/after changes

## Security

- Never commit secrets or credentials
- Use environment variables for sensitive data
- Follow OWASP security guidelines
- Report security issues privately to maintainers
- Keep dependencies up to date

## Release Process

Releases follow [Semantic Versioning](https://semver.org/):
- MAJOR: Breaking changes
- MINOR: New features (backward compatible)
- PATCH: Bug fixes

## Getting Help

- **Issues**: Ask questions in GitHub issues
- **Discussions**: Use GitHub Discussions for general questions
- **Chat**: Join our community chat (if available)
- **Documentation**: Check the README and docs folder

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- GitHub contributors page

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Don't hesitate to ask! Open an issue or contact the maintainers.

---

Thank you for contributing to SocialHub PWA! 🚀

