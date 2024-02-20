import { useParams } from "react-router-dom";
import { getTutoringById } from "../../services/api/tutoring";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import CardDetail from "../../components/Card/CardDetail";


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
            <CardDetail tutoring={tutoring} navigate={navigate} openModal={openModal} setOpenModal={setOpenModal} />
        </>
    );
}
