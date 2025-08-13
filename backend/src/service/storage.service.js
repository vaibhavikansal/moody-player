var ImageKit = require("imagekit");

var imagekit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
});

function fileUpload(file){
    return new Promise((resolve,reject)=>{
        // Check if required environment variables are set
        if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
            return reject(new Error('ImageKit environment variables are not configured. Please check your .env file.'));
        }
        
        // Check if file exists
        if (!file || !file.buffer) {
            return reject(new Error('No file provided or file buffer is missing.'));
        }

        imagekit.upload({
            file: file.buffer,
            fileName: file.originalname, 
           folder:"cohort-audio",
        }, (error, result) => {
            if(error){
                console.error('ImageKit upload error:', error);
                reject(error);
            } else {
                resolve(result);
            }
        });
    });
}

module.exports=fileUpload;