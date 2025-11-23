# Portfolio Website

This is a personal portfolio website built with React and TypeScript. It showcases my skills, projects, and provides a way for potential clients or employers to contact me.

## Prerequisites

Before you begin, ensure you have Node.js and npm installed on your system.

### Windows & macOS

The easiest way to install Node.js and npm is to download the official installer from the [Node.js website](https://nodejs.org/).

### Linux (Ubuntu)

For Linux, it is recommended to use `nvm` (Node Version Manager) to install and manage Node.js versions.

1.  **Install nvm:**
    ```bash
    curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
    ```

2.  **Load nvm (you may need to restart your terminal or run `source ~/.bashrc`):**
    ```bash
    export NVM_DIR="$HOME/.nvm"
    [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
    ```

3.  **Install the latest Long-Term Support (LTS) version of Node.js:**
    ```bash
    nvm install --lts
    ```

4.  **Verify the installation:**
    ```bash
    node -v
    npm -v
    ```

## Getting Started

Once you have Node.js and npm ready, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd portfolio-website
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm start
   ```

5. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Project Structure

The project is organized as follows:

```
portfolio-website
├── src
│   ├── components
│   │   ├── Header.tsx       # Navigation bar component
│   │   ├── Hero.tsx         # Hero section component
│   │   ├── About.tsx        # About me section component
│   │   ├── Projects.tsx     # Projects showcase component
│   │   ├── Contact.tsx      # Contact form component
│   │   └── Footer.tsx       # Footer component
│   ├── pages
│   │   └── index.tsx        # Main entry point for the application
│   ├── styles
│   │   └── globals.css       # Global CSS styles
│   ├── App.tsx              # Main application component
│   └── index.tsx            # Entry point of the React application
├── public
│   └── index.html            # Main HTML template
├── package.json              # npm configuration file
├── tsconfig.json             # TypeScript configuration file
├── .gitignore                # Git ignore file
└── README.md                 # Project documentation
```

## Customization

You can customize the portfolio by editing the components in the `src/components` directory. Update the content in `About.tsx`, `Projects.tsx`, and `Contact.tsx` to reflect your personal information and projects.

## Deployment

To deploy the portfolio website on GitHub Pages, follow these steps:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to GitHub Pages:**
   You can use the `gh-pages` package or manually push the contents of the `build` folder to the `gh-pages` branch of your repository.

## License

This project is licensed under the MIT License. Feel free to use and modify it as you wish.