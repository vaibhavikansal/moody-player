import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import './facialExpression.css';
import axios from 'axios'

export default function FaceExpression({setSongs}) {
  const videoRef = useRef();
  const [videoReady, setVideoReady] = useState(false);

  // Load face-api models
  const loadModels = async () => {
    try {
      const MODEL_URL = '/models';
      
      // Load models sequentially to avoid conflicts
      console.log('Loading TinyFaceDetector...');
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      console.log('TinyFaceDetector loaded');
      
      console.log('Loading FaceExpressionNet...');
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      console.log('FaceExpressionNet loaded');
      
      console.log('All models loaded successfully');
    } catch (error) {
      console.error('Error loading models:', error);
    }
  };

  // Start webcam
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
        
        // Wait for video to be ready before allowing detection
        videoRef.current.onloadedmetadata = () => {
          console.log('Video is ready for detection');
          setVideoReady(true);
        };
        
        videoRef.current.onplay = () => {
          console.log('Video started playing');
        };
      })
      .catch((err) => {
        console.error("Error accessing webcam: ", err);
      });
  };

  // Detect facial expression
  const detectMood = async () => {
    try {
      // Check if video is ready
      if (!videoRef.current || !videoRef.current.videoWidth || !videoRef.current.videoHeight) {
        console.log('Video not ready yet, waiting...');
        return;
      }
      
      console.log('Starting face detection...');
      
      let expressionLabel = 'happy'; // Default fallback mood
      let detectionSuccess = false;
      
      try {
        // Try face detection first
        const detections = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions());
        console.log('Faces detected:', detections.length);
        
        if (detections.length > 0) {
          // Try to get expressions using the correct method
          try {
            const expressions = await faceapi.detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
              .withFaceExpressions();
            console.log('Expressions detected:', expressions);
            
            if (expressions && expressions.length > 0 && expressions[0].expressions) {
              let mostProbableExpression = 0;
              
              for (const expression of Object.keys(expressions[0].expressions)) {
                if (expressions[0].expressions[expression] > mostProbableExpression) {
                  mostProbableExpression = expressions[0].expressions[expression];
                  expressionLabel = expression;
                }
              }
              
              console.log('Most likely expression:', expressionLabel, mostProbableExpression.toFixed(2));
              detectionSuccess = true;
            }
          } catch (expressionError) {
            console.log('Expression detection failed, using default mood:', expressionError);
            // Continue with default mood
          }
        }
      } catch (detectionError) {
        console.error('Face detection failed:', detectionError);
        // Continue with default mood
      }
      
      // ALWAYS try to fetch songs, regardless of detection success
      try {
        console.log(`Fetching songs for mood: ${expressionLabel}`);
        const response = await axios.get(`http://localhost:3000/songs?mood=${expressionLabel}`);
        console.log('Songs fetched successfully:', response.data);
        setSongs(response.data.songs); // Note: response.data.songs based on your API structure
        
        if (!detectionSuccess) {
          console.log('Songs fetched using fallback mood since face detection failed');
        }
      } catch (apiError) {
        console.error('Error fetching songs:', apiError);
        
        // Try with a different mood if the first one fails
        try {
          console.log('Trying alternative mood: sad');
          const fallbackResponse = await axios.get('http://localhost:3000/songs?mood=sad');
          console.log('Fallback songs fetched:', fallbackResponse.data);
          setSongs(fallbackResponse.data.songs);
        } catch (fallbackError) {
          console.error('All song fetching attempts failed:', fallbackError);
        }
      }
      
    } catch (error) {
      console.error('Error in detectMood:', error);
      
      // Final fallback - try to fetch songs anyway
      try {
        console.log('Final fallback: fetching songs with default mood');
        const response = await axios.get('http://localhost:3000/songs?mood=happy');
        console.log('Final fallback songs fetched:', response.data);
        setSongs(response.data.songs);
      } catch (finalError) {
        console.error('All fallbacks failed:', finalError);
      }
    }
  };

  // On mount
  useEffect(() => {
    // Check WebGL support first
    const checkWebGLSupport = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (gl) {
          console.log('WebGL is supported');
          return true;
        } else {
          console.log('WebGL is not supported');
          return false;
        }
      } catch (e) {
        console.log('WebGL error:', e);
        return false;
      }
    };

    const webglSupported = checkWebGLSupport();
    console.log('WebGL support:', webglSupported);
    
    loadModels().then(() => {
      if (webglSupported) {
        startVideo();
      } else {
        console.log('Starting video with CPU backend');
        startVideo();
      }
    });
  }, []);

  return (
    <div className='mood-element'>
      <video
        ref={videoRef}
        autoPlay
        muted
       className='user-video-feed'
      />
      <button 
        onClick={detectMood} 
        disabled={!videoReady}
        className={!videoReady ? 'disabled' : ''}
      >
        {videoReady ? 'Detect Mood' : 'Loading Video...'}
      </button>
    </div>
  );
}
