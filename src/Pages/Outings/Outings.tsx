import { Button, Card, Datepicker, Label, Select } from "flowbite-react";
import { useState } from "react";
import { HiPlus } from "react-icons/hi";


export default function Outings() {

    const [buttonStatus, setButtonStatus] = useState(false);

    const handleClick = () => {
        setButtonStatus(!buttonStatus)
    }

    return (
        <>

            <div className="mt-2 flex justify-between ml-2 mr-2">

                <Button onClick={handleClick} color={buttonStatus ? "blue" : "failure"}>Mes sorties</Button>

                <Button> <HiPlus /> Ajouter</Button>

            </div>

            <div className="flex justify-around">
                <div className="md:flex flex-wrap justify-around gap-1">
                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="date" value="" />
                        </div>
                        <Datepicker
                            weekStart={1}
                        />
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="price" value="" />
                        </div>
                        <Select id="price" required>
                            <option>Prix</option>
                            <option>Gratuit</option>
                            <option>Payant</option>
                        </Select>
                    </div>


                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="localisation" value="" />
                        </div>
                        <Select id="localisation" required>
                            <option>Lieu de la sortie</option>
                            <option>Autour de moi</option>
                            <option>Mon établissement</option>
                            <option>Ma ville</option>
                        </Select>
                    </div>

                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label htmlFor="school" value="" />
                        </div>
                        <Select id="school" required>
                            <option>Niveau scolaire</option>
                            <option>Primaire</option>
                            <option>Collège</option>
                        </Select>
                    </div>
                </div>
            </div >


            <div className="flex justify-center mt-2">
                <Button color="success" pill>Appliquer</Button>
            </div>
            <br />
            <div className="flex flex-wrap justify-center gap-4 m-auto">
                <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Sortie pédagogique
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Sortie au chenil
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : gratuit
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Morestel a partir de 14h00.
                    </p>
                    <Button>Détails</Button>
                </Card>

                <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Sortie pédagogique
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Sortie au chenil
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : gratuit
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Morestel a partir de 14h00.
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Sortie pédagogique
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Sortie au chenil
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : gratuit
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Morestel a partir de 14h00.
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Sortie pédagogique
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Sortie au chenil
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : gratuit
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Morestel a partir de 14h00.
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Sortie pédagogique
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Sortie au chenil
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : gratuit
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Morestel a partir de 14h00.
                    </p>
                    <Button>Détails</Button>
                </Card>
                <Card className="" imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0" horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Sortie pédagogique
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Sortie au chenil
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Prix : gratuit
                    </p>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        A Morestel a partir de 14h00.
                    </p>
                    <Button>Détails</Button>
                </Card>
            </div>
        </>
    )
}