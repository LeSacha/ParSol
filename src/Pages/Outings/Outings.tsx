import { Button, Card, Datepicker, Label, Select } from "flowbite-react";
import { useState } from "react";
import { HiPlus } from "react-icons/hi";
import { fakerOutings } from "./fakerOutings";
import { getOutings } from "../../services/api/outings";
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom";


export default function Outings() {



    const [buttonStatus, setButtonStatus] = useState(false);

    const handleClick = () => {
        setButtonStatus(!buttonStatus)
    }

    console.log(fakerOutings);

    //const [outingsList, setOutingsList] = useState<any>([]);

   /* useEffect(() => {
        async function loadOutings() {
            const outings = await getOutings();
            setOutingsList(outings);
        }

        loadOutings();
    }, []);*/

    const { data, isSuccess } = useQuery({
        queryKey: ["outings"],
        queryFn: () => getOutings(),
    });
    console.log(isSuccess);
    console.log(data);
    
    
    const navigate = useNavigate();
    function handleDetailClick(id: string) {     
        navigate(`/outings/${id}`);
    }
    
    function handleAddClick() {     
        navigate(`/outings/add`);
    }

    return (
        <>
            <div className="mt-2 flex justify-between ml-2 mr-2">

                <Button onClick={handleClick} color={buttonStatus ? "blue" : "failure"}>Mes sorties</Button>

                <Button onClick={handleAddClick}> <HiPlus /> Ajouter</Button>
            </div>

            <div className="flex justify-around">
                <div className="md:flex flex-wrap justify-around gap-1">
                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="date" value="" />
                        </div>
                        <Datepicker
                            weekStart={1}
                        />
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="price" value="" />
                        </div>
                        <Select id="price" required>
                            <option>Prix</option>
                            <option>Gratuit</option>
                            <option>Payant</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="localisation" value="" />
                        </div>
                        <Select id="localisation" required>
                            <option>Lieu de la sortie</option>
                            <option>Autour de moi</option>
                            <option>Mon établissement</option>
                            <option>Ma ville</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="school" value="" />
                        </div>
                        <Select id="school" required>
                            <option>Niveau scolaire</option>
                            <option>Primaire</option>
                            <option>Collège</option>
                        </Select>
                    </div>
                </div>
            </div>


            <div className="flex justify-center mt-2">
                <Button color="success" pill>Appliquer</Button>
            </div>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                {data?.map((outing: any, index: number) => (
                    <div key={index} className="">
                        <Card imgSrc={outing.picture} horizontal className="">
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {outing.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.description.length > 100 ? outing.description.substring(0, 100) + "..." : outing.description}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {outing.info.price}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.city} commence a : {outing.info.start_time}h, fini a : {outing.info.end_time}h 
                            </p>
                           <Button onClick={() => handleDetailClick(outing.id)}>Détails</Button>
                        </Card>
                    </div>
                ))}
            </div>
        </>
    )
}

