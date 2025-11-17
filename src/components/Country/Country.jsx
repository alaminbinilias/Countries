
import './country.css'
export default function Country(country){
    //console.log(country.country.flags.flags.alt);
    return(
        <div className='specificFlags'>
            <img src={country.country.flags.flags.png} alt={country.country.flags.flags.alt} />
            <p>CountryName: {country.country.name.common}</p>
        </div>
    )
}