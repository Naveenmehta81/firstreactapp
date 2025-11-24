import { useState } from 'react'
import Tours from './Tours.js'
import  data  from './data.js'

import './App.css'

function App() {
  
  const[tours , settours] =useState(data)

  function removetoure(id){
    const newTours = tours.filter(tour => tour.id !== id );
    settours(newTours);
  }

  return (
     
    <div>
      <h2>Plan with Me </h2>
      <Tours tours={tours} removetoure = {removetoure}></Tours>
    </div>


  )
}

export default App;
