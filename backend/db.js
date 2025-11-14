const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });

const MONGO_URL = process.env.MONGO_URI
const DB_NAME = process.env.DB_NAME


console.log('Connecting to:', process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI, {
    dbName: DB_NAME
}).then(()=>{
    console.log('Connected to DB')
})
.catch((err)=>{
    console.log('Error connecting to DB', err)
})