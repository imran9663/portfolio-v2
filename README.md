# Portfolio V2 - Interactive Developer Portfolio

A modern, interactive portfolio website built with React and Vite. Showcasing skills, experience, projects, and certifications with smooth animations, glassmorphism UI design, and custom cursor interactions.

**Developer:** Imran Pasha | Full Stack Developer | Mysuru, Karnataka, India  
**Portfolio:** [imranpashai.netlify.app](https://imranpashai.netlify.app)  
**GitHub:** [imranpashai](https://github.com/imranpashai)

---

## 🎨 Features

- **Modern UI Design** - Glassmorphism effects, gradient text, and smooth animations
- **Custom Cursor** - Interactive custom cursor that follows mouse movement
- **Preloader Animation** - Elegant loading screen with smooth transitions
- **Responsive Design** - Mobile-first approach with responsive grid layouts
- **Intersection Observer** - Scroll-triggered animations for reveal effects
- **Multiple Sections** - Hero, Skills, Projects, Experience, Certifications, Contact
- **Fast Development** - Built with Vite for instant HMR and optimized builds
- **Certified Content** - Displays professional certifications with links to credentials

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI framework
- **Vite 8** - Build tool and dev server
- **CSS3** - Custom styling with CSS variables
- **Intersection Observer API** - Scroll animations
- **JavaScript ES6+** - Modern JavaScript

### Design System
- **Font Family** - Audiowide (display), DM Sans (body), JetBrains Mono (code)
- **Color Palette**
  - Primary: Cyan (`#00f5ff`) & Violet (`#7b2fff`)
  - Background: Dark (`#060610`, `#0a0a1a`)
  - Text: Light (`#e8eaf0`)
- **Glass Morphism** - Semi-transparent backgrounds with blur effects
- **Custom Gradients** - Linear gradients for visual depth

### Development Tools
- **ESLint** - Code quality and formatting
- **React Hooks** - State management (useState, useEffect, useRef)

---

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/          # React components
│   │   ├── Certifications.jsx     # Certifications section
│   │   ├── Contact.jsx             # Contact section
│   │   ├── Cursor.jsx              # Custom cursor component
│   │   ├── Experience.jsx           # Work experience section
│   │   ├── Hero.jsx                 # Hero/intro section
│   │   ├── Navbar.jsx               # Navigation bar
│   │   ├── Preloader.jsx            # Loading screen
│   │   ├── Projects.jsx             # Projects showcase
│   │   └── Skills.jsx               # Skills section
│   ├── data/
│   │   └── portfolio.js       # Portfolio content (profile, skills, experience, etc.)
│   ├── styles/
│   │   └── globals.css        # Global styles and CSS variables
│   ├── App.jsx                # Main app component
│   └── main.jsx               # React entry point
├── public/                    # Static assets
├── package.json               # Dependencies and scripts
├── vite.config.js            # Vite configuration
└── eslint.config.js          # ESLint configuration
```

---

## 📊 Portfolio Content Structure

### Profile (`profile` object)
- Name: Imran Pasha
- Title: Full Stack Developer
- Location: Mysuru, Karnataka, India
- Email: imranhussian1705@gmail.com
- Social Links: LinkedIn, GitHub
- Brand Statement: Full Stack engineer with expertise in React, Node.js, MongoDB, and Generative AI

### Skills (`skills` array)
Organized by category with icons:
- **Frontend**: React.js, React Native, Redux, JavaScript, TypeScript, HTML5, CSS3
- **Backend**: Node.js, Express.js, REST APIs, RBAC
- **Database & Cloud**: MongoDB, Firebase
- **Tools & Practices**: Git, Jira, Figma, Jest, Agile/Scrum, Prompt Engineering, Generative AI

### Experience (`experience` array)
Multiple roles showcasing career progression:
1. **Infosys - Technology Analyst** (Current) - Leading React.js & RBAC implementations
2. **Infosys - Senior System Engineer** - Enterprise frontend solutions
3. **Infosys - Systems Engineer** - American Express project leadership
4. **Dollarbird - Software Engineer** - React Native & full-stack development
5. **Freelance - UI/Web Developer** - Client website development

### Projects (`projects` array)
- Enterprise Frontend Platform (American Express)
- Cross-Platform Mobile App (Dollarbird)
- Booking & E-Commerce System (Dollarbird)

### Certifications (`certifications` array)
- Infosys Certified React Professional
- Infosys Certified Generative AI Professional
- Prompt Engineering + Responsible AI
- LinkedIn Learning certifications

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/imranpashai/portfolio-v2.git
cd portfolio

# Install dependencies
npm install
```

### Development

```bash
# Start development server (http://localhost:5173)
npm run dev
```

Vite provides Hot Module Replacement (HMR) for instant updates during development.

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build locally
npm run preview
```

### Linting

```bash
# Run ESLint to check code quality
npm lint
```

---

## 🎯 Key Components

### Preloader
Animates on page load and triggers the main app display once animation completes.

### Custom Cursor
Follows mouse movement with smooth transitions, providing an interactive visual enhancement.

### Navbar
Fixed navigation with smooth scroll behavior to page sections.

### Hero Section
Eye-catching introduction with animated text and call-to-action.

### Skills Section
Categorized skills display with icons and grid layout.

### Projects Section
Showcase of notable projects with descriptions, technologies, and gradient backgrounds.

### Experience Section
Timeline-style display of professional work experience with company details, roles, and achievements.

### Certifications Section
Grid of certification cards with issuer information and icons. Cards can be expanded to view credential links in a modal.

### Contact Section
Get in touch information with multiple contact methods.

---

## 🎨 Design System

### CSS Variables
All colors, fonts, and transitions are defined as CSS variables in `src/styles/globals.css`:

```css
--bg: #060610                          /* Primary background */
--cyan: #00f5ff                         /* Primary accent */
--violet: #7b2fff                       /* Secondary accent */
--glass: rgba(255, 255, 255, 0.04)    /* Glass effect background */
--text: #e8eaf0                         /* Primary text */
--font-display: "Audiowide"             /* Display font */
--font-body: "DM Sans"                  /* Body font */
--font-mono: "JetBrains Mono"          /* Code font */
```

### Animation Effects
- **Reveal animations**: Elements fade in when they enter viewport
- **Hover effects**: Glass cards respond to mouse over with glow effects
- **Shimmer effects**: Subtle shimmering animations on card elements
- **Smooth transitions**: All interactive elements use cubic-bezier easing

### Responsive Design
- Mobile-first approach
- Clamp values for responsive typography: `clamp(36px, 5vw, 52px)`
- Flexible grid layouts with CSS Grid
- Padding and margins scale with viewport

---

## 🔄 Component Lifecycle

1. **Preloader** mounts and plays animation
2. Once preloader completes, `App` component sets `loaded` state to true
3. **Intersection Observer** initializes on main content
4. Sections with `.reveal` class animate in as they become visible
5. **Custom Cursor** tracks mouse movement throughout interaction

---

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## 🔐 Environment & Deployment

- **Build Output**: `dist/` directory
- **Deployment Ready**: Deploy the `dist/` folder to any static hosting (Netlify, Vercel, GitHub Pages, etc.)
- **Current Deployment**: Netlify ([imranpashai.netlify.app](https://imranpashai.netlify.app))

---

## 📝 Customization

### Updating Portfolio Content
Edit `src/data/portfolio.js` to update:
- Profile information
- Skills and expertise
- Work experience
- Projects
- Certifications

### Styling
- Global styles: `src/styles/globals.css`
- Component-specific styles: `src/components/*.css`
- Modify CSS variables for theme changes

### Adding New Sections
1. Create new component in `src/components/`
2. Add CSS file with same name
3. Import and add to `App.jsx`
4. Add data to `portfolio.js` if needed

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👋 Connect

- **Email**: imranhussian1705@gmail.com
- **LinkedIn**: [Imran Pasha](https://www.linkedin.com/in/imranpashai)
- **GitHub**: [imranpashai](https://github.com/imranpashai)
- **Portfolio**: [imranpashai.netlify.app](https://imranpashai.netlify.app)
