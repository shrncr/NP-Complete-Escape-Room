# Architecture Diagrams

This document contains visual representations of the NP-Complete Escape Room architecture.

## Component Hierarchy Diagram

This diagram shows the complete component tree as implemented, including all features added during development.

```mermaid
graph TD
    A[App.tsx] --> B[GameProvider]
    B --> C[IntroPage]
    B --> D[GamePage]
    
    C --> C1[Button: Start Game]
    C --> C2[Button: Start Tutorial]
    
    D --> E[Timer]
    D --> F[GameStatus]
    D --> G[RoomDisplay]
    D --> H[ExitList]
    D --> I[GraphVisualization]
    D --> J[TutorialPanel]
    
    F --> F1[Level Display]
    F --> F2[Progress Indicator]
    F --> F3[Rooms Visited Counter]
    
    G --> G1[Room Description]
    G --> G2[Room Metadata]
    G --> G3[CFG Generated Text]
    
    H --> H1[Button Array]
    H1 --> Button
    
    I --> I1[SVG Graph Rendering]
    I1 --> I2[Node Circles]
    I1 --> I3[Edge Lines]
    I1 --> I4[Labels]
    
    J --> J1[Carousel]
    J1 --> J2[Tutorial Steps]
    J1 --> J3[Progress Bar]
    J1 --> J4[Navigation Controls]
    
    style A fill:#e1f5ff
    style B fill:#fff4e1
    style D fill:#e8f5e9
    style Button fill:#fce4ec
    style I fill:#f3e5f5
    style J fill:#ffe0b2
```

## State Flow Diagram

This diagram illustrates how data flows through the application from user actions to UI updates.

```mermaid
graph LR
    A[User Action] --> B[Event Handler]
    B --> C[dispatch Action]
    C --> D[GameReducer]
    D --> E{Action Type}
    
    E -->|START_GAME| F[GameEngine.initialize]
    E -->|MOVE_TO_ROOM| G[GameEngine.move]
    E -->|START_TUTORIAL| H[Initialize Tutorial State]
    E -->|NEXT_TUTORIAL_STEP| I[Advance Tutorial]
    E -->|USE_HINT| J[Show Hint]
    E -->|UNDO_MOVE| K[Revert to Previous Room]
    
    F --> L[Update State]
    G --> L
    H --> L
    I --> L
    J --> L
    K --> L
    
    L --> M[Context Update]
    M --> N[Component Re-render]
    N --> O[UI Update]
    
    style A fill:#ffebee
    style D fill:#e3f2fd
    style F fill:#f3e5f5
    style G fill:#f3e5f5
    style H fill:#fff9c4
    style O fill:#e8f5e9
```

## Core Logic Architecture

This diagram shows the relationships between core game logic modules.

```mermaid
graph TD
    A[GameEngine] --> B[Graph]
    A --> C[PDA]
    A --> D[CFG]
    A --> E[Levels Config]
    
    B --> B1[Hamiltonian Path Generation]
    B --> B2[Room Connectivity]
    B --> B3[Graph Statistics]
    
    C --> C1[Stack Operations]
    C --> C2[State Transitions]
    C --> C3[Move History]
    
    D --> D1[Grammar Rules]
    D --> D2[Room Description Generation]
    D --> D3[Procedural Content]
    
    E --> E1[Level 1: 4 Rooms]
    E --> E2[Level 2: 6 Rooms]
    E --> E3[Level 3: 8 Rooms]
    E --> E4[Level 4: 10 Rooms]
    E --> E5[Level 5: 12 Rooms]
    
    style A fill:#e1f5ff
    style B fill:#e8f5e9
    style C fill:#fff4e1
    style D fill:#fce4ec
    style E fill:#f3e5f5
```

## Tutorial System Flow

This diagram shows how the tutorial/practice mode guides users through learning.

```mermaid
graph TD
    A[User Starts Tutorial] --> B[Initialize Tutorial State]
    B --> C[Load Tutorial Step 1]
    
    C --> D{User Action}
    D -->|Makes Move| E[Validate Move]
    D -->|Requests Hint| F[Generate Contextual Hint]
    D -->|Clicks Next| G[Advance to Next Step]
    D -->|Clicks Undo| H[Revert Last Move]
    
    E --> I{Correct Move?}
    I -->|Yes| J[Auto-advance Tutorial Step]
    I -->|No| K[Show Feedback]
    
    F --> L[Display Hint with Solution Path]
    G --> M{More Steps?}
    H --> N[Update Move History]
    
    M -->|Yes| C
    M -->|No| O[Tutorial Complete]
    
    J --> M
    K --> D
    L --> D
    N --> D
    
    O --> P[Transition to Normal Mode]
    
    style A fill:#e8f5e9
    style B fill:#fff4e1
    style J fill:#c8e6c9
    style O fill:#81c784
    style P fill:#4caf50
```

## Data Flow: Game Initialization

This sequence diagram shows the initialization process when starting a new game.

```mermaid
sequenceDiagram
    participant U as User
    participant UI as GamePage
    participant C as Context
    participant R as Reducer
    participant GE as GameEngine
    participant G as Graph
    participant CFG as CFG
    participant PDA as PDA
    
    U->>UI: Click "Start Level X"
    UI->>C: dispatch(START_LEVEL)
    C->>R: Process Action
    R->>GE: initializeGame(level)
    
    GE->>G: generateGraph(numRooms)
    G->>G: Create Hamiltonian Path
    G->>G: Add Random Edges
    G-->>GE: Return Graph
    
    GE->>CFG: generateDescriptions(rooms)
    CFG->>CFG: Apply Grammar Rules
    CFG-->>GE: Return Descriptions
    
    GE->>PDA: initialize()
    PDA-->>GE: Ready
    
    GE-->>R: Return Initial State
    R-->>C: Update Context
    C-->>UI: Trigger Re-render
    UI-->>U: Display Game
```

## Accessibility Architecture

This diagram shows how accessibility features are integrated throughout the application.

```mermaid
graph TD
    A[Accessibility Layer] --> B[Semantic HTML]
    A --> C[ARIA Attributes]
    A --> D[Keyboard Navigation]
    A --> E[Focus Management]
    A --> F[Screen Reader Support]
    
    B --> B1[Proper Heading Hierarchy]
    B --> B2[Landmark Regions]
    B --> B3[Semantic Elements]
    
    C --> C1[aria-label]
    C --> C2[aria-describedby]
    C --> C3[aria-live Regions]
    C --> C4[role Attributes]
    
    D --> D1[Tab Navigation]
    D --> D2[Arrow Key Support]
    D --> D3[Enter/Space Activation]
    D --> D4[Escape to Close]
    
    E --> E1[Focus Trap in Modals]
    E --> E2[Focus Visible Styles]
    E --> E3[Skip Links]
    E --> E4[Focus Restoration]
    
    F --> F1[Dynamic Content Announcements]
    F --> F2[Status Updates]
    F --> F3[Error Messages]
    F --> F4[Progress Indicators]
    
    style A fill:#e1f5ff
    style B fill:#e8f5e9
    style C fill:#fff4e1
    style D fill:#fce4ec
    style E fill:#f3e5f5
    style F fill:#ffe0b2
```

## Build and Deployment Pipeline

This diagram shows the build process and deployment workflow.

```mermaid
graph LR
    A[Source Code] --> B[TypeScript Compiler]
    B --> C[Type Checking]
    C --> D[Vite Build]
    
    D --> E[SCSS Processing]
    D --> F[Tree Shaking]
    D --> G[Code Splitting]
    D --> H[Minification]
    
    E --> I[Production Bundle]
    F --> I
    G --> I
    H --> I
    
    I --> J[Static Assets]
    J --> K[CDN Distribution]
    K --> L[User Browser]
    
    style A fill:#e3f2fd
    style D fill:#fff4e1
    style I fill:#e8f5e9
    style L fill:#fce4ec
```

---

## Diagram Notes

### Component Hierarchy
- **IntroPage**: Non-technical introduction with tutorial option
- **GamePage**: Main game interface with all interactive elements
- **GraphVisualization**: SVG-based visual representation of room graph
- **TutorialPanel**: Educational overlay with step-by-step guidance
- **Timer**: Real-time elapsed time tracking

### State Management
- Uses Context API with useReducer pattern (Redux-style)
- All state updates are immutable
- Actions are type-safe with TypeScript
- Tutorial mode adds additional state fields for educational features

### Core Logic
- **GameEngine**: Facade pattern coordinating all subsystems
- **Graph**: Generates guaranteed Hamiltonian paths
- **PDA**: Tracks state transitions and move history
- **CFG**: Procedural content generation for room descriptions
- **Levels**: Configuration-driven difficulty progression

### Tutorial System
- 10 progressive educational steps
- Context-aware hints based on solution path
- Undo functionality for experimentation
- Auto-advancement on correct moves
- Seamless transition to normal gameplay

### Accessibility
- WCAG 2.1 AA compliant
- Full keyboard navigation support
- Screen reader optimized
- Focus management throughout
- High contrast color scheme

### Performance
- Lazy loading for components
- Memoization for expensive computations
- CSS Modules for scoped styling
- Tree shaking eliminates unused code
- Code splitting for optimal bundle size