# Tennis Journal

A production-ready React application built with **complete architecture** following atomic design principles, design token abstraction, i18n, Auth0 authentication, and Umami analytics.

Inspired by the clean, minimal philosophy — simplicity over complexity.

---

## 🎯 Design Philosophy

Our design principle is: **UX shouldn't be complicated.**

- **Minimal color palette** - One accent color, rich neutrals
- **Clean typography** - System fonts, generous whitespace
- **Purpose-driven** - Every element has reason
- **Privacy-first** - Like Umami, respect user data and privacy
- **Accessibility** - High contrast, semantic HTML, keyboard navigation
- **Zero hardcoding** - Every value from tokens, every text from i18n
- **Atomic hierarchy** - Strict separation of atoms, molecules, organisms

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Auth0 account (for authentication)
- Umami instance (optional, for analytics)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd your-directory/
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

4. Update `.env` with your Auth0 credentials:
```env
VITE_AUTH0_DOMAIN=your-tenant.auth0.com
VITE_AUTH0_CLIENT_ID=your_client_id_here
VITE_AUTH0_REDIRECT_URI=http://localhost:5173
VITE_AUTH0_AUDIENCE=your_api_audience_here
```

5. (Optional) Configure Umami Analytics in `index.html`:
```html
<script async src="https://your-umami-domain.com/script.js" data-website-id="YOUR_WEBSITE_ID"></script>
```

6. Start the development server:
```bash
npm run dev
```

7. Open [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
your-directory/
├── src/
│   ├── components/
│   │   ├── atoms/          # Pure UI primitives (Button, Input, Typography)
│   │   ├── molecules/      # Contextual components (FormField, Card, Alert)
│   │   ├── organisms/      # Feature-level (Form, Header, ProtectedRoute)
│   │   └── templates/      # Layout structures (PageLayout, AuthLayout)
│   ├── config/             # Configuration (auth0.ts)
│   ├── context/            # React contexts (Theme, Locale)
│   ├── hooks/              # Custom hooks (useAuth, useAnalytics, useTranslation)
│   ├── i18n/               # Internationalization (locales/)
│   ├── tokens/             # Design tokens (primitives, semantic, components)
│   ├── styles/             # CSS (tokens.css, reset.css, global.css)
│   ├── services/           # Services (analytics.ts)
│   ├── analytics/          # Analytics events
│   ├── types/              # TypeScript types
│   ├── pages/              # Page components
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── public/
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🏗️ Architecture

### Atomic Design Hierarchy

**ATOMS** → **MOLECULES** → **ORGANISMS** → **TEMPLATES** → **PAGES**

#### Atoms (Level 1)
Pure UI primitives. No business logic, no state, no analytics.

- **Examples**: Button, Input, Heading, Paragraph, Spinner
- **Rules**:
  - All styling via CSS variables
  - No hardcoded text (use i18n if needed)
  - Maximum 150 lines per component
  - Fully reusable across projects

#### Molecules (Level 2)
Contextual components combining atoms. Simple logic. **CAN track analytics**.

- **Examples**: FormField, Card, Alert, LoginButton
- **Rules**:
  - Use atoms only
  - Track user intent with `useAnalytics()`
  - Maximum 200 lines per component
  - Single responsibility

#### Organisms (Level 3)
Feature-level components. Business logic. **Track workflows**.

- **Examples**: Form, Header, ProtectedRoute
- **Rules**:
  - Use atoms + molecules
  - Handle business logic (validation, API calls)
  - Track workflows with `useAnalytics()`
  - Maximum 250 lines per component

#### Templates (Level 4)
Page-level layouts. Composition only.

- **Examples**: PageLayout, AuthLayout
- **Rules**:
  - Structural composition ONLY
  - No business logic
  - Slots for content

#### Pages (Level 5)
Complete interfaces with real data.

- **Examples**: HomePage, DashboardPage
- **Rules**:
  - Compose from templates + organisms
  - Fetch data with `useApiCall()`
  - Track page views

---

## 🎨 Design Token System

### Four-Layer Token Architecture

#### Layer 1: Primitives (`src/tokens/primitives.ts`)
Raw design values with zero semantic meaning.

```typescript
export const colorPrimitives = {
  gray50: '#FAFAFA',
  gray900: '#212121',
  accent500: '#2563EB',
  // ...
};
```

#### Layer 2: Semantic (`src/tokens/semantic.ts`)
Map primitives to design intent (light/dark modes).

```typescript
export const semanticTokensLight = {
  background: {
    primary: colorPrimitives.white,
    secondary: colorPrimitives.gray50,
  },
  text: {
    primary: colorPrimitives.gray900,
  },
  // ...
};
```

#### Layer 3: Component (`src/tokens/components.ts`)
Component-scoped token overrides.

```typescript
export const componentTokens = {
  button: {
    primary: {
      background: 'interactive.primary',
      text: 'text.inverse',
    },
  },
};
```

#### Layer 4: CSS Variables (`src/styles/tokens.css`)
Complete token system in CSS.

```css
:root {
  --color-bg-primary: var(--color-white);
  --color-text-primary: var(--color-gray-900);
  --space-md: 16px;
  --font-size-base: 16px;
  /* ... */
}
```

### Token Usage

**DO:**
- Use CSS variables: `color: var(--color-text-primary)`
- Use composite tokens: `transition: var(--transition-standard)`
- Use z-index tokens: `z-index: var(--z-modal)`

**DON'T:**
- Hardcode values: `color: #212121` ❌
- Use magic numbers: `margin: 16px` ❌

---

## 🌍 Internationalization (i18n)

All user-facing text is abstracted into JSON files. **NO hardcoded strings**.

### Locale Files

`src/i18n/locales/en.json`:
```json
{
  "common": {
    "buttons": {
      "submit": "Submit",
      "cancel": "Cancel"
    }
  },
  "auth": {
    "login": "Sign in",
    "logout": "Sign out"
  }
}
```

### Usage

```tsx
import { useTranslation } from '../i18n/translations';

export const MyComponent = () => {
  const { t } = useTranslation();

  return <button>{t('common.buttons.submit')}</button>;
};
```

### Variable Interpolation

```json
{
  "auth": {
    "welcome": "Welcome, {name}!"
  }
}
```

```tsx
t('auth.welcome', { name: 'John' }) // "Welcome, John!"
```

---

## 🔐 Authentication (Auth0)

### Setup

1. Create an Auth0 application at [Auth0 Dashboard](https://manage.auth0.com/)
2. Configure Allowed Callback URLs: `http://localhost:5173`
3. Configure Allowed Logout URLs: `http://localhost:5173`
4. Add credentials to `.env`

### Usage

#### Login/Logout Button

```tsx
import { LoginButton } from '../components/molecules/LoginButton';

<LoginButton />
```

#### Protected Routes

```tsx
import { ProtectedRoute } from '../components/organisms/ProtectedRoute';

<ProtectedRoute>
  <DashboardPage />
</ProtectedRoute>
```

#### Access User Data

```tsx
import { useAuth } from '../hooks/useAuth';

const { isAuthenticated, user, logout } = useAuth();
```

#### API Calls

```tsx
import { useApiCall } from '../hooks/useApiCall';

const { call } = useApiCall();

const fetchData = async () => {
  const data = await call('/api/matches', { method: 'GET' });
};
```

---

## 📊 Analytics (Umami)

Privacy-focused analytics. Track events at **molecule** and **organism** level ONLY.

### Setup Umami

1. Self-host Umami or use [Umami Cloud](https://umami.is/)
2. Create a website in Umami dashboard
3. Copy tracking script to `index.html`

```html
<script async src="https://your-umami-domain.com/script.js" data-website-id="YOUR_WEBSITE_ID"></script>
```

### Track Events

#### In Molecules

```tsx
import { useAnalytics } from '../../../hooks/useAnalytics';
import { AnalyticsEventType } from '../../../analytics/events';

export const Alert = () => {
  const { trackEvent } = useAnalytics('Alert');

  const handleDismiss = () => {
    trackEvent(AnalyticsEventType.ALERT_DISMISSED, {
      alertType: 'success',
    });
  };
};
```

#### In Organisms

```tsx
trackEvent(AnalyticsEventType.FORM_SUBMITTED, {
  formName: 'contact',
  fieldsCount: 5,
  completionTime: 3200,
});
```

### Event Types

- **Auth**: LOGIN_INITIATED, LOGIN_COMPLETED, LOGOUT_COMPLETED
- **Form**: FORM_FIELD_ERROR, FORM_FIELD_VALIDATED, FORM_SUBMITTED
- **Interaction**: BUTTON_CLICKED, MODAL_OPENED, ALERT_DISMISSED
- **Workflow**: WORKFLOW_COMPLETED, WORKFLOW_ABANDONED

---

## 🎨 Theming

### Toggle Theme

```tsx
import { useTheme } from '../context/ThemeContext';

const { theme, toggleTheme } = useTheme();

<button onClick={toggleTheme}>
  Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
</button>
```

Theme automatically syncs with:
- User preference (`localStorage`)
- System preference (`prefers-color-scheme`)

### Change Locale

```tsx
import { useLocale } from '../context/LocaleContext';

const { locale, setLocale } = useLocale();

<button onClick={() => setLocale('es')}>Español</button>
```

---

## 🧪 Development Workflow

### Phase 1: Component Library (BEFORE App Development)

1. Create all atoms from checklist
2. Verify atoms use ONLY tokens
3. Create all molecules
4. Add `useAnalytics()` to molecules
5. Create all organisms
6. Test theme toggle
7. Test locale change

### Phase 2: App Development (AFTER Component Library Complete)

1. Compose pages from templates + organisms
2. Use ONLY existing components
3. Track events with `useAnalytics()`
4. Use `useTranslation()` for all text

---

## 📜 Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 🛠️ Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Authentication**: Auth0
- **Analytics**: Umami
- **Routing**: React Router
- **Styling**: CSS Variables (Design Tokens)
- **i18n**: Custom implementation

---

## 📝 Rules & Best Practices

### Design Tokens
- ✅ Use CSS variables for ALL styling
- ❌ Never hardcode colors, spacing, or typography

### Text & Content
- ✅ Use `useTranslation()` for ALL text
- ❌ Never hardcode strings in components

### Analytics
- ✅ Track at molecule/organism level
- ❌ Never track in atoms

### Component Size
- Atoms: Max 150 lines
- Molecules: Max 200 lines
- Organisms: Max 250 lines

### Component Hierarchy
- Atoms → No dependencies
- Molecules → Use atoms only
- Organisms → Use atoms + molecules
- Templates → Composition only
- Pages → Use all levels

---

## 🤝 Contributing

1. Follow atomic design hierarchy strictly
2. Add all new text to i18n files
3. Use design tokens for all styling
4. Track meaningful events with analytics
5. Write TypeScript types for all props
6. Keep components under line limits

---

## 📄 License

MIT

---

## 🙏 Credits

Built with ❤️ following atomic design principles and clean architecture.
