# Freelance Marketplace (Forge.io)

A modern, responsive freelance marketplace application built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices.
- **Dynamic Hero Section**: Interactive orbital display of top freelancers.
- **Feature Showcase**: Bento grid layout highlighting key platform features.
- **Testimonials**: Masonry-style testimonial section.
- **Pricing Plans**: Clear and interactive pricing tables with monthly/annual toggle.
- **Modern UI**: Glassmorphism effects, smooth animations, and a dark mode aesthetic.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: Custom components and [Radix UI](https://www.radix-ui.com/) primitives.

## Getting Started

1.  **Install dependencies:**

    ```bash
    npm install
    # or
    pnpm install
    # or
    yarn install
    ```

2.  **Run the development server:**

    ```bash
    npm run dev
    # or
    pnpm dev
    # or
    yarn dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `app/`: Next.js app router pages and layout.
- `components/`: Reusable UI components.
  - `ui/`: Basic UI primitives (buttons, cards, etc.).
  - `*-section.tsx`: Page sections (Hero, Features, etc.).
- `public/`: Static assets.
- `styles/`: Global styles.

## Customization

You can customize the styling by modifying `tailwind.config.ts` (or `globals.css`) and the component files in `components/`.
