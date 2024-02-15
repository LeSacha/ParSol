import { Button, Card, Label, TextInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fakerCarpooling } from "./fakerCarpooling";


export default function CarpoolingListPage() {
  const navigate = useNavigate();

  const [isButtonActive, setIsButtonActive] = useState(false);

  const toggleButton = () => {
    setIsButtonActive(!isButtonActive);
  };
  
  console.log(fakerCarpooling)

  return (
    <div className="flex flex-col items-center mt-8">
      <div className="flex flex-col">
        <Button>+ Publier une nouvelle annonce</Button>
        <div className="mt-8">
          <div className="flex max-w-md flex-col gap-4">
            <div>
              <TextInput id="departure" type="text" sizing="sm" placeholder="Départ" />
            </div>
            <div>
              <TextInput id="arrival" type="text" sizing="sm" placeholder="Destination" />              
            </div>
            <div className="flex gap-4 justify-between">
              <TextInput id="date" type="date" sizing="sm" placeholder="Date" /> 
              <TextInput id="time" type="time" sizing="sm" placeholder="Heure de départ" /> 
            </div>
            <Button
              className="m-auto w-48"
              onClick={toggleButton}
              color={isButtonActive ? "success" : "gray"}
            >
              Afficher mes annonces
            </Button>
          </div>          
          <Button className="m-auto w-64 mt-4" color="blue">Rechercher </Button>
        </div>
      </div>

      <div className="flex-grow p-4">
        <div className="bg-white p-4 shadow rounded-lg">
          <div className="mb-4 font-bold text-xl">
            Ceci pourrait vous intéresser
          </div>
          {/* Cards */}
          {[...Array(4)].map((_, index) => (
            <Card key={index} onClick={()=>navigate("/carpooling/details")} className="max-w-sm overflow-auto">
              <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                Noteworthy technology acquisitions 2021
              </h5>
              <p className="font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021
                so far, in reverse chronological order.
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
