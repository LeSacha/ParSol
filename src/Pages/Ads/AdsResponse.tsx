import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAdsById } from "../../services/api/ads";
import { Button, Textarea } from "flowbite-react";


export default function AdsResponse() {
    const navigate = useNavigate();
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
            <div className=" flex flex-col m-auto gap-6">
                <br />
                <div className="mx-2">
                    <h1 className="mb-2 font-bold text-xl mx-auto">Répondre à l'annonce</h1>

                    <h5 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mx-auto">
                        {ad?.title}
                    </h5>
                </div>
                <div>
                    <div className="mx-2">
                        <Textarea id="message" name="message" placeholder="Votre réponse..." required rows={6} />
                    </div>
                </div>
                <div className="flex justify-end mt-2">
                    <Button className="mr-2 w-25 mt-4" onClick={() => navigate("/ads")} color="failure">Retour</Button>
                    <Button className="mr-2 w-45 mt-4" color="success">Répondre à l'annonce</Button>
                </div>
            </div>
        </>
    )
}

