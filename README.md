# PermitPal - AI Construction Permit Expediter

PermitPal is an AI-powered platform designed to streamline the building permit process. It analyzes architectural plans (PDF/CAD), checks them against local zoning codes, and identifies potential violations before submission.

## Features (Implemented in Prototype)

1.  **AI Plan Analysis**: Simulated scanning of PDF/CAD files.
2.  **Zoning Compliance Check**: Checks against San Francisco zoning codes (mocked).
3.  **Violation Reporting**: Identifies specific issues like ADA compliance (e.g., doorway width).
4.  **Auto-Fix Suggestions**: One-click fixes for common violations.
5.  **Form Auto-Fill**: Generates required city forms.

## Tech Stack

-   **Frontend**: React (Vite)
-   **Styling**: Plain CSS (Responsive, Clean UI)
-   **Icons**: Lucide React

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## Mock Data

The prototype currently simulates a scan of a residential renovation plan in San Francisco.
-   **Critical Error**: Master Bath Doorway Width (28" vs 32").
-   **Warning**: Staircase Rise Height.
-   **Warning**: Electrical Outlet Spacing.

## Future Roadmap

-   Real PDF parsing backend (Python/Node.js).
-   Integration with municipal GIS databases for zoning data.
-   User authentication and project management dashboard.
