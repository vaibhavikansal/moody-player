import React, { useState } from 'react'
import './Songs.css'
const MoodSongs = ({Songs}) => {
    
  return (
   <div className='mood-songs'>
    <h2>Recommended Songs</h2>
    <ul>
        {Songs.map((song,index)=>(
            <li key={index} className='song'>
                <div className="title">
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                </div>
                <div className="play-pause-button">
                    <audio src={song.audio} controls></audio>
                    
                </div>
            </li>
        ))}
    </ul>
   </div>
  )
}

export default MoodSongs