import {  useState } from "react";

function Card({id,image,info,price,name, removetoure}){
    const[readmore, setreadmore] = useState(false);
    const description = `${info.substring(0,200)}....`

    function readmorehandler(){
        setreadmore(!readmore);
    }

    return(
        <div className="card">
            <img src={image} className="image"></img>
            <div className="tour-info">
                 <div>
                <h4 className="toure-price">{price}</h4>
                <h4 className="toure-name">{name}</h4>
            </div>
            <div className="description">
                {description}
            <span className="read-more" onClick={readmorehandler}>  // switch logic 
                {readmore ? `show less` : `read-more`}
            </span>  
 
               </div>
            </div>
           
         <button  className="btn-red"    onClick={()=> removetoure(id)}>Not interested</button>
        </div>
    )
}

export default Card;