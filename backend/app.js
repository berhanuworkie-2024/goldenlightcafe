  //import the expreess module
const express = require('express');
//import the dotenv module to load environment variables from .env file
require('dotenv').config();
// Import the sanitizer module 
const sanitize = require('sanitize');
// Import the CORS module 
const cors = require('cors');
// Set up the CORS options to allow requests from our front-end 
const corsOptions = {
  origin: process.env.FRONTEND_URL,
  optionsSuccessStatus: 200
};
//cretate a variable to hold the port number
const port = process.env.PORT;
//import the router 
const router = require('./routes/index');
//create the web server using express
const app = express();
// Add the CORS middleware
app.use(cors(corsOptions));
// Add the express.json middleware to the application
app.use(express.json());
//Add the routes to the application as the middleware
app.use(router);
//satrt the server and listen on the specified port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
//Export the webserver for use in application
module.exports = app;


