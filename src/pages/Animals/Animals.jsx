import Navbar from "../../components/Navbar/Navbar";
import AnimalCard from "../../components/AnimalCard/AnimalCard"
import { useState } from "react";

export default function Animals() {

  const [animals, setAnimals] = useState([])

  fetch('http://localhost:3000/pets')
  .then(response => response.json())
  .then(data => {
    setAnimals(data)
  })

  return (
    <>
        <Navbar />
        <div className="row d-flex justify-content-center">
          {animals.map((item) => {
            return <AnimalCard imageUrl={item.imageUrl} name={item.name} description={item.description} alt={item.alt}/>
          })}
        </div>
    </>
  )
}
