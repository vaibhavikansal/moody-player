const express=require('express');
const songRoutes=require('./routes/song.routes');
const app=express();
const cors=require('cors');//needed to connect front end to backend to axios

// Enable CORS before routes
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

app.use(express.json());
app.use('/',songRoutes);

module.exports=app;
