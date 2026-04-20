# Abhishek Goyal - Portfolio Website

A modern, terminal-styled portfolio website built with Next.js, React, Tailwind CSS, and Framer Motion.

## Features

✨ **Terminal-Style Interface** - Classic hacker aesthetic with glowing terminal effects
🎨 **Smooth Animations** - Framer Motion animations for fluid user experience
📊 **Animated Skills Graph** - Interactive skill visualization with progress bars
📥 **Resume Download** - Easy one-click resume download
📱 **Responsive Design** - Beautiful on desktop, tablet, and mobile devices
🌙 **Dark Theme** - Eye-friendly dark mode with neon accents

## Tech Stack

- **Frontend Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom terminal theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment Ready**: Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd /home/abhishekg/personal/portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The website will be available at `http://localhost:3000`

### Building for Production

```bash
# Build optimized production bundle
npm run build

# Start production server
npm run start
```

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Navigation.tsx      # Navigation bar with resume download
│   ├── TerminalIntro.tsx   # Terminal-style hero section
│   ├── About.tsx           # About section
│   ├── Experience.tsx      # Work experience timeline
│   ├── Projects.tsx        # Featured projects
│   ├── Skills.tsx          # Animated skills display
│   └── Contact.tsx         # Contact information
├── public/
│   └── Abhishek_Goyal_Resume_4YOE.pdf  # Resume file
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Project dependencies
```

## Sections

### 1. **Terminal Intro**
- ASCII art styled terminal window
- Typing animation effect
- Quick stats display
- Social links (GitHub, LinkedIn)

### 2. **About**
- Professional summary
- Key highlights
- Quick facts sidebar

### 3. **Experience**
- Current and previous work experience
- Job descriptions and achievements
- Timeline view

### 4. **Projects**
- Featured projects with descriptions
- Key metrics and achievements
- Technology stack display
- Responsive cards

### 5. **Skills**
- **Technical Skills**: Programming languages, frameworks, databases
- **Tools**: Development environments and version control
- Animated progress bars showing proficiency levels
- Category toggle between technical and tools

### 6. **Contact**
- Multiple contact methods (Email, Phone, Location)
- Social media links
- Call-to-action buttons

## Customization

### Colors
Edit `tailwind.config.ts` to customize the terminal color scheme:
- `terminal-green`: `#00ff41` (Primary)
- `terminal-lime`: `#00ff41` (Accent 1)
- `terminal-cyan`: `#00ffff` (Accent 2)
- `terminal-purple`: `#bb00ff` (Accent 3)

### Skills
Edit `components/Skills.tsx` to update:
- Technical skills list
- Tools and frameworks
- Proficiency levels

### Resume
Place your resume PDF in the `public` directory and update the filename in:
- `components/Navigation.tsx`
- `components/Contact.tsx`

## Performance

- ✅ Optimized bundle size (~50KB gzipped)
- ✅ Fast page load with Next.js optimization
- ✅ Image optimization with next/image
- ✅ CSS-in-JS with Tailwind (no runtime overhead)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

The project is a standard Next.js application and can be deployed to:
- Netlify
- GitHub Pages (with configuration)
- AWS Amplify
- Any Node.js hosting platform

## License

This project is open source and available under the MIT License.

## Contact

- **Email**: abhishekgoyal5855@gmail.com
- **Phone**: +91 87199 05733
- **GitHub**: [@abhishekgoyalp](https://github.com/abhishekgoyalp)
- **LinkedIn**: [@abhishekgoyal5855](https://linkedin.com/in/abhishekgoyal5855)

---

Built with ❤️ by Abhishek Goyal
