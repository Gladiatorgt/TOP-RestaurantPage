# Aangan Restaurant Page

A small restaurant landing page and menu/contact experience built with vanilla JavaScript, HTML, CSS, and Webpack.

## Project Overview

This project renders a restaurant website with dynamic page sections for Home, Menu, and Contact. It also includes a reservation modal and a responsive café-inspired visual design.

## Tech Stack

- JavaScript modules
- Webpack 5
- Webpack Dev Server
- HTML Webpack Plugin
- CSS Loader / Style Loader

## Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- Node.js (recommended: v18 or newer)
- npm

### Install dependencies

```bash
npm install
```

### Run locally

To start the Webpack development server and open the site in your browser:

```bash
npm start
```

This runs the Webpack dev server with live reloading enabled.

### Build for production

To create a production build in the `dist` folder:

```bash
npm run build
```

The generated assets are emitted to the `dist` directory through the Webpack configuration.

## Project Structure

```text
src/
  index.js          # App bootstrap and navigation setup
  styles.css        # Global styling
  template.html     # HTML template used by HtmlWebpackPlugin
  components/       # Reusable UI modules, including modal logic
  pages/            # Page renderers for Home, Menu, and Contact
  utils/            # DOM and utility helpers
```

## Notes

- The development server serves the `dist` output directory.
- Webpack generates an HTML page from the template in `src/template.html`.
- Source files are compiled and bundled into the final site assets during the build.
