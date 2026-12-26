# Blue Wing Private Charter

A React prototype for browsing private aircraft and preparing a charter trip plan.

## Features

- Browse four aircraft listings and open individual aircraft pages.
- Search by aircraft name or description and filter by category.
- Add aircraft to a trip plan, enter route details, and show a local confirmation.
- View locally bundled aircraft and cabin photography from `src/assets`.
- Responsive layout built with React, React Router, Context API, and CSS.

## Run locally

1. Install Node.js 20.19 or newer.
2. Run `npm install` in this folder.
3. Run `npm run dev` and open the local address printed in the terminal.
4. Run `npm run build` to create a production build in `dist/`.

## Current project status

Aircraft details and photos are stored locally in the project. A public data API and a live deployment are not configured in this version.

## Project structure

```text
src/
  assets/       Local aircraft, cabin, and brand images
  aircraft.js   Aircraft listing data
  App.jsx       Fleet, detail, and trip-plan pages
  main.jsx      React entry point
  store.jsx     Shared shortlist state
  styles.css    Responsive sky-blue and white styling
```
