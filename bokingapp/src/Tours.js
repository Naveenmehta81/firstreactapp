import Card from './Card';


function Tours({tours, removetoure}){
    return(
             <div>
                <div>
                <h1>Plan with Me </h1>
             </div>
             <div>
                {/* <Card></Card>
                <Card></Card>
                <Card></Card>
                <Card></Card>
                <Card></Card> doing this we use map function  */}
                {
                  tours.map((tour) =>{
                   return (
                   <Card>
                    
                    {...tours} removetoure={removetoure}</Card>
                  })
                }
             </div>
             </div>
             
        
   );
}
 
export default Tours;