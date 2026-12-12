
// Load configuration information from the .env file.
require('dotenv').config();
// Import Express to help us create a backend server.
const express = require('express');

// Create our Express application.
const app = express();

// Choose the port where our server will run.
const port = process.env.PORT;

// Allow Express to understand incoming JSON data.
// This is necessary for our POST request.
app.use(express.json());


// =============================================
// QUESTION 1: GET /
// =============================================

// This route displays a message on the home page.
app.get('/', (req, res) => {

    // Send a message to the browser.
    res.send('My Week 2 API!');

});


// =============================================
// QUESTION 2: POST /user
// =============================================

// Create a POST route to receive user information.
app.post('/user', (req, res) => {

    // Collect the user's name and email.
    // If no request body exists, use an empty object.
    const { name, email } = req.body || {};

    // Check whether the name OR email is missing.
    if (!name || !email) {

        // Send error 400 to tell the user that
        // the information supplied is incomplete.
        return res.status(400).json({
            error: 'Name and email are required'
        });

    }

    // If both name and email are provided,
    // send a successful response.
    res.status(200).send(`Hello, ${name}!`);

});


// =============================================
// QUESTION 3: GET /user/:id
// =============================================

// This route receives a user ID from the URL.
app.get('/user/:id', (req, res) => {

    // Collect the ID from the URL.
    const id = req.params.id;

    // Display the user's profile message.
    res.send(`User ${id} profile`);

});


// =============================================
// START THE SERVER
// =============================================

// Start the server and listen for incoming requests.
app.listen(port, () => {

    // Display a message in the terminal.
    console.log(`Server running at port ${port}`);

    console.log(`Visit http://localhost:${port}`);

});
