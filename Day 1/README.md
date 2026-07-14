# Day 1 — Three.js Learning

A starter project for learning Three.js with React, Vite, Tailwind CSS, and @react-three/fiber.

## Overview

This repository contains a minimal React + Vite application using `@react-three/fiber` and `@react-three/drei` to render a simple 3D scene. The scene includes:

- a red cube rendered with Three.js geometry and material
- orbit controls to rotate the camera around the cube
- a fullscreen canvas layer for the 3D scene

## Technologies

- `react` / `react-dom`
- `vite` for development and build tooling
- `@react-three/fiber` for React-based Three.js rendering
- `@react-three/drei` for Three.js helpers (
  `OrbitControls`
  )
- `three` as the WebGL 3D engine
- `tailwindcss` for styling
- ESLint for linting

## Project Structure

- `index.html` — main HTML entry point with `#root`
- `src/main.jsx` — app bootstrap and render logic
- `src/App.jsx` — React component containing the Three.js scene
- `src/styles/App.css` — Tailwind CSS import and base styles
- `vite.config.js` — Vite configuration with React and Tailwind plugins
- `package.json` — dependencies and scripts

## Local Setup

1. Open the project folder in your terminal:
   ```bash
   cd "e:/Three Js Learning/Day 1"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL printed by Vite in your browser.

## Available Scripts

- `npm run dev` — start Vite development server
- `npm run build` — build production assets
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint across the project

## What This Project Demonstrates

- how to integrate Three.js into a React app with `@react-three/fiber`
- how to use `OrbitControls` to interact with the scene
- how to create a basic mesh with `boxGeometry` and `meshBasicMaterial`
- how to apply Tailwind styling to a fullscreen canvas layout

## Notes

- The canvas is currently fixed to the viewport using `className="h-screen w-full fixed z-30"`.
- Zoom is disabled on `OrbitControls` via `enableZoom={false}`.
- The mesh uses a basic material and no lighting, which is ideal for early Three.js experimentation.

## Next Steps

To extend this learning project, consider adding:

- lighting and shadows
- additional geometry or models
- animated transforms
- controls for material/color changes
- responsive scene resizing
