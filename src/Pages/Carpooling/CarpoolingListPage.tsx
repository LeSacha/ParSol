import { Button, Card, Modal, TextInput } from "flowbite-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAddress, getCarpoolingAds } from "../../services/api/carpooling";
import { queryClient } from "../../main";
import { CarpoolingWithDates, Filter, FormFilter } from "./types";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { UserContext } from "../../contexts/userContext";

export default function CarpoolingListPage() {
    const navigate = useNavigate();
    const me = useContext(UserContext)

    //Modal init
    const [openModal, setOpenModal] = useState(false);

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
    });

    // Init useQuery for ads list display
    const { data, isSuccess } = useQuery({
        queryKey: [
            "carpooling",
            `userAds:${filter.userAds}`,
            `place_departure:${filter.place_departure?.name}`,
            `place_arrival:${filter.place_arrival?.name}`,
            `departure_time:${filter.departure_time}`,
        ],
        queryFn: () => getCarpoolingAds(filter),
    });
    const ad: CarpoolingWithDates[] = data?.data;

    // --------------------------------------------------------------
    // Address management
    // --------------------------------------------------------------
    // Initialisation des filtres pour la recherche d'adresse

    const [addressFilter, setAddressFilter] = useState({
        q: "",
        limit: 5,
    });
    const [addressFilter2, setAddressFilter2] = useState({
        q: "",
        limit: 5,
    });

    /* 
        Initialisation des variables d'état permettant de : 
        Afficher ou non la liste déroulante : selectStatus 
        Stocker les valeurs de longitude et latitude de chaque adresse 
    */

    const [selectStatus, setSelectStatus] = useState<boolean>(false);
    const [selectStatus2, setSelectStatus2] = useState<boolean>(false);

    const [coordinates1, setCoordinates1] = useState([0, 0]);
    const [coordinates2, setCoordinates2] = useState([0, 0]);

    /* 
        Initialisation des fonctions pour la recherche d'adresse 
        handleAddressSelect : stock l'adresse selectionnée et 
        cache la liste déroulante. 
        handleAddressChange : modifie la clef q du filtre 
        addressFilterX et affiche la liste déroulante. 
    */
    const handleAddressSelect = (address: string, coordinates: number[]) => {
        setSelectStatus(true);
        setValue("place_departure", `${address}`);
        setCoordinates1(coordinates);
    };
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setAddressFilter({
            ...addressFilter,
            q: inputValue,
        });
        setSelectStatus(false);
    };

    const handleAddressSelect2 = (address: string, coordinates: number[]) => {
        setSelectStatus2(true);
        setValue("place_arrival", `${address}`);
        setCoordinates2(coordinates);
    };
    const handleAddressChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setAddressFilter2({
            ...addressFilter2,
            q: inputValue,
        });
        setSelectStatus2(false);
    };

    const { data: dataAddress, isSuccess: isSuccessAddress } = useQuery({
        queryKey: ["adresse", `q:${addressFilter.q}`],
        queryFn: () => getAddress(addressFilter),
        enabled: addressFilter.q.length > 3,
    });

    const { data: dataAddress2, isSuccess: isSuccessAddress2 } = useQuery({
        queryKey: ["adresse", `q:${addressFilter2.q}`],
        queryFn: () => getAddress(addressFilter2),
        enabled: addressFilter2.q.length > 3,
    });

    // --------------------------------------------------------------

    // Navigation
    function goToDetails(id: number) {
        queryClient.cancelQueries({ queryKey: ["carpooling", `id:${id}`] });
        navigate(`/carpooling/details/${id}`);
    }

    function goToNewCarpoolingAd() {
        navigate(`/carpooling/new`);
    }

    function goToModifyCarpoolingAd(id: number) {
        navigate(`/carpooling/modify/${id}`);
    }

    //initialisation of react-hook-form
    const {
        register,
        handleSubmit,
        setValue,
        control,
        // formState: { errors }, // validateur à ajouter
    } = useForm({
        defaultValues: {
            date: "",
            time: "",
            place_departure: "",
            place_arrival: "",
            userAds: false,
        } as FormFilter,
    });

    const defaultDate = new Date("1999-04-19T08:00:00").toISOString().slice(0, 10)
    const defaultTime = "00:00";

    const onSubmit: SubmitHandler<FormFilter> = (data) => {
        if (!data.date) {
            data.date = defaultDate;
        }
        if (!data.time) {
            data.time = defaultTime;
        }
        const combinedDateTime = new Date(`${data.date}T${data.time}`);
        setFilter({
            ...filter,
            place_departure: {
                name: data.place_departure,
                longitude: coordinates1[0],
                latitude: coordinates1[1],
            },
            place_arrival: {
                name: data.place_arrival,
                longitude: coordinates2[0],
                latitude: coordinates2[1],
            },
            departure_time: combinedDateTime,
        });
        console.log("filter", filter);
    };

    return (
        <div className="flex flex-col items-center mt-8">
            <div className="flex flex-col md:w-1/2 gap-y-2">
                <Button
                    gradientMonochrome="info"
                    onClick={() => goToNewCarpoolingAd()}
                >
                    + Publier une nouvelle annoncee
                </Button>
                <Card className="mb-4">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div>
                            <div className="flex flex-col gap-4">
                                <div>
                                    <Controller
                                        control={control}
                                        name="place_departure"
                                        render={({
                                            field: { onChange, value },
                                        }) => (
                                            <TextInput
                                                className="mt-2"
                                                type="text"
                                                sizing="sm"
                                                placeholder="Départ"
                                                onChange={(e) => {
                                                    onChange(e);
                                                    handleAddressChange(e);
                                                }}
                                                value={value}
                                            />
                                        )}
                                    />
                                    {isSuccessAddress &&
                                        dataAddress &&
                                        !selectStatus && (
                                            <div className="absolute z-10 bg-slate-50">
                                                {dataAddress.features.map(
                                                    (
                                                        feature: any,
                                                        index: number
                                                    ) => (
                                                        <div
                                                            className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                                                            key={index}
                                                            onClick={() =>
                                                                handleAddressSelect(
                                                                    feature
                                                                        .properties
                                                                        .label,
                                                                    feature
                                                                        .geometry
                                                                        .coordinates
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
                                    <Controller
                                        control={control}
                                        name="place_arrival"
                                        render={({
                                            field: { onChange, value },
                                        }) => (
                                            <TextInput
                                                className="mt-2"
                                                type="text"
                                                sizing="sm"
                                                placeholder="Arrivée"
                                                onChange={(e) => {
                                                    onChange(e);
                                                    handleAddressChange2(e);
                                                }}
                                                value={value}
                                            />
                                        )}
                                    />
                                    {isSuccessAddress2 &&
                                        dataAddress2 &&
                                        !selectStatus2 && (
                                            <div className="absolute z-10 bg-slate-50">
                                                {dataAddress2.features.map(
                                                    (
                                                        feature: any,
                                                        index: number
                                                    ) => (
                                                        <div
                                                            className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                                                            key={index}
                                                            onClick={() =>
                                                                handleAddressSelect2(
                                                                    feature
                                                                        .properties
                                                                        .label,
                                                                    feature
                                                                        .geometry
                                                                        .coordinates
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
                                <div className="flex gap-4 justify-between">
                                    <TextInput
                                        className="w-full"
                                        id="date"
                                        type="date"
                                        sizing="sm"
                                        placeholder="Date"
                                        {...register("date")}
                                    />
                                    <TextInput
                                        className="w-full"
                                        id="time"
                                        type="time"
                                        sizing="sm"
                                        placeholder="Heure de départ"
                                        {...register("time")}
                                    />
                                </div>
                                <Button
                                    onClick={toggleButton}
                                    color={isButtonActive ? "success" : "gray"}
                                >
                                    Afficher mes annonces
                                </Button>
                                <Button type="submit" gradientMonochrome="info">
                                    Rechercher
                                </Button>
                            </div>
                        </div>
                    </form>
                </Card>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
                {isSuccess &&
                    data &&
                    ad.map((ad, index) => (
                        <Card key={index} className="w-full">
                            <div className="flex justify-between items-center">
                                <div className="flex gap-4 items-center">
                                    <img
                                        src={ad.info_ad.picture}
                                        alt="Avatar"
                                        className="h-10 w-10 rounded-full"
                                    />
                                    <span className="text-lg font-semibold">
                                        {/* {ad.userName} USERNAME A AJOUTER*/}
                                        {`username${ad.infoAdId}`}
                                    </span>
                                </div>
                                <span className="text-lg font-semibold">
                                    {ad && ad.departure_time && (
                                        <span className="text-lg font-semibold">
                                            {ad.departure_time.toLocaleDateString()}
                                        </span>
                                    )}
                                </span>
                                <div>
                                    <span className="text-lg font-semibold">
                                        {ad.space_available}
                                    </span>
                                    {(ad.space_available == 1 ||
                                        ad.space_available == 0) && (
                                        <span className="text-sm font-medium ml-2">
                                            Place
                                        </span>
                                    )}
                                    {!(
                                        ad.space_available === 1 ||
                                        ad.space_available === 0
                                    ) && (
                                        <span className="text-sm font-medium ml-2">
                                            Places
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-between mt-4">
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">
                                        Départ
                                    </span>
                                    <span className="text-lg font-semibold">
                                        {ad.departure_place}
                                    </span>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-end">
                                        Arrivée
                                    </span>
                                    <span className="text-lg font-semibold">
                                        {ad.arrival_place}
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-lg font-semibold">
                                    {ad && ad.departure_time && (
                                        <span className="text-lg font-semibold">
                                            {ad.departure_time.toLocaleTimeString(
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
                                <span className="text-lg font-semibold">
                                    {ad && ad.arrival_time && (
                                        <span className="text-lg font-semibold">
                                            {ad.arrival_time.toLocaleTimeString(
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
                            <Button
                                onClick={() => goToDetails(ad.id)}
                                gradientMonochrome="info"
                            >
                                Détails
                            </Button>
                            {me && me.id===ad.info_ad.userId && (
                                <>
                                    <Button
                                        onClick={() =>
                                            goToModifyCarpoolingAd(ad.id)
                                        }
                                        gradientMonochrome="info"
                                    >
                                        {" "}
                                        Modifier
                                    </Button>
                                </>
                            )}
                        </Card>
                    ))}
            </div>
        </div>
    );
}
