# NokiaCore Web App

A modern web application built with React, Vite, and TypeScript. This project serves as the frontend for the NokiaCore app. You can upload any .mp4 files to convert them to .3gp format, popularly used in old Nokia devices, making your videos look like they were shot on those old phones.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & [Heroicons](https://heroicons.com/)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nokiacore-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory and add the following configuration:
   
   ```env
   VITE_API_URL=https://3qpefjsbk4.execute-api.ap-southeast-1.amazonaws.com/dev
   ```
   
   > **Note**: The above URL is an example based on your current configuration. Ensure this points to your active backend API.

## 🏃‍♂️ Running the App

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

The built files will be generated in the `dist` directory. You can preview the production build locally using:

```bash
npm run preview
```

## 🔍 Linting

To run the linter and check for code quality issues:

```bash
npm run lint
```
