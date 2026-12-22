# Chessort App

## Description

This is a React app that allows you to play the Chessort game.  
Written using React + Vite.

## Setup

1. **Copy and Configure .env File**:

   - Copy the `.env.example` file to `.env`:
     ```sh
     cp .env.example .env
     ```
   - Populate the `.env` file with your details.

2. **Install dependencies**:

   - With Node.js 26, install and enable Corepack, then install dependencies using the Yarn version pinned in `package.json`:
     ```sh
     npm install --global --ignore-scripts corepack@0.37.0
     corepack enable
     yarn install --immutable
     ```

## Available Scripts

#### `yarn start`

Runs the app in the development mode.  
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

Hot reloading is enabled.

#### `yarn build`

Builds the app for production to the `dist` folder.  
It correctly bundles React in production mode and optimizes the build for the best performance.

#### `yarn lint`

Run ESLint against all source files.

#### `yarn clean`

Clean up temporary directories like `node_modules` and `build`.  
