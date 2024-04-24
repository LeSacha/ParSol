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
import { useEffect, useState } from "react";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { CarpoolingWithDates } from "./types";

export default function CarpoolingModifyPage() {
    const { id } = useParams();
    //Modal init
    const [openModal, setOpenModal] = useState(false);

    const { data, isSuccess } = useQuery({
        queryKey: ["carpooling", `id:${id}`],
        queryFn: () => getCarpoolingAdsById(id || ""),
    });
    const ad:CarpoolingWithDates = data?.data;

    const navigate = useNavigate();

    const schema = yup.object().shape({
        date: yup.string().required("La date est requise"),
        title: yup.string(),
        is_available: yup.boolean(),
        departure_time: yup.string().required("L'heure de départ est requise"),
        arrival_time: yup.string(),
        departure_place: yup.string().required("Le lieu de départ est requis"),
        arrival_place: yup.string().required("Le lieu d'arrivée est requis"),
        space_available: yup
            .number()
            .positive("Le nombre de places disponibles doit être positif")
            .integer("Le nombre de places disponibles doit être un entier"),
        description: yup.string(),
    });
    const {
        register,
        handleSubmit,
        setValue,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            date: "",
            title: "",
            is_available: false,
            departure_time: "",
            arrival_time: "",
            departure_place: "",
            arrival_place: "",
            space_available: 0,
            description: "",
        },
    });

    const onSubmit = (data: any) => {
        console.log(data);
    };

    useEffect(() => {
        if (isSuccess && data) {
            setValue(
                "date",
                ad.departure_time
                    ? ad.departure_time.toISOString().split("T")[0]
                    : ""
            );
            setValue("space_available", ad.space_available);
            setValue(
                "departure_time",
                ad.departure_time
                    ? ad.departure_time.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                      })
                    : ""
            );
            setValue(
                "arrival_time",
                ad.arrival_time
                    ? ad.arrival_time.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                      })
                    : ""
            );
            setValue("departure_place", ad.departure_place || "");
            setValue("arrival_place", ad.arrival_place || "");
            setValue("description",ad.info_ad.description || "");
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
        Initialisation des variables d'état permettant d'
        initialiser les valeurs de longitude latitude 
    */
        const [coordinates1, setCoordinates1] = useState([0,0]);
        const [coordinates2, setCoordinates2] = useState([0,0]);

    /* 
        Initialisation des fonctions pour la recherche d'adresse 
        handleAddressSelect : stock l'adresse selectionnée et 
        cache la liste déroulante. 
        handleAddressChange : modifie la clef q du filtre 
        addressFilterX et affiche la liste déroulante. 
    */
    const handleAddressSelect = (address: string,coordinates:number[]) => {
        setSelectStatus(true);
        setValue("departure_place", `${address}`);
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

    const handleAddressSelect2 = (address: string,coordinates:number[]) => {
        setSelectStatus2(true);
        setValue("arrival_place", `${address}`);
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

    return (
        <>
            <h1 className="text-center font-bold my-4">
                Nouvelle annonce de covoiturage
            </h1>
            <Card className="mx-auto md:w-3/4 lg:w-2/3">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col"
                >
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col ">
                            <span>Quand partez vous ?</span>
                            {errors.date && (
                                <span className="text-red-500">
                                    {errors.date.message}
                                </span>
                            )}
                            <TextInput
                                id="date"
                                type="date"
                                sizing="sm"
                                placeholder="Date"
                                {...register("date", { required: true })}
                            />
                        </div>
                        <div className="flex flex-col ">
                            <span>Places disponibles</span>
                            {errors.space_available && (
                                <span className="text-red-500">
                                    {errors.space_available.message}
                                </span>
                            )}
                            <TextInput
                                id="spaceAvailable"
                                type="number"
                                sizing="sm"
                                placeholder="Places disponibles"
                                {...register("space_available", {
                                    required: true,
                                })}
                            />
                        </div>
                        <div className="flex flex-col gap-2 ">
                            <span>Heure de départ</span>
                            {errors.departure_time && (
                                <span className="text-red-500">
                                    {errors.departure_time.message}
                                </span>
                            )}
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
                        <div className="flex flex-col gap-2 ">
                            <span> Heure d'arrivée estimée</span>
                            {errors.arrival_time && (
                                <span className="text-red-500">
                                    {errors.arrival_time.message}
                                </span>
                            )}
                            <TextInput
                                id="arrivalTime"
                                type="time"
                                sizing="sm"
                                placeholder="Heure d'arrivée"
                                {...register("arrival_time", {
                                    required: true,
                                })}
                            />
                        </div>
                        <div>
                            <span> Lieu de départ</span>
                            {errors.departure_place && (
                                <p className="text-red-500">
                                    {errors.departure_place.message}
                                </p>
                            )}
                            <Controller
                                control={control}
                                name="departure_place"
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
                                                                .label,
                                                            feature.geometry
                                                                .coordinates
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
                            <span>Lieu d'arrivée</span>
                            {errors.arrival_place && (
                                <p className="text-red-500">
                                    {errors.arrival_place.message}
                                </p>
                            )}
                            <Controller
                                control={control}
                                name="arrival_place"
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
                                                                .label,
                                                            feature.geometry
                                                                .coordinates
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
                        <div className="flex flex-col gap-2">
                            <span>Description</span>
                            {errors.description && (
                                <p className="text-red-500">
                                    {errors.description.message}
                                </p>
                            )}
                            <Textarea
                                id="description"
                                rows={7}
                                placeholder="Description"
                                {...register("description")}
                            />
                        </div>
                        <Button type="submit" className="m-auto w-48">
                            Modifier mon annonce
                        </Button>
                        {/* {data?.datas.userId ==
                            "d605f973-ecb4-466d-ae3e-47fdbeb57f5e" &&  */}
                            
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
                                                Supprimer l'annonce, Êtes vous
                                                sure?
                                            </h3>
                                            <div className="flex justify-center gap-4">
                                                <Button
                                                    color="failure"
                                                    onClick={() =>
                                                        setOpenModal(false)
                                                    }
                                                >
                                                    {"Yes, I'm sure"}
                                                </Button>
                                                <Button
                                                    color="gray"
                                                    onClick={() =>
                                                        setOpenModal(false)
                                                    }
                                                >
                                                    No, cancel
                                                </Button>
                                            </div>
                                        </div>
                                    </Modal.Body>
                                </Modal>
                            </>
                        
                        {/* } */}
                    </div>
                </form>
            </Card>
            <Button onClick={() => navigate("/carpooling")} className="m-4">
                Retour
            </Button>
        </>
    );
}
