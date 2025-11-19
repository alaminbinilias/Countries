
import { useState } from 'react'
import './country.css'
export default function Country(country){
    //console.log(country.country.flags.flags.alt);
    let[Visited,SetVisited]=useState(false);

    if(Visited===false){
        Visited=true;
        SetVisited(Visited);
    }
    else{
        Visited=false;
        SetVisited(Visited);
    }


    return(
        <div className='specificFlags'>
            <img style={{width:'100%'}} src={country.country.flags.flags.png} alt={country.country.flags.flags.alt} />
            <p>CountryName: {country.country.name.common}</p>
            {/* <button>{Visited===false ? "Visited" : "Not Visited"}</button> */}
        </div>
    )
}