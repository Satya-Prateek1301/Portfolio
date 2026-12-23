require('dotenv').config();

const mongoose = require('mongoose');
const express = require('express');
const path = require('path');

const contactcontroller = require('./controllers/contactcontroller');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/contact', contactcontroller);


const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log('MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

startServer();