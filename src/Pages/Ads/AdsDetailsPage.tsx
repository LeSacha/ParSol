import { useParams, useNavigate } from "react-router-dom";
import { getAdsById } from "../../services/api/ads";
import { Button, Card, /*Modal*/ } from "flowbite-react";
import { useEffect, useState } from "react";
//import { useQuery } from "@tanstack/react-query";
//import { HiOutlineExclamationCircle } from 'react-icons/hi';


export default function AdsDetailsPage() {
    const navigate = useNavigate();
    const { idAd } = useParams();
    const [ad, setAd] = useState({} as any);

    /*const { data: ad, isLoading, isError } = useQuery({
        queryKey: ["ad", `idAd:${idAd}`],
        queryFn: () => getAdsById(idAd || "")
    });*/

    useEffect(() => {

        async function getAds() {
            try {
                const result: any = await getAdsById(idAd);
                setAd(result);

            } catch (error) {
                console.error("error loading Ads:", error)
            }
        }
        getAds();
    }, [idAd]);

    /*if (isLoading) return <div>Chargement...</div>
    if (isError) return <div>Une erreur est survenue...</div>*/



    //const [openModal, setOpenModal] = useState(false);

    return (
        <>
            <div className=" flex flex-col m-auto">
                <br />
                <h1 className="mb-2 font-bold text-xl mx-auto">Détail de l'annonce</h1>
                <div className="flex flex-wrap justify-center gap-4 m-auto mt-8 px-2">
                    <Card className="md:w-80" >
                        <div className="flex flex-col">
                            <img src={ad?.picture}></img>
                            <div className="flex flex-col justify-between gap-3">
                                <div className="flex flex-col">
                                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                        {ad?.title}
                                    </h5>
                                    <p className="font-normal text-gray-400 dark:text-gray-400">
                                        Date : {ad?.created_at}
                                    </p>
                                    <p className="font-normal text-gray-400 dark:text-gray-400">
                                        {ad?.type}, {ad?.city}
                                    </p>
                                </div>
                                <p className="font-normal text-gray-400 dark:text-gray-400 text-justify">
                                    {ad?.description}
                                </p>

                                <div className="flex justify-center gap-4 my-auto" >
                                    <Button onClick={() => navigate("/ads")} color="warning">Retour</Button>
                                    <Button onClick={() => navigate(`/ads/adsresponse/${ad.id}`)} className="w-48" color="success">Répondre à l'annonce</Button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </>
    );
}