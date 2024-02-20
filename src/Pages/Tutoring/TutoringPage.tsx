import { getTutorings } from "../../services/api/tutoring";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import CardList from "../../components/Card/CardList";
import Filters from "../../components/Filters/filters";

export default function TutoringsPage() {
  const navigate = useNavigate();

  //   console.log(fakerTutoring);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['tutorings'],
    queryFn: () => getTutorings(),
  })
   console.log(isLoading);
  
    if (isLoading) return <div>Chargement...</div>;
    if (isError) return <div>Une erreur est survenue</div>;
  
  return (
    <>
        {/* Affichage des filtres */}
        <Filters navigate={navigate}/>

      {/* Affichage de la liste des soutiens scolaires  */}
        <div className="flex flex-wrap justify-center gap-4 m-auto mt-6">
            {data?.map((tutoring: any, index: number) => (
                <div key={index} className="max-w-md max-h-full">
                    <CardList navigate={navigate} tutoring={tutoring} />
                </div>
            ))} 
        </div>
    </>
  );
}
