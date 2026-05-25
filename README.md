# Pharmacare

A complete MERN stack web application providing a seamless online marketplace for pharmaceutical products, enabling users to browse and purchase medicines securely while providing pharmacy managers with a powerful administrative dashboard to manage inventory and oversee customer orders.

## Table of Contents
- [Key Features](#key-features)
- [Getting Started / Installation](#getting-started--installation)
- [Usage](#usage)
- [Configuration / Environment Variables](#configuration--environment-variables)
- [Contributing](#contributing)
- [License](#license)
- [Contact / Acknowledgments](#contact--acknowledgments)

## Key Features
- **User Authentication:** Secure JWT-based registration and login system with role-based access control (User vs. Manager).
- **Product Marketplace:** Dynamic and interactive catalog of medicines with real-time stock and price information.
- **Shopping Cart & Checkout:** Seamless order placement functionality.
- **Manager Dashboard:** Dedicated administrative interface for full CRUD operations on the medicine inventory.
- **Order Tracking:** Managers can view, track, and update user order statuses.
- **Responsive UI:** Built with React as a Single Page Application (SPA) for a highly interactive and fluid user experience.

## Getting Started / Installation

### Prerequisites
Make sure you have the following installed on your local machine:
- [Node.js](https://nodejs.org/en/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas cluster)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd Pharmacare
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   # From the root directory of the project
   npm install
   ```

## Usage

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   *The backend will run on port `5000` (or as configured in `.env`).*

2. **Start the Frontend Client**
   ```bash
   # In a new terminal, from the root directory
   npm start
   ```
   *The React app will open in your browser at `http://localhost:3000`.*

## Configuration / Environment Variables

To run this project, you will need to add the following environment variables to a `.env` file in the `backend` directory:

`PORT` = `5000`
`MONGO_URI` = `your_mongodb_connection_string`
`JWT_SECRET` = `your_secret_key_for_jwt`

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License.

## Contact / Acknowledgments

- **Developer:** Raheel
- **Acknowledgments:** Thanks to the amazing open-source community for the tools and libraries that made this project possible (React, Express, MongoDB, Node.js).
