# Personal Budget Tracker – Web Frontend

A modern, responsive web application for tracking income, expenses, and savings goals. This frontend is part of a SaaS platform that helps users manage their finances, visualize spending, and achieve savings targets.

## Features

- User registration, login, and secure authentication (JWT)
- Add, edit, delete, and view income/expense transactions
- Categorize transactions (e.g., Food, Rent, Transport)
- Monthly summaries and analytics (charts, trends)
- Responsive dashboard for desktop and mobile
- Admin dashboard for user and system management
- Subscription management and billing integration

## Tech Stack

- **Frontend:** React (Vite)
- **State Management:** Redux Toolkit
- **Styling:** TailwindCSS
- **API Communication:** RESTful endpoints (JWT auth)
- **Build Tool:** Vite

## Current Project Structure

```
src/
    api/                 # Axios instance and API config
    assets/              # Images and static assets
    components/          # Reusable UI components
        ui/                # Button, Card, etc.
    hooks/               # Custom React hooks (e.g., useAuth.jsx, useFetch.jsx)
    lib/                 # Utility functions
    mock/                # Mock data for development (currently empty)
    pages/               # Page-level components (auth, dashboard, etc.)
    services/            # API logic (authService.jsx, transactionService.jsx, currently empty)
    store/               # Redux store and slices
    App.jsx              # Main app component
    main.jsx             # Entry point
    App.css, index.css   # Global styles
public/                # Static files (currently empty, add favicon, manifest, etc.)
```

> **Note:**
>
> - Some files in `services/`, `hooks/`, and `mock/` are currently empty and serve as placeholders for future logic.
> - The `public/` folder is empty. Add assets like `favicon.ico` or `manifest.json` as needed for branding and PWA support.
> - You may want to add folders for `constants/`, `context/`, `types/`, `routes/`, `i18n/`, and `tests/` as your project grows.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository:**

    ```sh
    git clone <your-repo-url>
    cd BudgetTracker
    ```

2. **Install dependencies:**

    ```sh
    npm install
    # or
    yarn install
    ```

3. **Configure environment variables:**
    - Create a `.env` file in the root directory.
    - Add your API base URL and any other required variables:
        ```
        VITE_API_URL=https://your-api-url.com
        ```

4. **Start the development server:**

    ```sh
    npm run dev
    # or
    yarn dev
    ```

5. **Open in your browser:**
    - Visit [http://localhost:5173](http://localhost:5173) (default Vite port).

## Project Structure

```
src/
  assets/           # Images and static assets
  components/       # Reusable UI components
	 ui/             # Button, Card, etc.
  lib/              # Utility functions
  pages/            # Page-level components (auth, dashboard, etc.)
  store/            # Redux store and slices
  App.jsx           # Main app component
  main.jsx          # Entry point
  App.css, index.css
public/             # Static files
```

## Scripts

- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm run preview` – Preview production build

## Environment Variables

- `VITE_API_URL` – Base URL for backend API

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a pull request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please open an issue or contact the maintainer.
