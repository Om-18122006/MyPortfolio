# Om Kalyankar - Portfolio Website

A modern, responsive portfolio website built with React, Tailwind CSS, and Shadcn UI components.

## 🌟 Features

- **Modern Design**: Clean and professional UI with Sky Blue and Navy Blue color scheme
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Hover effects, transitions, and scroll animations
- **Interactive Components**: Contact form, navigation menu, and social links
- **SEO Friendly**: Semantic HTML structure

## 📂 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Navigation header
│   │   ├── Hero.jsx             # Landing section
│   │   ├── About.jsx            # About section
│   │   ├── Skills.jsx           # Skills showcase
│   │   ├── Education.jsx        # Education details
│   │   ├── Projects.jsx         # Featured projects
│   │   ├── Achievements.jsx     # Achievements section
│   │   ├── Contact.jsx          # Contact form
│   │   ├── Footer.jsx           # Footer component
│   │   └── ui/                  # Shadcn UI components
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utility functions
│   ├── App.js                   # Main App component
│   ├── App.css                  # Custom styles
│   └── index.css                # Global styles with Tailwind
├── public/
│   └── index.html               # HTML template
├── package.json                 # Dependencies
├── tailwind.config.js           # Tailwind configuration
└── craco.config.js             # CRACO configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Extract the ZIP file**

2. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
# or
yarn build
```

This creates an optimized production build in the `build/` folder.

## 🛠️ Tech Stack

- **React** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn UI** - Reusable component library
- **Lucide React** - Icon library
- **React Router** - Navigation
- **CRACO** - Create React App Configuration Override

## 📦 Key Dependencies

```json
{
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "react-router-dom": "^7.5.1",
  "tailwindcss": "^3.4.17",
  "lucide-react": "^0.507.0",
  "axios": "^1.8.4"
}
```

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js` and uses Sky Blue and Navy Blue as primary colors:
- Sky Blue: `#0ea5e9`, `#38bdf8`
- Navy Blue: `#1e3a8a`, `#1e40af`

### Content
Update the content in each component file:
- `Hero.jsx` - Update name, tagline, and social links
- `About.jsx` - Modify about text and highlights
- `Skills.jsx` - Add/remove skills and categories
- `Projects.jsx` - Update project details and links
- `Education.jsx` - Change education information
- `Contact.jsx` - Update contact information

### Styling
- Global styles: `src/index.css`
- Custom animations: `src/App.css`
- Component-specific styles: Tailwind classes in each component

## 📱 Sections

1. **Home/Hero** - Introduction with name, tagline, and CTA
2. **About Me** - Personal description and key highlights
3. **Skills** - Technical skills organized by category
4. **Education** - Academic background
5. **Projects** - Featured work and projects
6. **Achievements** - Accomplishments and certifications
7. **Contact** - Contact form and information

## 🌐 Deployment

### Netlify
1. Build the project: `npm run build`
2. Deploy the `build/` folder to Netlify

### Vercel
1. Import the project to Vercel
2. Vercel will automatically detect React and deploy

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

## 📄 License

This project is open source and available for personal use.

## 👤 Contact

- **Email**: Omkalyankar2006@gmail.com
- **LinkedIn**: [om-kalyankar-9a3154247](https://www.linkedin.com/in/om-kalyankar-9a3154247)
- **GitHub**: [Om-18122006](https://github.com/Om-18122006)

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Components from [Shadcn UI](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

**Built with AI tools to showcase the power of modern web development** 🚀
