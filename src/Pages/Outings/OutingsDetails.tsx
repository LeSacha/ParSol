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
                                Sortie : {data.ad.info_ad.title}
                            </h5>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Déscription : {data.ad.info_ad.description}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Niveau scolaire : {data.ad.schoolLevel}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Prix : {data.ad.price}
                            </p>
                            <p className="font-normal text-gray-700 dark:text-gray-400">
                                Lieu : {data.ad.info_ad.city}
                            </p>
                            <p>Date : { data.ad.start.split('T')[0].split('-').reverse().join('/')} jusqu'au { data.ad.end.split('T')[0].split('-').reverse().join('/') }</p>
                            <p>Commence à : { data.ad.start.split('T')[1].slice(0, 5) }, finit à : { data.ad.end.split('T')[1].slice(0, 5) }</p>
                            <img src={data.ad.info_ad.picture} />
                            <p>Espace commentaire</p>
                        </Card>
                    }
                </div>
            </main>
        </>
    );
}
