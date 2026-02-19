# Contributing Guide

Thank you for your interest in contributing to the NP-Complete Escape Room project! This guide will help you get started.

## 🎯 Project Goals

This project serves dual purposes:
1. **Educational Tool**: Teach NP-completeness through interactive gameplay
2. **Code Example**: Demonstrate React + TypeScript best practices

All contributions should align with these goals.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- Code editor (VS Code recommended)

### Setup

```bash
# Fork and clone the repository
git clone https://github.com/your-username/np-complete-escape-room.git
cd np-complete-escape-room

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test
```

## 📋 Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### Branch Naming Convention
- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring
- `test/` - Test additions/updates

### 2. Make Changes

Follow our coding standards (see below).

### 3. Test Your Changes

```bash
# Run all tests
npm test

# Run type checking
npm run type-check

# Run linting
npm run lint

# Format code
npm run format
```

### 4. Commit Your Changes

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git commit -m "feat: add new level difficulty selector"
git commit -m "fix: resolve timer reset bug"
git commit -m "docs: update architecture documentation"
```

**Commit Types**:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## 💻 Coding Standards

### TypeScript

```typescript
// ✅ Good: Explicit types, clear naming
interface RoomConfig {
  id: string;
  description: string;
  exits: string[];
}

function createRoom(config: RoomConfig): Room {
  return new Room(config);
}

// ❌ Bad: Implicit any, unclear naming
function cr(c) {
  return new Room(c);
}
```

### React Components

```typescript
// ✅ Good: Functional component with proper typing
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  disabled = false 
}) => {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      aria-label={label}
    >
      {label}
    </button>
  );
};

// ❌ Bad: Class component, missing types
export class Button extends React.Component {
  render() {
    return <button onClick={this.props.onClick}>{this.props.label}</button>;
  }
}
```

### File Organization

```
Component/
├── Component.tsx          # Component logic
├── Component.module.scss  # Component styles
├── Component.test.tsx     # Component tests
└── index.ts              # Public exports
```

### Naming Conventions

- **Components**: PascalCase (`RoomDisplay`, `ExitList`)
- **Files**: Match component name (`RoomDisplay.tsx`)
- **Functions**: camelCase (`moveToRoom`, `checkWinCondition`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_ROOMS`, `DEFAULT_LEVEL`)
- **Interfaces**: PascalCase with descriptive names (`GameState`, `RoomConfig`)
- **CSS Modules**: camelCase (`.roomContainer`, `.exitButton`)

### Code Style

```typescript
// ✅ Good: Clear, documented, single responsibility
/**
 * Generates a Hamiltonian path through the graph
 * @param numRooms - Number of rooms in the graph
 * @returns Array of room IDs representing the path
 */
function generateHamiltonianPath(numRooms: number): string[] {
  const path: string[] = [];
  // Implementation...
  return path;
}

// ❌ Bad: Unclear, undocumented, doing too much
function doStuff(n) {
  let p = [];
  // Complex logic mixing concerns...
  return p;
}
```

## ♿ Accessibility Requirements

All UI contributions must meet WCAG 2.1 AA standards:

### Required Practices

```typescript
// ✅ Good: Semantic HTML, ARIA labels, keyboard support
<button
  onClick={handleClick}
  aria-label="Move to ancient chamber"
  className={styles.exitButton}
>
  Ancient Chamber
</button>

// ❌ Bad: Non-semantic, no ARIA, no keyboard support
<div onClick={handleClick} className={styles.exitButton}>
  Ancient Chamber
</div>
```

### Checklist
- [ ] Semantic HTML elements used
- [ ] ARIA labels provided where needed
- [ ] Keyboard navigation works
- [ ] Focus states visible
- [ ] Color contrast meets 4.5:1 ratio
- [ ] Screen reader tested

## 🧪 Testing Guidelines

### Unit Tests

```typescript
// ✅ Good: Clear test description, isolated, comprehensive
describe('Graph', () => {
  describe('generateHamiltonianPath', () => {
    it('should create a path visiting all rooms exactly once', () => {
      const graph = new Graph(5);
      const path = graph.generateHamiltonianPath();
      
      expect(path).toHaveLength(5);
      expect(new Set(path).size).toBe(5);
    });

    it('should handle edge case of single room', () => {
      const graph = new Graph(1);
      const path = graph.generateHamiltonianPath();
      
      expect(path).toEqual(['room-0']);
    });
  });
});
```

### Component Tests

```typescript
// ✅ Good: Tests user interactions and accessibility
describe('Button', () => {
  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button label="Click me" onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should be keyboard accessible', () => {
    const handleClick = jest.fn();
    render(<Button label="Click me" onClick={handleClick} />);
    
    const button = screen.getByRole('button');
    button.focus();
    fireEvent.keyDown(button, { key: 'Enter' });
    
    expect(handleClick).toHaveBeenCalled();
  });
});
```

## 📝 Documentation

### Code Comments

```typescript
// ✅ Good: Explains WHY, not WHAT
// Use DFS instead of BFS to ensure path continuity
// This prevents disconnected subgraphs
const path = depthFirstSearch(startNode);

// ❌ Bad: States the obvious
// Loop through rooms
for (const room of rooms) {
  // ...
}
```

### Component Documentation

```typescript
/**
 * Displays the current room's description and metadata
 * 
 * @component
 * @example
 * ```tsx
 * <RoomDisplay 
 *   room={currentRoom}
 *   visitedCount={5}
 *   totalRooms={10}
 * />
 * ```
 */
export const RoomDisplay: React.FC<RoomDisplayProps> = ({ ... }) => {
  // Implementation
};
```

## 🎨 Style Guidelines

### SCSS Best Practices

```scss
// ✅ Good: BEM-like naming, scoped, variables
.roomDisplay {
  padding: var(--spacing-md);
  background: var(--color-surface);
  
  &__title {
    font-size: var(--font-size-lg);
    color: var(--color-text-primary);
  }
  
  &__description {
    margin-top: var(--spacing-sm);
    line-height: 1.6;
  }
}

// ❌ Bad: Generic names, magic numbers, no variables
.container {
  padding: 20px;
  background: #f0f0f0;
}

.title {
  font-size: 24px;
  color: #333;
}
```

## 🐛 Bug Reports

When reporting bugs, include:

1. **Description**: Clear description of the issue
2. **Steps to Reproduce**: Numbered steps to recreate
3. **Expected Behavior**: What should happen
4. **Actual Behavior**: What actually happens
5. **Environment**: Browser, OS, Node version
6. **Screenshots**: If applicable

## 💡 Feature Requests

When requesting features, include:

1. **Problem Statement**: What problem does this solve?
2. **Proposed Solution**: How should it work?
3. **Alternatives**: Other approaches considered
4. **Educational Value**: How does this enhance learning?

## 🔍 Code Review Process

### What We Look For

- ✅ Code follows style guidelines
- ✅ Tests are comprehensive
- ✅ Accessibility requirements met
- ✅ Documentation is clear
- ✅ No breaking changes (or properly documented)
- ✅ Performance considerations addressed

### Review Timeline

- Initial review: Within 3 days
- Follow-up reviews: Within 2 days
- Merge: After approval from maintainer

## 📚 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

## 🤝 Community

- Be respectful and inclusive
- Help others learn
- Share knowledge
- Celebrate contributions

## 📄 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to making computer science education more accessible! 🎓