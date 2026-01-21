# ContractFlow - Contract Management Platform

A modern, frontend-based Contract Management Platform built with Next.js, TypeScript, and Zustand. This platform enables creating reusable contract templates (blueprints), generating contracts from templates, and managing contracts through their complete lifecycle.

![Contract Management Platform](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17 or later
- npm 9.0 or later

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/contract-manager.git
cd contract-manager

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build for Production

```bash
npm run build
npm start
```

## 📋 Features

### Blueprint Creation
- Create reusable contract templates with configurable fields
- Supported field types: **Text**, **Date**, **Signature**, **Checkbox**
- Drag-and-drop field positioning on the canvas
- Field metadata: type, label, position, required flag
- Full CRUD operations for blueprints

### Contract Creation
- Select an existing blueprint to generate a contract
- Contracts inherit all fields from the blueprint
- Fill in field values through an intuitive form interface
- Signature field with preview

### Contract Lifecycle Management
- **State Machine**: `Created → Approved → Sent → Signed → Locked`
- **Revoke Option**: Available from Created, Approved, and Sent states
- Controlled state transitions (no skipping steps)
- Visual timeline showing lifecycle progress
- Locked contracts are read-only
- Revoked contracts cannot proceed further

### Dashboard
- Overview statistics (total, active, signed, revoked)
- Contract table with sorting and filtering
- Filter tabs: All, Active, Pending, Signed
- Quick actions: View, Change Status

## 🏗️ Architecture

### Tech Stack

| Technology | Purpose | Justification |
|------------|---------|---------------|
| **Next.js 14** | Framework | App Router, React Server Components, excellent DX |
| **TypeScript** | Language | Type safety, better IDE support, compile-time error checking |
| **Zustand** | State Management | Lightweight, minimal boilerplate, built-in persistence |
| **CSS Modules** | Styling | Component-scoped styles, no runtime overhead |
| **@dnd-kit** | Drag & Drop | Modern, accessible, performant drag-and-drop |
| **Lucide React** | Icons | Consistent, modern icon set |
| **localStorage** | Persistence | Simple, no backend required |

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Dashboard
│   ├── blueprints/        # Blueprint pages
│   │   ├── page.tsx       # Blueprint list
│   │   └── [id]/edit/     # Blueprint editor
│   └── contracts/         # Contract pages
│       ├── new/           # Create contract
│       └── [id]/          # Contract detail
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Input.tsx
│   │   ├── StatusBadge.tsx
│   │   └── Tabs.tsx
│   ├── blueprint/         # Blueprint-specific components
│   │   ├── BlueprintList.tsx
│   │   ├── BlueprintEditor.tsx
│   │   ├── FieldPalette.tsx
│   │   └── DraggableField.tsx
│   ├── contract/          # Contract-specific components
│   │   ├── ContractView.tsx
│   │   ├── ContractForm.tsx
│   │   ├── ContractActions.tsx
│   │   └── StatusTimeline.tsx
│   ├── dashboard/         # Dashboard components
│   │   ├── ContractTable.tsx
│   │   └── DashboardStats.tsx
│   └── layout/            # Layout components
│       └── Sidebar.tsx
├── store/                 # Zustand stores
│   ├── blueprintStore.ts  # Blueprint state management
│   └── contractStore.ts   # Contract state management
├── types/                 # TypeScript definitions
│   └── index.ts
└── lib/                   # Utility functions
    ├── utils.ts           # Helper functions
    └── lifecycle.ts       # Contract lifecycle logic
```

### Design Decisions

#### 1. Component-Based Architecture
- **UI Components**: Atomic design with reusable components in `/components/ui`
- **Feature Components**: Domain-specific components organized by feature
- **Separation of Concerns**: Each component has a single responsibility

#### 2. State Management with Zustand
- Chosen over Redux for its simplicity and minimal boilerplate
- Built-in `persist` middleware for localStorage synchronization
- Separate stores for blueprints and contracts
- State actions colocated with state definition

#### 3. Contract Lifecycle State Machine
- State transitions validated through `lifecycle.ts`
- Prevents invalid state transitions
- Clear separation between transition logic and UI
- `VALID_TRANSITIONS` map defines the state machine

#### 4. CSS Modules for Styling
- Component-scoped styles prevent conflicts
- No runtime CSS-in-JS overhead
- Design tokens via CSS custom properties
- Dark theme with modern aesthetics

#### 5. Client-Side Data Persistence
- localStorage for simplicity (no backend needed)
- Zustand's persist middleware handles serialization
- Data survives page refreshes

## 📊 Contract Lifecycle

```
┌─────────┐     ┌──────────┐     ┌──────┐     ┌────────┐     ┌────────┐
│ Created │────▶│ Approved │────▶│ Sent │────▶│ Signed │────▶│ Locked │
└────┬────┘     └────┬─────┘     └──┬───┘     └────────┘     └────────┘
     │               │              │
     │               │              │
     ▼               ▼              ▼
┌─────────────────────────────────────┐
│              Revoked                │
└─────────────────────────────────────┘
```

**Rules:**
- Sequential progression only (no skipping)
- Revoke available from: Created, Approved, Sent
- Terminal states: Locked, Revoked
- Locked contracts are read-only
- Revoked contracts cannot transition further

## ⚙️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🎨 UI Features

- **Dark Theme**: Modern dark color scheme with purple accents
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Adapts to different screen sizes
- **Accessible**: Keyboard navigation, focus states
- **Status Indicators**: Color-coded badges and timeline

## 🔧 Assumptions & Limitations

### Assumptions
1. Single-user application (no authentication required)
2. Browser localStorage is available and enabled
3. Modern browser with ES6+ support
4. Fields are positioned relative to a canvas (basic positioning)

### Limitations
1. **No Backend**: Data is stored in localStorage only
2. **No Real Signatures**: Signature field accepts text input
3. **Single Browser**: Data doesn't sync across devices
4. **No PDF Export**: Contracts are viewed in-app only
5. **No Collaboration**: Single-user experience

### Future Enhancements
- [ ] Backend integration with database
- [ ] Real digital signature support
- [ ] PDF contract generation
- [ ] Multi-user collaboration
- [ ] Email notifications
- [ ] Audit trail / history
- [ ] Contract templates marketplace

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

Built with ❤️ using Next.js and TypeScript
