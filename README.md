# React Attendance Calculator  attendance-calculator

[![Live Demo](https://img.shields.io/badge/Live_Demo-View_Here-blue.svg)](https://attendance-calculator-react-app.vercel.app)

A sleek, modern attendance calculator built with React.js. This tool helps students quickly determine their attendance status for both theory and lab classes, ensuring they stay above the required percentage. The interface is designed with a dark, neon theme for a great user experience.

<img width="1919" height="868" alt="image" src="https://github.com/user-attachments/assets/7d3b9d1a-61fe-41a9-b48c-9c262c215c81" />

## ## Features ✨

* **Dual Calculators**: Easily switch between calculators for **Theory** classes and **Lab** sessions.
* **Instant Percentage**: Calculates your current attendance percentage on the fly.
* **Skippable Classes**: If your attendance is 75% or higher, it tells you exactly how many classes you can afford to skip.
* **Required Classes**: If your attendance is below 75%, it calculates the number of consecutive classes you must attend to meet the requirement.
* **Responsive Design**: A clean, mobile-first design that works on all screen sizes.
* **Dynamic Results**: The result box appears with color-coded feedback (green for safe, orange for warning).

## ## Tech Stack 💻

* **Frontend**: [React.js](https://reactjs.org/)
* **Styling**: CSS3 with Flexbox, CSS Variables, and Media Queries
* **Deployment**: GitHub Pages (or any static site host)

## ## Live Demo 🚀

You can view the live version of the application here:

**[Live Demo](https://attendance-calculator-react-app.vercel.app)**

## ## Getting Started

To get a local copy up and running, follow these simple steps.

### ### Prerequisites

Make sure you have Node.js and npm installed on your machine.
* [Node.js](https://nodejs.org/) (which includes npm)

### ### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/saivarshith123/Attendance-Calculator-React-App.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd Attendance-Calculator-React-App
    ```
3.  **Install NPM packages:**
    ```sh
    npm install
    ```
4.  **Run the application:**
    ```sh
    npm start
    ```
    This will run the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## ## How to Use

1.  Select either the **Theory Calculator** or **Lab Calculator** tab.
2.  Enter the **Total Classes Conducted** in the first input field.
3.  Enter the **Classes You Attended** in the second input field.
4.  Click the **Calculate** button.
5.  The result will appear below, telling you your attendance percentage and what you need to do next.

## ## Deployment

This project can be easily deployed using **GitHub Pages**.

1.  Build the project for production:
    ```sh
    npm run build
    ```
2.  Follow the instructions from the [Create React App documentation](https://create-react-app.dev/docs/deployment/#github-pages) to deploy the `build` folder.
