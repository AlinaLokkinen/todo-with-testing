# Todo App

A simple todo application built with React, TypeScript, Vite, and Tailwind CSS, with tests done using Playwright. Built as a project to practice TypeScript and Playwright.

## Features

- View a dashboard with tasks due today.
- View the full task list.
- Mark a task as complete or incomplete.
- Navigate between the dashboard and task list.

Tasks are currently provided by a static data file. Completion changes are kept in React state and are not saved after the page is refreshed. The calendar component exists, but its route is not currently enabled, nor are there any features inside the component yet.

## Getting started

### Requirements

- Node.js
- npm

### Install dependencies

```sh
npm install
```

### Start the development server

```sh
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Running the Playwright tests

Install the Playwright browsers once:

```sh
npx playwright install
```

The Playwright configuration runs tests in Chromium, Firefox, and WebKit. It expects the application to be available at `http://localhost:5173`, so start the development server in one terminal:

```sh
npm run dev
```

Then run the tests from another terminal:

```sh
npx playwright test
```

To run tests in a specific browser project, for example Firefox:

```sh
npx playwright test --project=firefox
```

## Project structure

```text
src/
  components/       React UI components
  types/            TypeScript types
  App.tsx           Application routes and shared task state
  Tasks.tsx         Initial sample task data
  main.tsx          Application entry point
tests/
                    Playwright browser tests
playwright.config.ts
                    Playwright browser and test configuration
```
