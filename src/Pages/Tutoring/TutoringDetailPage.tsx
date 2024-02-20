import { useParams } from "react-router-dom";
import { getTutoringById } from "../../services/api/tutoring";
import { Button, Card } from "flowbite-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import DeleteModal from "../../components/Modal/DeleteModal";


export default function TutoringDetailPage() {
    const navigate = useNavigate();
    const { idTutoring } = useParams();
    const [tutoring, setTutoring] = useState({} as any);
    const [openModal, setOpenModal] = useState(false);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["tutoring", idTutoring],
        queryFn: () => getTutoringById(idTutoring),
    })

    useEffect(() => {
        async function getTutoring() {
            try {
                const result: any = await getTutoringById(idTutoring);
                setTutoring(result);
            } catch (error) {
                console.error("Error loading tutoring:", error);
            }
        }
        getTutoring();
    }, [idTutoring]);
    // console.log(tutoring, idTutoring);

    if (isLoading) return <div>Chargement...</div>;
    if (isError) return <div>Une erreur est survenue</div>;

    return (
        <>
            <div className="flex flex-wrap justify-center gap-4 m-auto mt-6">
                <Card className="" imgSrc={tutoring.picture} horizontal>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {tutoring.title}
                    </h5>
                    <div className=" flex justify-between font-normal text-gray-700 dark:text-gray-400">
                        <p>Date : {tutoring.date}</p>
                        <p>Ville: {tutoring.city}</p>
                    </div>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                    {tutoring.description}
                    </p>
                    <div className="font-normal text-gray-700 dark:text-gray-400">
                        <p>Matière : {tutoring.subject}</p>
                        <p>Niveau scolaire : {tutoring.school_level}</p>
                        <p>Disponibilité : {tutoring.disponibility}</p>
                    </div>
                    <div className="flex justify-center gap-4">
                        <Button className="w-24" onClick={() => navigate(`/tutoring`)} >Retour</Button>
                        <Button className="w-24" color="warning">Modifier</Button>
                        <Button className="w-24" color="failure" onClick={() => setOpenModal(true)}>Supprimer</Button>
                    </div>
                    <DeleteModal openModal={openModal} setOpenModal={setOpenModal} />
                </Card>
            </div>
        </>
    );
}
