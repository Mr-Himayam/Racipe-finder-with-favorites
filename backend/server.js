require('dotenv').config();

const connectDB = require('./config/db');
const express = require('express');
const colors = require('colors');
const cors = require('cors');

connectDB();
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/users', require('./routes/userRoutes'));

const PORT = process.env.PORT;

app.get('/', (req, res) => {
    res.send("API is running at '/'");
})

app.listen(PORT, () => {
    console.log(`Server running at address http://localhost:${PORT}`.yellow.bold);
});