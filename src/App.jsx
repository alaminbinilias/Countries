//import Section
import { Suspense } from 'react';
import './App.css'
import Countries from './components/countries/Countries'

//For data using API

const dataPromise=async()=>{
  const FetchPromise= await fetch('https://openapi.programming-hero.com/api/all');
  return FetchPromise.json();
}


//console.log(dataPromise());



function App() {
  const Data=dataPromise();
  return (
    <>
      <h1 className='hding'>Explore All Countries</h1>
      <Suspense fallback={<p>Loading Data...</p>}>
        <Countries Data={Data}></Countries>
      </Suspense>
    </>
  )
}

export default App
