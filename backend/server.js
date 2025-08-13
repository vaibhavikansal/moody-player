require('dotenv').config();
const connectDB=require('./src/db/db');

const app=require('./src/app');

// Connect to MongoDB first, then start server
connectDB().then(() => {
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
        console.log('API endpoints available at:');
        console.log('  POST http://localhost:3000/songs');
        console.log('  GET  http://localhost:3000/songs?mood=sad');
    });
}).catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
});