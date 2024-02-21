import { Button, Card, Datepicker, Label, Select, TextInput, /*Modal*/ } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAds } from "../../services/api/ads";
//import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useQuery } from "@tanstack/react-query";


export default function Ads() {
    const navigate = useNavigate();

    const [buttonStatus, setButtonStatus] = useState(false);

    const handleClick = () => {
        setButtonStatus(!buttonStatus)
    }

    //const [openModal, setOpenModal] = useState(false);

    //const [ads, setAds] = useState([]);

    const { data: ads, isLoading, isError } = useQuery({
        queryKey: ["ad"],
        queryFn: () => getAds()
    });

    if (isLoading) return <div>Chargement...</div>
    if (isError) return <div>Une erreur est survenue...</div>

    /*useEffect(() => {
        async function loadAds() {
            const result: any = await getAds();
            console.log(result);
            setAds(result);
        }
        loadAds();
    });*/

    return (
        <>
            <br />
            <div className="mt-2 flex justify-between ml-2 mr-2">

                <Button onClick={handleClick} color={buttonStatus ? "blue" : "failure"}>Afficher mes Annonces</Button>

                <Button onClick={() => navigate("/ads/createAds")}>+ Ajouter une annonce</Button>

            </div>
            <br />
            <br />
            <div className="flex flex-wrap justify-center gap-2">

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="title" value="Titre de l'annonce" />
                    </div>
                    <TextInput id="title" type="title" />
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="date" value="Date" />
                    </div>
                    <Datepicker
                        weekStart={1}
                    />
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="localisation" value="Localisation" />
                    </div>
                    <Select id="localisation" required>
                        <option>Autour de moi</option>
                        <option>Mon établissement</option>
                        <option>Ma ville</option>
                    </Select>
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="categories" value="Catégorie" />
                    </div>
                    <Select id="categorie" required>
                        <option>Objets trouvés</option>
                        <option>Objets perdus</option>
                        <option>Dons</option>
                        <option>Divers</option>

                    </Select>
                </div>

            </div >

            <br />
            <div className="flex justify-center mt-2">
                <Button className="m-auto w-64 mt-4" color="success">Rechercher </Button>
            </div>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto mt-8 px-2">
                {ads &&
                    ads.map((ad: any, index: number) => (
                        <div key={index}>
                            <Card className="w-[350px] h-full md:w-[450px]" >
                                <div className="flex flex-col">
                                    <img src={ad.picture}></img>
                                    <div className="flex flex-col justify-between gap-3">
                                        <div className="flex flex-col">
                                            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                                                {ad.title}
                                            </h5>
                                            <p className="font-normal text-gray-400 dark:text-gray-400">
                                                Date : {ad.created_at}
                                            </p>
                                            <p className="font-normal text-gray-400 dark:text-gray-400">
                                                {ad.type}, {ad.city}
                                            </p>
                                        </div>

                                        <div className="flex justify-center gap-4 my-auto" >
                                            <Button onClick={() => navigate(`/ads/adsdetails/${ad.id}`)} className="w-24" >Détails</Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    ))}
            </div>
        </>
    )
}