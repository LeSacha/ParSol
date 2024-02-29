import { Button, Card, TextInput, Textarea } from "flowbite-react";
import { Control, Controller, useForm, useWatch } from "react-hook-form";
import { getAddress } from "../../services/api/carpooling";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CarpoolingInfoForm } from "./types";

export default function CarpoolingNewPage() {
    //à ajouter: validateur
    const { register, handleSubmit, setValue, control } = useForm({
        defaultValues: {
            date: "",
            departure_time: "",
            place_departure:"",
            place_arrival: "",
        } as CarpoolingInfoForm,
    });

    const onSubmit = (data: CarpoolingInfoForm) => {
        console.log(data);
        // POST 
        // à ajouter un useMutation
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
        Aafficher ou non la liste déroulante départ ou arrivée
    */
    const [selectStatus, setSelectStatus] = useState<boolean>(false);
    const [selectStatus2, setSelectStatus2] = useState<boolean>(false);

    /* 
        Initialisation des fonctions pour la recherche d'adresse 
        handleAddressSelect : cache la liste déroulante. 
        handleAddressChange : modifie la clef q du filtre 
        addressFilterX et affiche la liste déroulante. 
    */
    const handleAddressSelect = (address: string) => {
        setSelectStatus(true);
        setValue("place_departure",`${address}`)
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
        setValue("place_arrival",`${address}`)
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
            <Card className="mx-2 md:w-1/2">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col"
                >
                    <div className="flex flex-col gap-4">
                        <div className="flex justify-between min-w-full">
                            <span>Quand partez vous ?</span>
                            <TextInput
                                id="date"
                                type="date"
                                sizing="sm"
                                placeholder="Date"
                                {...register("date", { required: true })}
                            />
                        </div>
                        <div className="flex justify-between">
                            <span>Places disponibles</span>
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
                        <div className="flex justify-between">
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
                        <div className="flex justify-between">
                            <span> Heure d'arrivée estimée</span>
                            <TextInput
                                id="arrivalTime"
                                type="time"
                                sizing="sm"
                                placeholder="Heure d'arrivée"
                                {...register("arrival_time", { required: true })}
                            />
                        </div>
                        <div>
                            <span> Lieu de départ</span>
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
                                            handleAddressChange(e)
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
                                            handleAddressChange2(e)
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

                        <div className="flex justify-between">
                            <Textarea
                                id="description"
                                rows={7}
                                placeholder="Description"
                                {...register("description")}
                            />
                        </div>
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
