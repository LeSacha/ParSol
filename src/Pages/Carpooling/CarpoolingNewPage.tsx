import { Banner, Button, Card, TextInput, Textarea } from "flowbite-react";
import { useForm } from "react-hook-form";
import { getAddress } from "../../services/api/carpooling";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function CarpoolingNewPage() {
    //à ajouter: validateur 
    const { register, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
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


    return (
        <>
        <h1 className="text-center font-bold my-4">Nouvelle annonce de covoiturage</h1>
        <Card className="mx-2 md:w-1/2">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
            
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
                            id="availableSeats"
                            type="number"
                            sizing="sm"
                            placeholder="Places disponibles"
                            {...register("availableSeats", { required: true })}
                        />
                    </div>
                    <div className="flex justify-between">
                    <span>Heure de départ</span> 
                        
                        <TextInput
                            id="departureTime"
                            type="time"
                            sizing="sm"
                            placeholder="Heure de départ"
                            {...register("departureTime", { required: true })}
                        />
                    </div>
                    <div className="flex justify-between">
                    <span> Heure d'arrivée estimée</span>
                        <TextInput
                            id="arrivalTime"
                            type="time"
                            sizing="sm"
                            placeholder="Heure d'arrivée"
                            {...register("arrivalTime", { required: true })}
                        />
                    </div>
                    <div className="flex justify-between">
                        <span> Lieu de départ</span>
                        <TextInput
                            id="departureLocation"
                            type="text"
                            sizing="sm"
                            placeholder="Lieu de départ"
                            {...register("departureLocation", {
                                required: true,
                            })}
                        />
                    </div>
                    <div className="flex justify-between">
                        <span> Lieu d'arrivée </span>
                        <TextInput
                            id="arrivalLocation"
                            type="text"
                            sizing="sm"
                            placeholder="Lieu d'arrivée"
                            {...register("arrivalLocation", { required: true })}
                        />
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
           
        </form>
        </Card>
        </>
        );
}
