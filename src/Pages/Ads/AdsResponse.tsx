import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAdsById } from "../../services/api/ads";


export default function AdsResponse() {

    const { idAd } = useParams();
    const [ad, setAd] = useState({} as any);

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


    return (
        <>
            <div className=" flex flex-col m-auto">
                <br />
                <h1 className="mb-2 font-bold text-xl mx-auto">Répondre à l'annonce</h1>

                <h5 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mx-auto">
                    {ad?.title}
                </h5>
            </div>
        </>
    )
}

