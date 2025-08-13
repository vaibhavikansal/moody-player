const express=require('express');
const multer=require('multer');//to use data from form data
const fileUpload = require('../service/storage.service');
const router=express.Router();
const songModel=require('../models/song.model');

const upload=multer({storage:multer.memoryStorage()});//store data on our ram of server for some time 

router.post('/songs',upload.single("audio"),async(req,res)=>{
    try {
        console.log(req.body);//gives the tesxt data from form data
        console.log(req.file);//gives file data from form data
        
        if (!req.file) {
            return res.status(400).json({
                error: 'No file uploaded. Please provide an audio file.'
            });
        }
        
        const fileData=await fileUpload(req.file);
        console.log(fileData);
                const song=await songModel.create({
            title: req.body.title,
            artist: req.body.artist,
            audio: fileData.url,
            mood: req.body.mood
        });
        
        res.status(201).json({
            message:'song created successfully',
            song: song
        });
    } catch (error) {
        console.error('Error uploading file:', error);
        res.status(500).json({
            error: 'Failed to upload file',
            message: error.message
        });
    }
});


router.get("/songs", async(req, res) => {
    try {
        const {mood} = req.query;
        
        if (!mood) {
            return res.status(400).json({
                error: 'Mood parameter is required'
            });
        }
        
        const songs = await songModel.find({
            mood: mood
        });
        
        res.status(200).json({
            message: 'songs fetched successfully',
            songs: songs
        });
    } catch (error) {
        console.error('Error fetching songs:', error);
        res.status(500).json({
            error: 'Failed to fetch songs',
            message: error.message
        });
    }
});

module.exports=router;