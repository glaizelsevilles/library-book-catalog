# Library Book Catalog

I created a Library Book Catalog. It is a full-stack application with React as the frontend and Express as the backend.

# Project Structure

- library-book-catalog
  - client
  - server
  - README.md

# Setup Commands

# Step 1: Set up the backend server
- Go to the C: drive in File Explorer and create a new folder named library-book-catalog.
- Next, open the folder in VS Code (or any editor that suits you).
- Run mkdir server in the terminal.
- cd server
- npm init -y
- npm install express cors
- npm install -D typescript@6.0.3 ts-node-dev @types/node @types/express @types/cors
- npx tsc --init
- npm run dev

# Step 2: Set up the client server
- Open a new terminal (PowerShell or Git Bash).
- cd C:\library-book-catalog
- npm create vite@latest client -- --template react-ts
- cd client
- npm install
- npm run dev

# Set up tsconfig.json and package.json on the server side
- Set up tsconfig.json and package.json.

# Create App.css and App.jsx
- Create App.css and App.jsx on the client side.
- Put the code I wrote into those files.

# Run both backend and frontend
- Run npm run dev on the server side.
- Run npm run dev on the client side.

# API Base URL
- http://localhost:3000/api/books
- http://localhost:3000/api/books/1
