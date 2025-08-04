# Contributing to VayuNetra

Thank you for your interest in contributing to VayuNetra! This guide will help you get started with contributing to our air quality monitoring application.

## 🎯 Ways to Contribute

- **Bug Reports**: Found a bug? Report it via GitHub Issues
- **Feature Requests**: Have an idea? We'd love to hear it
- **Code Contributions**: Fix bugs, add features, improve performance
- **Documentation**: Help improve our docs and guides
- **Testing**: Help test new features and report issues

## 🚀 Getting Started

### 1. Fork the Repository
```bash
git clone https://github.com/yourusername/vayunetra.git
cd vayunetra
```

### 2. Set Up Development Environment
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Create a Branch
```bash
git checkout -b feature/your-feature-name
```

## 🏗️ Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow existing code formatting
- Use meaningful variable and function names
- Add comments for complex logic

### File Organization
```
client/src/
├── components/     # Reusable UI components
├── pages/         # Page components (citizen/admin)
├── lib/           # Utilities and API functions
└── hooks/         # Custom React hooks

server/
├── index.ts       # Server entry point
├── routes.ts      # API route definitions
└── storage.ts     # Data storage interface

shared/
└── schema.ts      # Shared TypeScript schemas
```

### Adding New Features

#### 1. Define Data Schema
Update `shared/schema.ts` with new types:
```typescript
export const newFeatureTable = pgTable("new_feature", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  // ... other fields
});

export type NewFeature = typeof newFeatureTable.$inferSelect;
export type NewFeatureInsert = typeof newFeatureTable.$inferInsert;
```

#### 2. Update Storage Interface
Add methods to `IStorage` in `server/storage.ts`:
```typescript
interface IStorage {
  // ... existing methods
  getNewFeatures(): Promise<NewFeature[]>;
  createNewFeature(data: NewFeatureInsert): Promise<NewFeature>;
}
```

#### 3. Add API Routes
Update `server/routes.ts`:
```typescript
app.get('/api/new-features', async (req, res) => {
  const features = await storage.getNewFeatures();
  res.json(features);
});
```

#### 4. Create React Hooks
Add to `client/src/lib/api.ts`:
```typescript
export function useNewFeatures() {
  return useQuery({
    queryKey: ['/api/new-features'],
  });
}
```

#### 5. Build UI Components
Create components in `client/src/components/`:
```typescript
export function NewFeatureCard({ feature }: { feature: NewFeature }) {
  return (
    <Card>
      <CardContent>
        <h3>{feature.name}</h3>
      </CardContent>
    </Card>
  );
}
```

### Testing Guidelines
- Test all new features manually
- Ensure responsive design works on mobile
- Verify dark mode compatibility
- Test API endpoints with different data

## 🎨 UI/UX Guidelines

### Design System
- Use existing Shadcn/ui components
- Follow AQI color coding system:
  - Good (0-50): Green
  - Moderate (51-100): Yellow
  - Unhealthy for Sensitive (101-150): Orange
  - Unhealthy (151-200): Red
  - Very Unhealthy (201-300): Purple
  - Hazardous (301+): Maroon

### Accessibility
- Use semantic HTML elements
- Add proper ARIA labels
- Ensure keyboard navigation works
- Maintain color contrast ratios
- Test with screen readers

### Responsive Design
- Mobile-first approach
- Test on different screen sizes
- Use Tailwind responsive classes
- Ensure touch targets are adequate

## 📝 Commit Guidelines

### Commit Message Format
```
type(scope): description

[optional body]

[optional footer]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Test-related changes
- `chore`: Build/tooling changes

### Examples
```bash
feat(citizen): add air quality forecast chart
fix(admin): resolve district filtering issue
docs: update deployment guide
style: format API route handlers
```

## 🔍 Pull Request Process

### Before Submitting
- [ ] Code follows project style guidelines
- [ ] All tests pass locally
- [ ] Changes are documented
- [ ] No console errors or warnings
- [ ] Responsive design works
- [ ] Dark mode compatibility verified

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement

## Testing
- [ ] Tested locally
- [ ] Responsive design verified
- [ ] Dark mode tested
- [ ] API endpoints tested

## Screenshots
Include screenshots for UI changes
```

### Review Process
1. Automated checks must pass
2. Code review by maintainers
3. Testing on different devices
4. Merge after approval

## 🐛 Bug Reports

### Before Reporting
- Check existing issues
- Try reproducing the bug
- Test in different browsers
- Clear cache and try again

### Bug Report Template
```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to...
2. Click on...
3. See error

**Expected Behavior**
What should happen

**Screenshots**
Add screenshots if helpful

**Environment**
- Browser: [e.g., Chrome 91]
- Device: [e.g., iPhone 12]
- OS: [e.g., iOS 14]
```

## 💡 Feature Requests

### Feature Request Template
```markdown
**Feature Description**
Clear description of the feature

**Use Case**
Why is this feature needed?

**Proposed Solution**
How should it work?

**Alternatives**
Any alternative solutions considered?

**Additional Context**
Screenshots, mockups, etc.
```

## 📚 Documentation

### Types of Documentation
- **README**: Project overview and setup
- **API Docs**: Endpoint documentation
- **Component Docs**: UI component usage
- **Deployment**: Deployment guides
- **Contributing**: This file

### Writing Guidelines
- Use clear, simple language
- Include code examples
- Add screenshots for UI features
- Keep examples up to date
- Test all instructions

## 🤝 Community Guidelines

### Code of Conduct
- Be respectful and inclusive
- Welcome newcomers
- Provide constructive feedback
- Focus on the issue, not the person
- Help others learn and grow

### Communication
- Use GitHub Issues for bug reports
- Use GitHub Discussions for questions
- Be patient with responses
- Provide detailed information
- Follow up on your issues

## 🏷️ Issue Labels

- `bug`: Something isn't working
- `enhancement`: New feature request
- `documentation`: Documentation related
- `good first issue`: Good for newcomers
- `help wanted`: Looking for contributors
- `priority-high`: Urgent issues
- `priority-low`: Nice to have

## 🎉 Recognition

Contributors will be recognized:
- Listed in README contributors section
- Mentioned in release notes
- GitHub contributor badge
- Special thanks for major contributions

## 📞 Getting Help

- **GitHub Issues**: For bug reports and features
- **GitHub Discussions**: For questions and ideas
- **Code Review**: For feedback on contributions
- **Documentation**: Check existing docs first

Thank you for contributing to VayuNetra and helping create better air quality monitoring tools for everyone! 🌍