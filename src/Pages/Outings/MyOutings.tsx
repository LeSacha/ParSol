import { useQuery } from "@tanstack/react-query";
import { getMyOutings } from "../../services/api/outings";
import { Button, Card } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function MyOutings() {

    const { data, isSuccess } = useQuery({
        queryKey: [
            "outings",
        ],
        queryFn: () => getMyOutings(),
    });

    const navigate = useNavigate();
    function handleModifyClick(id: string) {
        navigate(`/outings/myOutings/${id}`);
    }

    return (
        <>
            <h1 className="text-4xl font-bold text-center mt-1">Mes sorties</h1>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                {data?.map((outing: any, index: number) => (
                    <div key={index} className="">
                        <Card imgSrc={outing.picture} horizontal className="">
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                {outing.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.description.length > 100 ? outing.description.substring(0, 100) + "..." : outing.description}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {outing.info.price}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                {outing.city} commence a : {outing.info.start_time}h, fini a : {outing.info.end_time}h
                            </p>
                            <Button onClick={() => handleModifyClick(outing.id)}>Modifier</Button>
                            <Button gradientMonochrome="failure">Supprimer</Button>
                        </Card>
                    </div>
                ))}
            </div>

        </>
    )
}