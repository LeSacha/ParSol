import { useQuery } from "@tanstack/react-query";
import {
    Banner,
    Button,
    Card,
    Modal,
    TextInput,
    Textarea,
} from "flowbite-react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import {
    getAddress,
    getCarpoolingAdsById,
} from "../../services/api/carpooling";
import { CarpoolingInfoForm } from "./types";
import { useEffect, useState } from "react";
import { HiOutlineExclamationCircle } from "react-icons/hi";

export default function CarpoolingModifyPage() {
    const { id } = useParams();
    //Modal init
    const [openModal, setOpenModal] = useState(false);

    const { data, isSuccess } = useQuery({
        queryKey: ["carpooling", `id:${id}`],
        queryFn: () => getCarpoolingAdsById(id || ""),
    });

    const navigate = useNavigate();
    //à ajouter: validateur
    const { register, handleSubmit, setValue, control } = useForm({
        defaultValues: {
            date: "",
            departure_time: "",
            arrival_time: "",
            place_arrival: "",
            place_departure: "",
        } as CarpoolingInfoForm,
    });

    const onSubmit = (data: any) => {
        console.log(data);
    };

    useEffect(() => {
        if (isSuccess && data) {
            setValue(
                "date",
                data.datas.info.departure_time
                    ? data.datas.info.departure_time.toISOString().split("T")[0]
                    : ""
            );
            setValue("space_available", data.datas.info.space_available);
            setValue(
                "departure_time",
                data.datas.info.departure_time
                    ? data.datas.info.departure_time.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                      })
                    : ""
            );
            setValue(
                "arrival_time",
                data.datas.info.arrival_time
                    ? data.datas.info.arrival_time.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                      })
                    : ""
            );
            setValue("place_departure", data.datas.info.place_departure || "");
            setValue("place_arrival", data.datas.info.place_arrival || "");
            setValue("description", data.datas.description || "");
        }
    }, [isSuccess, data, setValue]);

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

    const [selectStatus, setSelectStatus] = useState<boolean>(false);
    const [selectStatus2, setSelectStatus2] = useState<boolean>(false);

    /* 
        Initialisation des fonctions pour la recherche d'adresse 
        handleAddressSelect : stock l'adresse selectionnée et 
        cache la liste déroulante. 
        handleAddressChange : modifie la clef q du filtre 
        addressFilterX et affiche la liste déroulante. 
    */
    const handleAddressSelect = (address: string) => {
        setSelectStatus(true);
        setValue("place_departure", `${address}`);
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
        setSelectStatus2(true);
        setValue("place_arrival", `${address}`);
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

    return (
        <>
            <h1 className="text-center font-bold my-4">
                Modifier mon annonce de covoiturage
            </h1>
            <Card className="mx-2 md:w-1/2 md:m-auto">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col"
                >
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col justify-between min-w-full">
                            <span>Quand partez vous ?</span>
                            <TextInput
                                id="date"
                                type="date"
                                sizing="sm"
                                placeholder="Date"
                                {...register("date", { required: true })}
                            />
                        </div>
                        <div className="flex flex-col justify-between">
                            <span>Places disponibles</span>
                            <TextInput
                                id="space_available"
                                type="number"
                                sizing="sm"
                                placeholder="Places disponibles"
                                {...register("space_available", {
                                    required: true,
                                })}
                            />
                        </div>
                        <div className="flex flex-col justify-between">
                            <span>Heure de départ</span>
                            <TextInput
                                id="departureTime"
                                type="time"
                                sizing="sm"
                                placeholder="Heure de départ"
                                {...register("departure_time", {
                                    required: true,
                                })}
                            />
                        </div>
                        <div className="flex flex-col justify-between">
                            <span> Heure d'arrivée estimée</span>
                            <TextInput
                                id="arrivalTime"
                                type="time"
                                sizing="sm"
                                placeholder="Heure d'arrivée estimée"
                                {...register("arrival_time", {
                                    required: true,
                                })}
                            />
                        </div>
                        <div>
                            <span> Lieu de départ</span>
                            <Controller
                                control={control}
                                name="place_departure"
                                render={({ field: { onChange, value } }) => (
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
                                            (feature: any, index: number) => (
                                                <div
                                                    className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                                                    key={index}
                                                    onClick={() =>
                                                        handleAddressSelect(
                                                            feature.properties
                                                                .label
                                                        )
                                                    }
                                                >
                                                    {feature.properties.label}
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}
                        </div>
                        <div>
                            <span> Lieu d'arrivée </span>
                            <Controller
                                control={control}
                                name="place_arrival"
                                render={({ field: { onChange, value } }) => (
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
                                            (feature: any, index: number) => (
                                                <div
                                                    className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                                                    key={index}
                                                    onClick={() =>
                                                        handleAddressSelect2(
                                                            feature.properties
                                                                .label
                                                        )
                                                    }
                                                >
                                                    {feature.properties.label}
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}
                        </div>
                        <div className="flex flex-col justify-between">
                            <span> Description </span>
                            <Textarea
                                id="description"
                                rows={7}
                                placeholder="Description..."
                                {...register("description")}
                            />
                        </div>
                        <Button type="submit" className="">
                            Modifier mon annonce
                        </Button>
                        {data?.datas.userId == "d605f973-ecb4-466d-ae3e-47fdbeb57f5e" && (
                <>
                    <Button
                        onClick={() => setOpenModal(true)}
                        gradientMonochrome="info"
                    >
                        Supprimer
                    </Button>
                    <Modal
                        show={openModal}
                        size="md"
                        onClose={() => setOpenModal(false)}
                        popup
                    >
                        <Modal.Header />
                        <Modal.Body>
                            <div className="text-center">
                                <HiOutlineExclamationCircle className="mx-auto mb-4 h-14 w-14 text-gray-400 dark:text-gray-200" />
                                <h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
                                    Supprimer l'annonce, Êtes vous sure?
                                </h3>
                                <div className="flex justify-center gap-4">
                                    <Button
                                        color="failure"
                                        onClick={() => setOpenModal(false)}
                                    >
                                        {"Yes, I'm sure"}
                                    </Button>
                                    <Button
                                        color="gray"
                                        onClick={() => setOpenModal(false)}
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
                </form>
            </Card>
            <Button onClick={() => navigate("/carpooling")} className="m-4">
                Retour
            </Button>

            
        </>
    );
}
