import { useQuery } from "@tanstack/react-query";
import { Banner, Button, Card, TextInput, Textarea } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { getCarpoolingAdsById } from "../../services/api/carpooling";
import { AdsWithDates } from "./types";
import { useEffect } from "react";

export default function CarpoolingModifyPage() {
    const { id } = useParams();

    const { data, isSuccess } = useQuery({
        queryKey: ["carpooling", `id:${id}`],
        queryFn: () => getCarpoolingAdsById(id || ""),
    });

    const navigate = useNavigate();

    const { register, handleSubmit, setValue } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
    };

    useEffect(() => {
        if (isSuccess && data) {
            // Préremplissage
            setValue(
                "date",
                data.datas.info.departure_time
                    ? new Date(data.datas.info.departure_time)
                          .toISOString()
                          .split("T")[0]
                    : ""
            );
            setValue("availableSeats", data.datas.info.space_available);
            setValue(
                "departureTime",
                data.datas.info.departure_time
                    ? new Date(
                          data.datas.info.departure_time
                      ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                      })
                    : ""
            );
            setValue(
                "arrivalTime",
                data.datas.info.arrival_time
                    ? new Date(data.datas.info.arrival_time).toLocaleTimeString(
                          [],
                          { hour: "2-digit", minute: "2-digit" }
                      )
                    : ""
            );
            setValue(
                "departureLocation",
                data.datas.info.place_departure || ""
            );
            setValue("arrivalLocation", data.datas.info.place_arrival || "");
            setValue("description", data.datas.description || "");
        }
    }, [isSuccess, data, setValue]);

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
                                {...register("availableSeats", {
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
                                {...register("departureTime", {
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
                                {...register("arrivalLocation", {
                                    required: true,
                                })}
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
                            Modifier mon annonce
                        </Button>
                    </div>
                </form>
            </Card>
            <Button onClick={() => navigate("/carpooling")} className="m-4">
                Retour
            </Button>
        </>
    );
}
