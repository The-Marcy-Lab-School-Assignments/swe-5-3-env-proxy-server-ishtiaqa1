//////////////////////////
// Imports
//////////////////////////

const path = require('path');
const express = require('express');
require('dotenv').config();

//////////////////////////
// Constants
//////////////////////////

const port = 8080;
const pathToFrontend = path.join(__dirname, '../frontend');
const app = express();
const API_KEY = process.env.API_KEY;

//////////////////////////
// Middleware/Controllers
//////////////////////////

const serveStatic = express.static(pathToFrontend);

const getGifs = async (req, res) => {
    const data = await fetch(`https://api.giphy.com/v1/gifs/trending?limit=3&rating=g&api_key=${API_KEY}`);
    if (!data.ok) {
        return res.status(503).send('Something went wrong');
    }
    const response = await data.json();
    res.send(response);
}

const getGifsBySearch = async (req, res) => {
    const { searchTerm } = req.params;
    const data = await fetch(`https://api.giphy.com/v1/gifs/search?q=${searchTerm}&limit=3&rating=g&api_key=${API_KEY}`);
    if (!data.ok) {
        return res.status(503).send('Something went wrong');
    }
    const response = await data.json();
    res.send(response);
}

app.use(serveStatic);
app.get('/api/gifs', getGifs);
app.get('/api/gifs/:searchTerm',getGifsBySearch);

//////////////////////////
// Listener
//////////////////////////

app.listen(port, () => console.log(`listening at http://localhost:${port}`)); 