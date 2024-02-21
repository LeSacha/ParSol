import { Banner, Button, Card, TextInput, Textarea } from "flowbite-react";
import { useForm } from "react-hook-form";

export default function CarpoolingNewPage() {
    //à ajouter: validateur 
    const { register, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
    };
    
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
