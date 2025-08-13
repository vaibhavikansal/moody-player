import { useState } from 'react'
import FaceExpression from './components/FacialExpression'
import './App.css'
import MoodSongs from './components/Songs'


function App() {
  const[Songs,setSongs]=useState([
     {
        title:"testtitle1",
        artist:"testartist",
        url:"test_url"
     },
     {
        title:"testtitle2",
        artist:"testartist",
        url:"test_url"
     },
     {
        title:"testtitle3",
        artist:"testartist",
        url:"test_url"
     },

    ]);

  return (
    <>
     <FaceExpression setSongs={setSongs}/>
        <MoodSongs Songs={Songs}/>
    </>
  )
}

export default App
