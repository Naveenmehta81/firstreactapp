import { useState } from 'react'
import Tours from './Tours.jsx'
import  data  from './data.jsx'

import './App.css'

function App() {
  
  const[tours , settours] =useState(data)

  // this logic is for remove toure in ui 

  function removetoure(id){
    const newTours = tours.filter(tour => tour.id !== id );
    settours(newTours);
  }
  

  // after i delete all tours then this logic work 
   if(tours.length === 0 ){
     return(
       <div className='refresh'>
           <h2>NO tour left </h2>
           <button className='btn-white' onClick={() => settours(data)}>Refresh</button>
       </div>
     )}

  return (
     
    <div className='App'> 
      
      <Tours tours={tours} removetoure = {removetoure}></Tours>
    </div>


  )
}

export default App;
