import { Button, Card, Label, Select, TextInput } from "flowbite-react";
import { useState } from "react";
import { HiPlus } from "react-icons/hi";
import { fakerOutings } from "./fakerOutings";
import { getOutings } from "../../services/api/outings";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { OutingFilter } from "./typesOuting";

export default function Outings() {
    const [buttonStatus, setButtonStatus] = useState(false);
    const navigate = useNavigate();

    const handleMyOutingsClick = () => {
        setButtonStatus(!buttonStatus);
        navigate(`/outings/myOutings`);
    };

    console.log(fakerOutings);


    const [filterInput, setFilterInput] = useState({
        date: "",
        price: "",
        city: "",
        school: ""
    });


    const { data, isSuccess } = useQuery({
        queryKey: ["outings", filterInput],
        queryFn: () => getOutings(filterInput),
    });

    function handleDetailClick(id: string) {
        navigate(`/outings/${id}`);
    }

    function handleAddClick() {
        navigate(`/outings/add`);
    }



    console.log(filterInput);

    const { register, handleSubmit } = useForm({defaultValues: {
        date: "",
        price: "",
        city: "",
        school: ""
    } as OutingFilter});

    const onSubmit = (data: OutingFilter) => {
        console.log(data);

        setFilterInput({
            date: data.date,
            price: data.price,
            city: data.city,
            school: data.school
        });

    };


    return (
        <>
            <div className="mt-2 flex justify-between ml-2 mr-2">
                <Button onClick={handleMyOutingsClick}>Mes sorties</Button>

                <Button onClick={handleAddClick}>
                    <HiPlus /> Ajouter
                </Button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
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
                                <Label htmlFor="city" value="" />
                            </div>
                            <Select id="city" {...register("city")}>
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
                    <Button type="submit">Appliquer</Button>
                </div>
            </form>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                {isSuccess && data?.map((outing: any, index: number) => (
                    <div key={index} className="">
                        <Card className="w-[350px] h-full md:w-[450px]"
                           

                        >
                            < img src={outing.picture} />
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {outing.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.description.length > 100
                                    ? outing.description.substring(0, 100) +
                                    "..."
                                    : outing.description}
                            </p>
                            <p>Niveau scolaire : {outing.info.school}</p>
                            <p>Date: {outing.info.date.split("T")[0]}</p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {outing.info.price}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.city} commence a :{" "}
                                {outing.info.start_time}, fini a :{" "}
                                {outing.info.end_time}
                            </p>
                            <Button
                                onClick={() => handleDetailClick(outing.id)}>
                                Détails
                            </Button>
                        </Card>
                    </div>
                ))}
            </div>
        </>
    );
}