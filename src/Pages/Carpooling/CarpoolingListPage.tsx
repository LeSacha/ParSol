import { Button, Card, TextInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCarpoolingAds } from "../../services/api/carpooling";
import { queryClient } from "../../main";

export default function CarpoolingListPage() {
    // window.scroll({
    //     top: 100,
    //     left: 100,
    //     behavior: "smooth",
    //   });
    
    const navigate = useNavigate();
    queryClient.cancelQueries({ queryKey: ["carpooling"] });
    //Gestion du bouton "Afficher mes annonces"
    const [isButtonActive, setIsButtonActive] = useState(false);
    const toggleButton = () => {
        setIsButtonActive(!isButtonActive);
    };

    const { data, isSuccess } = useQuery({
        queryKey: ["carpooling"],
        queryFn: () => getCarpoolingAds(),
    });

    function goToDetails(id: string) {
        queryClient.cancelQueries({ queryKey: ["carpooling", `id:${id}`] });
        navigate(`/carpooling/details/${id}`);
    }

    function goToNewCarpoolingAd() {
        navigate(`/carpooling/new`);
    }

    function goToModifyCarpoolingAd(id: string) {
        navigate(`/carpooling/modify/${id}`);
    }
    

    return (
        <div className="flex flex-col items-center mt-8">
            <div className="flex flex-col">
                <Button onClick={()=>goToNewCarpoolingAd()}>+ Publier une nouvelle annonce</Button>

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
                <div className="flex flex-col gap-4 bg-white p-4 shadow rounded-lg">
                    <div className="font-bold text-xl w-full bg-blue-950 p-2 text-center text-white"> {/*COULEURS A MODIF */}
                        Ceci pourrait vous intéresser
                    </div>
                    {data?.datas.map((ad, index) => (
                        <Card className="overflow-auto" key={index}>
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
                                                        {ad.info.departure_time.toLocaleTimeString()}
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
                                        <span className="text-sm font-medium text-end">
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

                                <div className="flex items-center mt-4 justify-between">
                                    <div className="flex gap-4 items-center">
                                        <img
                                            src={ad.picture}
                                            alt="Avatar"
                                            className="h-10 w-10 rounded-full"
                                        />
                                        <span className="text-lg font-semibold">
                                            {ad.userName}
                                        </span>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            onClick={() => goToDetails(ad.id)}
                                            className="px-4"
                                            size={"xl"}
                                        >
                                            {" "}
                                            Détails
                                        </Button>
                                        <Button
                                            onClick={() => goToModifyCarpoolingAd(ad.id)}
                                            className="px-4"
                                            size={"xl"}
                                        >
                                            {" "}
                                            Modifier
                                        </Button>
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
