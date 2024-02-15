import { Button, Card, Datepicker, Label, Select } from "flowbite-react";
import { useState } from "react";


export default function Outings() {

    const [buttonStatus, setButtonStatus] = useState(false);

    const handleClick = () => {
        setButtonStatus(!buttonStatus)
    }

    return (
        <>

            <div className="mt-2 flex justify-between ml-2 mr-2">

                <Button onClick={handleClick} color={buttonStatus ? "blue" : "failure"}>Afficher mes Annonces</Button>

                <Button>+ Ajouter une annonce</Button>

            </div>

            <div className="flex flex-wrap justify-around">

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
                        <Label htmlFor="price" value="Prix" />
                    </div>
                    <Select id="price" required>
                        <option>Gratuit</option>
                        <option>Payant</option>
                    </Select>
                </div>


                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="localisation" value="Lieu de la sortie" />
                    </div>
                    <Select id="localisation" required>
                        <option>Autour de moi</option>
                        <option>Mon établissement</option>
                        <option>Ma ville</option>
                    </Select>
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                        <Label htmlFor="school" value="Niveau scolaire" />
                    </div>
                    <Select id="school" required>
                        <option>Primaire</option>
                        <option>Collège</option>
                    </Select>
                </div>

            </div >


            <div className="flex justify-center mt-2">
                <Button color="success" pill>Appliquer mes filtres</Button>
            </div>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                <Card className="" imgSrc="https://www.paulmarius.fr/media/catalog/product/c/a/cartable_enfant_ecolier_primaire_scolaire_sac_a_dos_backpack_children_school_pa_5559.jpg" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Cartable Paul Mirius
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : 20€
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Rennes
                    </p>
                    <Button>Détails</Button>
                </Card>

                <Card className="" imgSrc="https://www.paulmarius.fr/media/catalog/product/c/a/cartable_enfant_ecolier_primaire_scolaire_sac_a_dos_backpack_children_school_pa_5559.jpg" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Cartable Paul Mirius
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : 20€
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Rennes
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://www.paulmarius.fr/media/catalog/product/c/a/cartable_enfant_ecolier_primaire_scolaire_sac_a_dos_backpack_children_school_pa_5559.jpg" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Cartable Paul Mirius
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : 20€
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Rennes
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://www.paulmarius.fr/media/catalog/product/c/a/cartable_enfant_ecolier_primaire_scolaire_sac_a_dos_backpack_children_school_pa_5559.jpg" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Cartable Paul Mirius
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : 20€
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Rennes
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://www.paulmarius.fr/media/catalog/product/c/a/cartable_enfant_ecolier_primaire_scolaire_sac_a_dos_backpack_children_school_pa_5559.jpg" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Cartable Paul Mirius
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : 20€
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Rennes
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://www.paulmarius.fr/media/catalog/product/c/a/cartable_enfant_ecolier_primaire_scolaire_sac_a_dos_backpack_children_school_pa_5559.jpg" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Cartable Paul Mirius
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : 20€
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Rennes
                    </p>
                    <Button>Détails</Button>
                </Card>
            </div>
        </>
    )
}