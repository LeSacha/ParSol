import { Button, Card, Modal, TextInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getAddress, getCarpoolingAds } from "../../services/api/carpooling";
import { queryClient } from "../../main";
import { Filter } from "./types";
import { SubmitHandler, useForm } from "react-hook-form";
import { HiOutlineExclamationCircle } from "react-icons/hi";

export default function CarpoolingListPage() {
    const navigate = useNavigate();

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
        Stocker les adresses selectionnées : selectedAddress
        Afficher ou non la liste déroulante : selectStatus 
    */
    const [selectedAddress, setSelectedAddress] = useState<string>("");
    const [selectStatus, setSelectStatus] = useState<boolean>(false);

    const [selectedAddress2, setSelectedAddress2] = useState<string>("");
    const [selectStatus2, setSelectStatus2] = useState<boolean>(false);

    /* 
        Initialisation des fonctions pour la recherche d'adresse 
        handleAddressSelect : stock l'adresse selectionnée et 
        cache la liste déroulante. 
        handleAddressChange : modifie la clef q du filtre 
        addressFilterX et affiche la liste déroulante. 
    */
    const handleAddressSelect = (address: string) => {
        setSelectedAddress(address);
        setSelectStatus(true);
    };
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setAddressFilter({
            ...addressFilter,
            q: inputValue,
        });
        setSelectStatus(false);
    };

    const handleAddressSelect2 = (address: string) => {
        setSelectedAddress2(address);
        setSelectStatus2(true);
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
                <Card className="">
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
                                            selectStatus
                                                ? selectedAddress
                                                : addressFilter.q
                                        }
                                    />
                                    {isSuccessAddress &&
                                        dataAddress &&
                                        !selectStatus && (
                                            <div className="absolute z-10 bg-slate-50">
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
                                        placeholder="Arrivée"
                                        onChange={(e) =>
                                            handleAddressChange2(e)
                                        }
                                        value={
                                            selectStatus2
                                                ? selectedAddress2
                                                : addressFilter2.q
                                        }
                                    />
                                    {isSuccessAddress2 &&
                                        dataAddress2 &&
                                        !selectStatus2 && (
                                            <div className="absolute z-10 bg-slate-50">
                                                {dataAddress2.features.map(
                                                    (
                                                        feature,
                                                        index: number
                                                    ) => (
                                                        <div
                                                            className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                                                            key={index}
                                                            onClick={() =>
                                                                handleAddressSelect2(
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
                                        {ad.userId ==
                                            "d605f973-ecb4-466d-ae3e-47fdbeb57f5e" && (
                                            <>
                                                <Button
                                                    onClick={() =>
                                                        goToModifyCarpoolingAd(
                                                            ad.id
                                                        )
                                                    }
                                                    className="px-4"
                                                    size={"xl"}
                                                >
                                                    {" "}
                                                    Modifier
                                                </Button>
                                                <Button
                                                    onClick={() =>
                                                        setOpenModal(true)
                                                    }
                                                    className="px-4"
                                                    size={"xl"}
                                                >
                                                    {" "}
                                                    Supprimer
                                                </Button>
                                                <Modal
                                                    show={openModal}
                                                    size="md"
                                                    onClose={() =>
                                                        setOpenModal(false)
                                                    }
                                                    popup
                                                >
                                                    <Modal.Header />
                                                    <Modal.Body>
                                                        <div className="text-center">
                                                            <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                                                            <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                                                Supprimer
                                                                l'annonce, Êtes
                                                                vous sure?
                                                            </h3>
                                                            <div className="flex justify-center gap-4">
                                                                <Button
                                                                    color="failure"
                                                                    onClick={() =>
                                                                        setOpenModal(
                                                                            false
                                                                        )
                                                                    }
                                                                >
                                                                    {
                                                                        "Yes, I'm sure"
                                                                    }
                                                                </Button>
                                                                <Button
                                                                    color="gray"
                                                                    onClick={() =>
                                                                        setOpenModal(
                                                                            false
                                                                        )
                                                                    }
                                                                >
                                                                    No, cancel
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </Modal.Body>
                                                </Modal>
                                            </>
                                        )}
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
