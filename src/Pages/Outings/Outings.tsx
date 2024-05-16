import { Button, Card, Label, Select, TextInput } from "flowbite-react";
import { useContext, useState } from "react";
import { HiPlus } from "react-icons/hi";
import { fakerOutings } from "./fakerOutings";
import { getMyOutings, getOutings } from "../../services/api/outings";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { MyOutingFilter, OutingFilter } from "./typesOuting";
import { UserContext } from "../../contexts/userContext";


export default function Outings() {
    const user = useContext(UserContext)
    const [buttonStatus, setButtonStatus] = useState(false);
    const navigate = useNavigate();

    const userId = user?.id
    console.log(userId);

    const [filterInput, setFilterInput] = useState({} as OutingFilter);

    const { data, isSuccess } = useQuery({
        queryKey: ["outings", filterInput],
        queryFn: () => getOutings(filterInput),
    });

    const handleMyOutingsClick = async () => {
        setButtonStatus(!buttonStatus);
        navigate(`/outings/myOutings`);
    };


    function handleDetailClick(id: number) {
        navigate(`/outings/${id}`);
    }

    function handleAddClick() {
        navigate(`/outings/add`);
    }

    console.log("log du data :" + data);

    const { register, handleSubmit } = useForm({
        defaultValues: {} as OutingFilter
    });

    const onSubmit = (data: OutingFilter) => {
        // const modifiedFilter = dateOutingAd(data);

        setFilterInput({
            start: data.start,
            price: data.price,
            schoolLevel: data.schoolLevel
        });

    };
    console.log("🚀 ~ Outings ~ data:", data)



    return (
        <>
            <div className="mt-2 flex justify-between ml-2 mr-2">
                <Button gradientMonochrome="info" onClick={handleMyOutingsClick}>Mes sorties</Button>

                <Button gradientMonochrome="info" onClick={handleAddClick}>
                    <HiPlus /> Ajouter
                </Button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col items-center">

                <div className="md:flex flex-wrap justify-around gap-10">
                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="date" value="" />
                        </div>
                        <TextInput id="date" type="date" sizing="md"
                            {...register("start")} />
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="price" value="" />
                        </div>
                        <Select id="price"  {...register("price")}>
                            <option value={""}>Prix</option>
                            <option value={"gratuit"}>Gratuit</option>
                            <option value={"payant"}>Payant</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="city" value="" />
                        </div>
                        {/* <Select id="city" {...register("city")}>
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
                            <option value={"primaire"}>Primaire</option>
                            <option value={"collège"}>Collège</option>
                        </Select>
                    </div>
                </div>


                <div className="flex justify-center mt-2">
                    <Button gradientMonochrome="info" type="submit">Appliquer</Button>
                </div>
            </form>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                {isSuccess && data?.map((outing: any, index: number) => (
                    <div key={index} className="">
                        <Card className="w-[350px] h-full md:w-[450px]">
                            < img src={outing.info_ad.picture} />
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {outing.info_ad.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.info_ad.description.length > 100
                                    ? outing.info_ad.description.substring(0, 100) +
                                    "..."
                                    : outing.info_ad.description}
                            </p>
                            <p>Niveau scolaire : {outing.schoolLevel}</p>
                            <p>Date: {outing.start.split('T')[0].split('-').reverse().join('/')}</p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {outing.price}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Lieu : {outing.info_ad.city}
                                {/* commence a :{" "}{outing.start}, fini a :{" "}
                                {outing.end} */}
                            </p>
                            <Button gradientMonochrome="info"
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