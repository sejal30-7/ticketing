const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

//initialize express app
const app = express();

//middleware
app.use(cors());
app.use(express.json());

//connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ticketDB').then(() =>console.log("Database / Mongodb connected")).catch(err => console.log(err));

//routes
const ticketRoute = require('./routes/TicketRoutes');
app.use('/api/tickets', ticketRoute);
app.listen(5000, () => console.log("server running in port 5000"));

