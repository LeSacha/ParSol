import { useParams } from "react-router-dom";
import { Card } from "flowbite-react";
import { useQuery } from "@tanstack/react-query";
import { getOutingsById } from "../../services/api/outings";


export default function OutingsDetails() {
    const { idOuting } = useParams();
    console.log(idOuting);



    const { data, isSuccess } = useQuery({
        queryKey: ["outings", `id:${idOuting}`],
        queryFn: () => getOutingsById(idOuting || ""),
    });

    console.log(data);

    return (
        <>
            <main>
                <h1 className="text-4xl font-bold text-center mt-1">Détail de la sortie</h1>
                <br />
                <div className="flex justify-center">
                    {isSuccess && data &&
                        <Card horizontal className="">
                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                Sortie : {data.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Déscription : {data.description}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Niveau scolaire : {data.info.school}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {data.info.price}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Lieu : {data.city}
                            </p>
                            <p> Commence à : {data.info.start_time}h, finit à : {data.info.end_time}h</p>
                            <img src={data.picture} />
                            <p>Espace commentaire</p>
                        </Card>
                    }
                </div>
            </main>
        </>
    );
}
