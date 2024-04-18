import { Button, Card, TextInput, Textarea } from "flowbite-react";
import {
    Control,
    Controller,
    SubmitHandler,
    useForm,
    useWatch,
} from "react-hook-form";
import { getAddress, postCarpooling } from "../../services/api/carpooling";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { AdsType, CarpoolingForm, RawCarpoolingForm } from "./types";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { queryClient } from "../../main";
import { useNavigate } from "react-router-dom";

export default function CarpoolingNewPage() {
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
            date: "", // Valeur par défaut pour la date
            title: "", // Valeur par défaut pour le titre
            is_available: false, // Valeur par défaut pour is_available
            departure_time: "", // Valeur par défaut pour l'heure de départ
            arrival_time: "", // Valeur par défaut pour l'heure d'arrivée
            departure_place: "", // Valeur par défaut pour le lieu de départ
            arrival_place: "", // Valeur par défaut pour le lieu d'arrivée
            space_available: 0, // Valeur par défaut pour le nombre de places disponibles
            description: "", // Valeur par défaut pour la description
        },
    });

    const { mutate } = useMutation({
        mutationFn:postCarpooling,
        onSuccess: (data) => {
            console.log(data);
            const message = "success";
            alert(message);
            // queryClient.resetQueries(['products']) reset la queryKey associé à la liste des covoit
            //pour reload et voir sa publication dans le flux
            navigate("/carpooling");
        },
        onError: () => {
            alert("there was an error");
        },
        // onSettled: () => {
        //   queryClient.invalidateQueries('create');
        // }
    });

    //: SubmitHandler<CarpoolingForm>
    // const onSubmit= (data: (CarpoolingForm & {date:Date})) => {
    const onSubmit = (data: any) => {
        console.log("🚀 ~ onSubmit ~ data:", data);
        const fullDepartureDate = `${data.date}T${data.departure_time}`;
        const fullArrivalDate = `${data.date}T${data.arrival_time}`;
        const { date, ...rest } = data;
        const dataToMutate:CarpoolingForm = {
            ...rest,
            departure_time: fullDepartureDate,
            arrival_time:fullArrivalDate,
            city: "ville",
            title:"titre",
            longitude:0.0,
            latitude:0.0,
            is_available:true,
            type:AdsType.Carpooling,
            picture:"https://picsum.photos/200",
            departure_longitude:coordinates1[0],
            departure_latitude:coordinates1[1],
            arrival_longitude:coordinates2[0],
            arrival_latitude:coordinates2[1],
        };
        console.log("🚀 ~ onSubmit ~ dataToMutate:", dataToMutate)

        mutate(dataToMutate)
    };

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
        Initialisation des variables d'état permettant d'
        initialiser les valeurs de longitude latitude 
    */
    const [coordinates1, setCoordinates1] = useState([0,0]);
    const [coordinates2, setCoordinates2] = useState([0,0]);

    /* 
        Initialisation des variables d'état permettant d' 
        Aafficher ou non la liste déroulante adresse départ ou arrivée
    */
    const [selectStatus, setSelectStatus] = useState<boolean>(false);
    const [selectStatus2, setSelectStatus2] = useState<boolean>(false);

    /* 
        Initialisation des fonctions pour la recherche d'adresse 
        handleAddressSelect : cache la liste déroulante. 
        handleAddressChange : modifie la clef q du filtre 
        addressFilterX et affiche la liste déroulante. 
    */
    const handleAddressSelect = (address: string,coordinates:number[]) => {
        setSelectStatus(true);
        setValue("departure_place", `${address}`);
        setCoordinates1(coordinates);
       console.log(coordinates);       

    };
    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setAddressFilter({
            ...addressFilter,
            q: inputValue,
        });
        setSelectStatus(false);
    };

    const handleAddressSelect2 = (address: string, coordinates:number[]) => {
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
                                                                feature.geometry.coordinates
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
                                                                .label,feature.geometry.coordinates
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
                        {/* Vous pouvez ajouter d'autres champs ici */}
                        <Button type="submit" className="m-auto w-48">
                            Publier mon annonce
                        </Button>
                    </div>
                    {/* <DeparturePlaceWatched control={control} /> */}
                </form>
            </Card>
        </>
    );
}
