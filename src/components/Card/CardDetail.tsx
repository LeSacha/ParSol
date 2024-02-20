import { Button, Card } from "flowbite-react";
import DeleteModal from "../Modal/DeleteModal";


export default function CardDetail(props: any) {

    return (
        <div className="flex flex-wrap justify-center gap-4 m-auto mt-6">
                <Card className="" imgSrc={props.tutoring.picture} horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {props.tutoring.title}
                    </h5>
                    <div className=" flex justify-between font-normal text-gray-700 dark:text-gray-400">
                        <p>Date: {props.tutoring.created_at}</p>
                        <p>Ville : {props.tutoring.city}</p>
                    </div>
                    <div className="font-normal text-gray-700 dark:text-gray-400">
                        <p>Description :</p>
                        <p >{props.tutoring.description}</p>
                    </div>
                    <div className="font-normal text-gray-700 dark:text-gray-400">
                        <p>Matière : {props.tutoring.info.subject}</p>
                        <p>Niveau scolaire : {props.tutoring.info.school_level}</p>
                        <p>Disponibilité : {props.tutoring.info.disponibility}</p>
                    </div>
                    <div className="flex justify-center gap-4">
                        <Button className="w-24" onClick={() => props.navigate(`/tutoring`)} >Retour</Button>
                        <Button className="w-24" color="warning">Modifier</Button>
                        <Button className="w-24" color="failure" onClick={() => props.setOpenModal(true)}>Supprimer</Button>
                    </div>
                    <DeleteModal openModal={props.openModal} setOpenModal={props.setOpenModal} />
                </Card>

                {/* <Card
                    className="max-w-sm"
                    renderImage={() => <Image width={500} height={500} imgSrc={props.tutoring.picture} alt="image 1" />}
                    >
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Noteworthy technology acquisitions 2021
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                        Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
                    </p>
                </Card> */}
            </div>
    )
}