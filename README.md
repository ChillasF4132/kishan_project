# Workmate Website Main Page

This project consists of a React frontend and a Node.js backend with a MySQL database.

## Prerequisites

Before you begin, ensure you have the following installed:

*   [Node.js](https://nodejs.org/)
*   [MySQL](https://www.mysql.com/)

## Frontend Setup

1.  Navigate to the project's root directory.
2.  Install the dependencies:

    ```bash
    npm install
    ```

3.  Start the frontend development server:

    ```bash
    npm run dev
    ```

    The frontend will be available at `http://localhost:5173` (or another port if 5173 is busy).

## Backend Setup

1.  **Create a MySQL database:**

    *   Start your MySQL server.
    *   Create a new database for this project.

2.  **Configure the backend:**

    *   Navigate to the `backend` directory.
    *   Create a `.env` file by copying the `.env.example` file.
    *   Update the `.env` file with your MySQL database credentials:

        ```
        DB_HOST=localhost
        DB_USER=your_mysql_user
        DB_PASSWORD=your_mysql_password
        DB_DATABASE=your_mysql_database
        ```

3.  **Install backend dependencies:**

    *   Navigate to the `backend` directory.
    *   Install the dependencies:

        ```bash
        npm install
        ```

4.  **Start the backend server:**

    *   Navigate to the `backend` directory.
    *   Start the server:

        ```bash
        npm start
        ```

    The backend will be running on `http://localhost:3000`.

## Running the Application

To run the application, you need to have both the frontend and backend servers running in separate terminals.