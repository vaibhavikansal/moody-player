const mongoose=require('mongoose');

function connectDB(){
    return mongoose.connect(process.env.MONGODB_URI).then(()=>{
        console.log('connected to mongodb');
    }).catch((err)=>{
        console.log('MongoDB connection error:', err);
        throw err; // Re-throw the error so the server can handle it
    })
}
module.exports=connectDB;
