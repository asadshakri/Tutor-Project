const express=require('express');
const mysql=require('mysql2');
require('dotenv').config();
const app=express();
const db=require('./utils/db-connection');
const cors=require('cors');
const path=require('path');
const sessionRouter=require('./routes/sessionRouter');

require('./models/liveSession');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));


app.use('/session',sessionRouter);

app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'view','index.html'));
});

db.sync({force:false}).then(()=>{
    console.log('Database synced successfully.');
    app.listen(process.env.PORT,()=>{
        console.log(`Server is running on port ${process.env.PORT}`);
    });
}).catch((err)=>{
    console.error('Error syncing database:',err);
});











