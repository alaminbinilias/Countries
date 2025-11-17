
import { use } from "react"

import Country from "../Country/Country";
import './countries.css'
 export default function Countries({Data}){

    const AllData=use(Data);
    const AllCountries=AllData.countries;
    //console.log(AllCountries)
    return(
        <div className='card'>
            {
                AllCountries.map(country=><Country country={country}></Country>)
            }
        </div>
    )
}