import { Button, Card, TextInput, TextInputProps } from "flowbite-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCarpoolingAds } from "../../services/api/carpooling";
import { queryClient } from "../../main";
import { Filter } from "./types";
import { SubmitHandler, useForm } from "react-hook-form";

export default function CarpoolingListPage() {
    // window.scroll({
    //     top: 100,
    //     left: 100,
    //     behavior: "smooth",
    //   });
    const navigate = useNavigate();

    // Reload ads each time user navigate to "/carpooling"
    queryClient.cancelQueries({ queryKey: ["carpooling"] });

    // Managing the "Show my ads" button
    const [isButtonActive, setIsButtonActive] = useState(false);
    const toggleButton = () => {
        setIsButtonActive(!isButtonActive);
        setFilter({ ...filter, userAds: !isButtonActive });
    };

    //Init filter
    const [filter, setFilter] = useState<Filter>({
        userAds: isButtonActive,
        place_departure: undefined,
        place_arrival: undefined,
        departure_time: undefined,
    });

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const handleDateChange = (
        e:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLSelectElement>
    ) => {
        setDate(e.target.value);
    };
    const handleTimeChange = (
        e:
            | React.ChangeEvent<HTMLInputElement>
            | React.ChangeEvent<HTMLSelectElement>
    ) => {
        setTime(e.target.value);
    };

    console.log("date:", date, "", "time:", time);
    //Init useQuery
    const { data, isSuccess } = useQuery({
        queryKey: [
            "carpooling",
            `userAds:${filter.userAds}`,
            `place_departure:${filter.place_departure}`,
            `place_arrival:${filter.place_arrival}`,
            `departure_time:${filter.departure_time}`,
        ],
        queryFn: () => getCarpoolingAds(filter),
    });

    // const { data:dataAdress, isSuccess:isSuccessAdress } = useQuery({
    //     queryKey: [
    //         "carpooling",
    //         `userAds:${filter.userAds}`,
    //         `place_departure:${filter.place_departure}`,
    //         `place_arrival:${filter.place_arrival}`,
    //         `departure_time:${filter.departure_time}`,
    //     ],
    //     queryFn: () => getCarpoolingAds(filter),
    // });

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

    //initialisation de gestionaire de form bien que peu utile ici 
    const {
        register,
        handleSubmit,
        formState: { errors }, //à ajouter, gestionnaire d'erreurs 
    } = useForm<Filter>();
    const onSubmit: SubmitHandler<Filter> = (data) => {
    const filterTemp:Filter = data; 
    const combinedDateTime = new Date(`${date}T${time}`);
    setFilter({...filterTemp, departure_time:combinedDateTime} )
    console.log(filter)}

    return (
        <div className="flex flex-col items-center mt-8">
            <div className="flex flex-col gap-2">
                <Button onClick={() => goToNewCarpoolingAd()}>
                    + Publier une nouvelle annoncee
                </Button>
                <Card>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mt-8">
                            <div className="flex max-w-md flex-col gap-4">
                                <div>
                                    <TextInput
                                        id="departure"
                                        type="text"
                                        sizing="sm"
                                        placeholder="Départ"
                                        {...register("place_departure")}
                                    />
                                </div>
                                <div>
                                    <TextInput
                                        id="arrival"
                                        type="text"
                                        sizing="sm"
                                        placeholder="Destination"
                                        {...register("place_arrival")}
                                    />
                                </div>
                                <div className="flex gap-4 justify-between">
                                    <TextInput
                                        onChange={(e) => handleDateChange(e)}
                                        id="date"
                                        type="date"
                                        sizing="sm"
                                        placeholder="Date"
                                    />
                                    <TextInput
                                        onChange={(e) => handleTimeChange(e)}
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
                            <Button
                                type="submit"
                                className="m-auto w-64 mt-4"
                                color="blue"
                            >
                                Rechercher
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>

            <div className="flex-grow p-4">
                <div className="flex flex-col gap-4 bg-white p-4 shadow rounded-lg">
                    <div className="font-bold text-xl w-full min-w-full bg-blue-950 p-2 text-center text-white">
                        {/*COULEURS A MODIF */}
                        Ceci pourrait vous intéresser
                    </div>
                    {data?.datas.map((ad, index) => (
                        <Card className="overflow-auto" key={index}>
                          <a href={`#${ad.id}`}/>
                            <div className="flex flex-col p-4">
                                <div className="flex justify-between">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium mr-2">
                                                Date de départ
                                            </span>
                                            <span className="text-lg font-semibold">
                                                {ad.info &&
                                                    ad.info.departure_time && (
                                                        <span className="text-lg font-semibold">
                                                            {ad.info.departure_time.toLocaleDateString()}
                                                        </span>
                                                    )}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <span className="text-sm font-medium mr-2">
                                                Heure de départ
                                            </span>
                                            <span className="text-lg font-semibold">
                                                {ad.info &&
                                                    ad.info.departure_time && (
                                                        <span className="text-lg font-semibold">
                                                            {ad.info.departure_time.toLocaleTimeString(
                                                                undefined,
                                                                {
                                                                    hour: "2-digit",
                                                                    minute: "2-digit",
                                                                    second: undefined,
                                                                }
                                                            )}
                                                        </span>
                                                    )}
                                            </span>
                                        </div>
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
                                            onClick={() =>
                                                goToModifyCarpoolingAd(ad.id)
                                            }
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
