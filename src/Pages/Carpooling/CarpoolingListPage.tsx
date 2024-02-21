import { Button, Card, TextInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAddress, getCarpoolingAds } from "../../services/api/carpooling";
import { queryClient } from "../../main";
import { Filter } from "./types";
import { SubmitHandler, useForm } from "react-hook-form";

export default function CarpoolingListPage() {
    const navigate = useNavigate();

    // Reload ads each time user navigate to "/carpooling"
    queryClient.cancelQueries({ queryKey: ["carpooling"] });

    // Managing the "Show my ads" button
    const [isButtonActive, setIsButtonActive] = useState(false);
    const toggleButton = () => {
        setIsButtonActive(!isButtonActive);
        setFilter({ ...filter, userAds: !isButtonActive });
    };

    //Init ads filter
    const [filter, setFilter] = useState<Filter>({
        userAds: isButtonActive,
        place_departure: undefined,
        place_arrival: undefined,
        departure_time: undefined,
    });

    /* Init date and time input : 
       data & time are combined in a unique var "combinedDateTime"
       in the submit function of  the Form() */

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
    //console.log("date:", date, "", "time:", time);

    // Init useQuery for ads list display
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
    // --------------------------------------------------------------
    // Address management
    const [addressFilter, setAddressFilter] = useState({
        q: "",
        limit: 8,
    });

    const [selectedAddress, setSelectedAddress] = useState<string>("");
    const [selectedStatus, setSelectedStatus] = useState<boolean>(false);
    const { data: dataAddress, isSuccess: isSuccessAddress } = useQuery({
        queryKey: ["adresse", `q:${addressFilter.q}`],
        queryFn: () => getAddress(addressFilter),
        enabled: addressFilter.q.length > 3,
    });

    const handleAddressSelect = (address: string) => {
        setSelectedAddress(address);
        setSelectedStatus(true);
    };
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setAddressFilter({
            ...addressFilter,
            q: inputValue,
        });
        setSelectedStatus(false);
    };
    //console.log("selectedAddress", selectedAddress);

    // --------------------------------------------------------------

    // Navigation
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
        // formState: { errors }, // validateur à ajouter
    } = useForm<Filter>();
    const onSubmit: SubmitHandler<Filter> = (data) => {
        const filterTemp: Filter = data;
        const combinedDateTime = new Date(`${date}T${time}`);
        setFilter({ ...filterTemp, departure_time: combinedDateTime });
        console.log(filter);
    };

    return (
        <div className="flex flex-col items-center mt-8 ">
            <div className="flex flex-col gap-2 min-w-1/2 ">
                <Button onClick={() => goToNewCarpoolingAd()}>
                    + Publier une nouvelle annoncee
                </Button>
                <Card className="" >
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="mt-8">
                            <div className="flex flex-col gap-4">
                                <div>
                                    <TextInput
                                        id="departure"
                                        type="text"
                                        sizing="sm"
                                        placeholder="Départ"
                                        onChange={(e) => handleAddressChange(e)}
                                        value={
                                            selectedStatus
                                                ? selectedAddress
                                                : addressFilter.q
                                        }
                                    />
                                    {isSuccessAddress &&
                                        dataAddress &&
                                        !selectedStatus && (
                                            <div>
                                                {dataAddress.features.map(
                                                    (
                                                        feature,
                                                        index: number
                                                    ) => (
                                                        <div
                                                            className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                                                            key={index}
                                                            onClick={() =>
                                                                handleAddressSelect(
                                                                    feature
                                                                        .properties
                                                                        .label
                                                                )
                                                            }
                                                        >
                                                            {
                                                                feature
                                                                    .properties
                                                                    .label
                                                            }
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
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
                            <a href={`#${ad.id}`} />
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
