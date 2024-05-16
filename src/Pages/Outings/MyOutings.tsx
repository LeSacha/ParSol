import { useQuery } from "@tanstack/react-query";
import { getMyOutings } from "../../services/api/outings";
import { Button, Card, Label, Select, TextInput } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { OutingFilter } from "./typesOuting";
import { UserContext } from "../../contexts/userContext";

export default function MyOutings() {

    const user = useContext(UserContext)

    const [filterMyOutings, setFilterMyOutings] = useState({} as OutingFilter);

    const userId = user?.id
    console.log(userId);
    

    const { data, isSuccess } = useQuery({
        queryKey: ["outings",`${filterMyOutings}`],
        queryFn: () => getMyOutings(filterMyOutings, userId || 0),
    });


    const navigate = useNavigate();
    function handleModifyClick(id: string) {
        navigate(`/outings/myOutings/${id}`);
    }

    function handleBackClick() {
        navigate(`/outings`)
    }

    const { register, handleSubmit } = useForm({
        defaultValues: {} as OutingFilter
    });

    const onSubmit = (data: OutingFilter) => {
        console.log(data);

        setFilterMyOutings({
            start: data.start,
            price: data.price,
            schoolLevel: data.schoolLevel,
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
                            <TextInput id="start" type="date" sizing="md"
                                {...register("start")} />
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
                            {/* <Select id="localisation" {...register("localisation")}>
                                <option value={""}>Lieu de la sortie</option>
                                <option>Autour de moi</option>
                                <option >Mon établissement</option>
                                <option>Ma ville</option>
                            </Select> */}
                        </div>

                        <div className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="school" value="" />
                            </div>
                            <Select id="school" {...register("schoolLevel")}>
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
                {isSuccess && data?.map((outing: any, index: number) => (
                    <div key={index} className="">
                        <Card className="w-[350px] h-full md:w-[450px]">
                            <img src={outing.info_ad.picture} />
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {outing.info_ad.title}
                            </h5>

                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.info_ad.description.length > 100 ? outing.info_ad.description.substring(0, 100) + "..." : outing.info_ad.description}
                            </p>

                            <p>Niveau scolaire : {outing.schoolLevel}</p>

                            <p>Date: {outing.start.split('T')[0].split('-').reverse().join('/') }</p>

                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {outing.price}
                            </p>

                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Lieu : {outing.info_ad.city}
                                {/* commence a :{" "}{outing.start}, fini a :{" "}
                                {outing.end} */}
                            </p>

                            <Button gradientMonochrome="info" onClick={() => handleModifyClick(outing.id)}>Modifier</Button>
                        </Card>
                    </div>
                ))}
            </div>

        </>
    )
}

