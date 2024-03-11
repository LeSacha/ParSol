import { Button, Card, TextInput, Textarea } from "flowbite-react";
import { Control, Controller, useForm, useWatch } from "react-hook-form";
import { getAddress } from "../../services/api/carpooling";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { CarpoolingInfoForm } from "./types";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

export default function CarpoolingNewPage() {
  const schema = yup.object().shape({
    date: yup.string().required("La date est requise"),
    space_available: yup
      .number()
      .positive("Le nombre de places disponibles doit être positif")
      .integer("Le nombre de places disponibles doit être un entier"),
    departure_time: yup.string().required("L'heure de départ est requise"),
    arrival_time: yup.string(),
    place_departure: yup.string().required("Le lieu de départ est requis"),
    place_arrival: yup.string().required("Le lieu d'arrivée est requis"),
    description: yup.string()
  });

  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      date: "",
      departure_time: "",
      place_departure: "",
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
        Nouvelle annonce de covoiturage
      </h1>
      <Card className="mx-auto md:w-3/4 lg:w-2/3">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col ">
              <span>Quand partez vous ?</span>
              {errors.date && <span className="text-red-500 ">{errors.date.message}</span>}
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
              {errors.space_available && <span className="text-red-500 ">{errors.space_available.message}</span>}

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
              {errors.departure_time && <span className="text-red-500 ">{errors.departure_time.message}</span>}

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
              {errors.arrival_time && <span className="text-red-500 ">{errors.arrival_time.message}</span>}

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
              {errors.place_departure && <p className="text-red-500 ">{errors.place_departure.message}</p>}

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

              {isSuccessAddress && dataAddress && !selectStatus && (
                <div className="absolute z-10 bg-slate-50">
                  {dataAddress.features.map((feature: any, index: number) => (
                    <div
                      className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                      key={index}
                      onClick={() =>
                        handleAddressSelect(feature.properties.label)
                      }
                    >
                      {feature.properties.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
                <span>Lieu d'arrivée</span>
                {errors.place_arrival && <p className="text-red-500 ">{errors.place_arrival.message}</p>}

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

              {isSuccessAddress2 && dataAddress2 && !selectStatus2 && (
                <div className="absolute z-10 bg-slate-50">
                  {dataAddress2.features.map((feature: any, index: number) => (
                    <div
                      className="adresse w-60 z-1 cursor-pointer border-solid border hover:bg-sky-700"
                      key={index}
                      onClick={() =>
                        handleAddressSelect2(feature.properties.label)
                      }
                    >
                      {feature.properties.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
                <span>Description</span>
                {errors.description && <p className="text-red-500 ">{errors.description.message}</p>}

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
