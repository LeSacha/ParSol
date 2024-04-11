import { useQuery } from "@tanstack/react-query";
import { getMyOutings } from "../../services/api/outings";
import { Button, Card, Label, Select, TextInput } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function MyOutings() {


    const [filterMyOutings, setFilterMyOutings] = useState({
        date: "",
        price: "",
        city: "",
        school: ""
    });



    const { data, isSuccess } = useQuery({
        queryKey: [
            "outings",
            filterMyOutings
        ],
        queryFn: () => getMyOutings(filterMyOutings),
    });

    const navigate = useNavigate();
    function handleModifyClick(id: string) {
        navigate(`/outings/myOutings/${id}`);
    }

    function handleBackClick(){
        navigate(`/outings`)
    }

    const { register, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
        const priceFilter = data.price === "Gratuit" || data.price === "Payant" ? data.price : "";
        const schoolFilter = data.school === "Primaire" || data.school === "Collège" ? data.school : "";

        setFilterMyOutings({
            date: data.date,
            price: priceFilter,
            city: data.city,
            school: schoolFilter
        });

    };

    return (
        <>
              <div className="mt-2 flex justify-between ml-2 mr-2">
                <Button gradientMonochrome="info" onClick={handleBackClick}>Retour</Button>
            </div>
            <h1 className="text-4xl font-bold text-center mt-1">Mes sorties</h1>
            <br />
            <form onSubmit={handleSubmit(onSubmit)} className="mb-2">
                <div className="flex justify-around">
                    <div className="md:flex flex-wrap justify-around gap-1">
                        <div className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="date" value="" />
                            </div>
                            <TextInput id="date" type="date" sizing="md"
                                {...register("date")} />
                        </div>

                        <div className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="price" value="" />
                            </div>
                            <Select id="price"  {...register("price")}>
                                <option value={""}>Prix</option>
                                <option>Gratuit</option>
                                <option>Payant</option>
                            </Select>
                        </div>

                        <div className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="localisation" value="" />
                            </div>
                            <Select id="localisation" {...register("localisation")}>
                                <option value={""}>Lieu de la sortie</option>
                                <option>Autour de moi</option>
                                <option >Mon établissement</option>
                                <option>Ma ville</option>
                            </Select>
                        </div>

                        <div className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="school" value="" />
                            </div>
                            <Select id="school" {...register("school")}>
                                <option value={""}>Niveau scolaire</option>
                                <option>Primaire</option>
                                <option>Collège</option>
                            </Select>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center mt-2">
                    <Button gradientMonochrome="info" type="submit">Appliquer</Button>
                </div>
            </form>
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                {data?.map((outing: any, index: number) => (
                    <div key={index} className="">
                        <Card imgSrc={outing.picture} className="w-[350px] h-full md:w-[450px]">
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {outing.title}
                            </h5>

                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.description.length > 100 ? outing.description.substring(0, 100) + "..." : outing.description}
                            </p>

                            <p>Niveau scolaire : {outing.info.school}</p>

                            <p>Date: {outing.info.date.split("T")[0]}</p>

                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {outing.info.price}
                            </p>

                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.city} commence a : {outing.info.start_time}h, fini a : {outing.info.end_time}h
                            </p>
                            
                            <Button gradientMonochrome="info" onClick={() => handleModifyClick(outing.id)}>Modifier</Button>
                        </Card>
                    </div>
                ))}
            </div>

        </>
    )
}

