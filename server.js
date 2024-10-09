const express = require("express");
const path = require("path");
const ejs = require("ejs");

const cookieParser = require('cookie-parser');

let router = require("./routers/router");

const VIEWS_PATH = path.join(__dirname, "views"); 
const PUBLIC_PATH = path.join(__dirname, "public"); 
let app = express();

const PORT_NUMBER = 8888;

app.use(cookieParser());

app.use((req, res, next) => {
    res.locals.isLoggedIn = req.cookies.isLoggedIn || false; // Default to false if not logged in
    res.locals.userRole = req.cookies.userRole || 'guest';   // Default to 'guest' if no role

    next(); // Move on to the next middleware or route handler
});

app.use(express.static("node_modules/bootstrap/dist/css"));
app.use(express.static(PUBLIC_PATH));
app.use(express.urlencoded({ extended: true }));

app.engine("html", ejs.renderFile);
app.set("view engine", "html");

app.set('views', VIEWS_PATH);

app.use(router);

app.listen(PORT_NUMBER, () => {
    console.log(`Server is running on http://localhost:${PORT_NUMBER}`);
});

/**
 * Middleware to serve the index.html file.
 * 
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
app.get('', function (req, res) {
    res.sendFile(path.join(VIEWS_PATH, "index.html"));
});

app.get('/styles.css', function (req, res) {
    res.sendFile(path.join(PUBLIC_PATH, 'styles.css'));
});
