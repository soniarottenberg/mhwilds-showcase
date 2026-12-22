# MHWilds Showcase

A modern web application built with Next.js, React, and TypeScript, featuring a beautiful UI powered by Tailwind CSS.

## 🚀 Features

- Next.js 16 for server-side rendering and static site generation
- React 19 for building interactive user interfaces
- TypeScript for type safety and better developer experience
- Tailwind CSS for utility-first styling
- Tanstack Query for efficient data fetching and state management
- ESLint and Prettier for code quality and formatting

## 📋 Prerequisites

- Node.js 20.9 or higher (required by Next.js 16; `.nvmrc` pins the version used)
- npm or yarn package manager

## 🛠️ Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/mhwilds-showcase.git
cd mhwilds-showcase
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

## 🚀 Development

To start the development server:

```bash
npm run dev
# or
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 📚 Storybook

Components are documented in Storybook. Stories live next to their component (`*.stories.tsx`).

```bash
npm run storybook        # http://localhost:6006
npm run build-storybook  # static build in storybook-static/
```

## 📦 Build

To create a production build:

```bash
npm run build
# or
yarn build
```

## 🚀 Production

To start the production server:

```bash
npm run start
# or
yarn start
```

## 🧹 Linting

To run the linter:

```bash
npm run lint
# or
yarn lint
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **UI**: React 19, Tailwind CSS
- **State Management**: React Query
- **Code Quality**: ESLint, Prettier (run on commit by husky + lint-staged)
- **Components**: Storybook
- **Build Tool**: Next.js

## 📁 Project Structure

```
mhwilds-showcase/
├── app/              # Next.js app directory
├── public/           # Static files
├── .next/            # Next.js build output
├── node_modules/     # Dependencies
├── .storybook/       # Storybook configuration
├── eslint.config.mjs # ESLint configuration
├── .prettierrc       # Prettier configuration
├── next.config.js    # Next.js configuration
├── package.json      # Project dependencies and scripts
├── postcss.config.mjs # PostCSS configuration
├── tailwind.config.js # Tailwind CSS configuration
└── tsconfig.json     # TypeScript configuration
```

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
