const express = require('express');
const app = express();

const cors = require('cors');

const db = require('./utils/db-connection');

const expenseRouter = require('./router/expenseRouter');

app.use(cors());

app.use(express.json());

app.use('/expenses', expenseRouter);

db.sync()
    .then(()=>{
        app.listen(3000, ()=>{
            console.log("Server is running");
        })
    })
    .catch((error)=>{
        console.log(error)
    })
       