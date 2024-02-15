import { Button, Card, TextInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { fakerCarpooling } from "./fakerCarpooling";
import { useQuery } from "react-query";
import { getCarpoolingAds } from "../../services/api/carpooling";

export default function CarpoolingListPage() {
    const navigate = useNavigate();

    //Gestion du bouton "Afficher mes annonces"
    const [isButtonActive, setIsButtonActive] = useState(false);
    const toggleButton = () => {
        setIsButtonActive(!isButtonActive);
    };

    const { data, isSuccess } = useQuery({
        queryKey: ["carpooling"],
        queryFn: () => getCarpoolingAds(),
    });

    console.log(data);

    return (
        <div className="flex flex-col items-center mt-8">
            <div className="flex flex-col">
                <Button>+ Publier une nouvelle annonce</Button>
                <div className="mt-8">
                    <div className="flex max-w-md flex-col gap-4">
                        <div>
                            <TextInput
                                id="departure"
                                type="text"
                                sizing="sm"
                                placeholder="Départ"
                            />
                        </div>
                        <div>
                            <TextInput
                                id="arrival"
                                type="text"
                                sizing="sm"
                                placeholder="Destination"
                            />
                        </div>
                        <div className="flex gap-4 justify-between">
                            <TextInput
                                id="date"
                                type="date"
                                sizing="sm"
                                placeholder="Date"
                            />
                            <TextInput
                                id="time"
                                type="time"
                                sizing="sm"
                                placeholder="Heure de départ"
                            />
                        </div>
                        <Button
                            className="m-auto w-48"
                            onClick={toggleButton}
                            color={isButtonActive ? "success" : "gray"}
                        >
                            Afficher mes annonces
                        </Button>
                    </div>
                    <Button className="m-auto w-64 mt-4" color="blue">
                        Rechercher{" "}
                    </Button>
                </div>
            </div>

            <div className="flex-grow p-4">
                <div className="bg-white p-4 shadow rounded-lg">
                    <div className="mb-4 font-bold text-xl w-full bg-blue-950 p-2 text-center text-white">
                        Ceci pourrait vous intéresser
                    </div>
                    {/* {data?.datas.map((data, index) => (
                        <Card
                            key={index}
                            onClick={() => navigate("/carpooling/:id")}
                            className="max-w-sm overflow-auto"
                        >
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                Noteworthy technology acquisitions 2021
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Here are the biggest enterprise technology
                                acquisitions of 2021 so far, in reverse
                                chronological order.
                            </p>
                        </Card>
                    ))} */}
                    {data?.datas.map((ad, index) => (
                        <Card key={index}>
                            <div className="flex flex-col p-4">
                                <div className="flex justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">
                                            Heure de départ
                                        </span>
                                        <span className="text-lg font-semibold">
                                            {ad.info &&
                                                ad.info.departure_time && (
                                                    <span className="text-lg font-semibold">
                                                        {new Date(
                                                            ad.info.departure_time
                                                        ).toLocaleTimeString()}
                                                    </span>
                                                )}
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">
                                            Places
                                        </span>
                                        <span className="text-lg font-semibold">
                                            {ad.info.space_available}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex justify-between mt-4">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">
                                            Départ
                                        </span>
                                        <span className="text-lg font-semibold">
                                            {ad.info.place_departure}
                                        </span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium">
                                            Arrivée
                                        </span>
                                        <span className="text-lg font-semibold">
                                            {ad.info.place_arrival}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <span className="text-sm font-medium">
                                        Description
                                    </span>
                                    <p className="text-base">
                                        {ad.description}
                                    </p>
                                </div>

                                <div className="flex items-center mt-4">
                                    <img
                                        src={ad.picture}
                                        alt="Avatar"
                                        className="h-10 w-10 rounded-full"
                                    />
                                    <div className="flex flex-col ml-4">
                                        <span className="text-lg font-semibold">
                                            {ad.userName}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
