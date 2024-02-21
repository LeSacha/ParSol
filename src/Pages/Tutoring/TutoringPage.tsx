import { getTutorings } from "../../services/api/tutoring";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button, Card, Datepicker, Label, Select } from "flowbite-react";
import { FaPlus } from "react-icons/fa6";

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
        <div className="flex flex-col w-4/5 m-auto gap-4">
            <div className="mt-4 flex justify-between gap-8">
                <Button> Afficher mes soutiens</Button>
                <Button className="" onClick={() => navigate("/tutoring/add")}><FaPlus className="mr-2" /> Créer une annonce</Button>
            </div>

            <div className="flex flex-wrap justify-between">
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="date" value="Date" />
                    </div>
                    <Datepicker weekStart={1} />
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="price" value="Prix" />
                    </div>
                    <Select id="price" required className="w-28">
                    <option>Gratuit</option>
                    <option>Payant</option>
                    </Select>
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="localisation" value="Lieu " />
                    </div>
                    <Select id="localisation" required className="w-28">
                    <option>Autour de moi</option>
                    <option>Mon établissement</option>
                    <option>Ma ville</option>
                    </Select>
                </div>
                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="school" value="Niveau scolaire" />
                    </div>
                    <Select id="school" required className="w-28">
                        <option>CP</option>
                        <option>CE1</option>
                        <option>CE2</option>
                        <option>CM1</option>
                        <option>CM2</option>
                        <option>6e</option>
                        <option>5e</option>
                        <option>4e</option>
                        <option>3e</option>
                    </Select>
                </div>

                <div className="max-w-md">
                    <div className="mb-2 block">
                    <Label htmlFor="school" value="Matière" />
                    </div>
                    <Select id="school" required className="w-28">
                        <option>Français</option>
                        <option>Maths</option>
                        <option>Espagnol</option>
                        <option>Sciences</option>
                    </Select>
                </div>
            </div>

            <div className="flex justify-center mt-2">
                <Button color="success" pill> Appliquer </Button>
            </div>
        </div>

      {/* Affichage de la liste des soutiens scolaires  */}
        <div className="flex flex-wrap justify-center gap-4 m-auto mt-6">
            {data?.map((tutoring: any, index: number) => (
                <div key={index} className="max-w-md max-h-full">
                  <Card className=" w-[350px] h-full md:w-[450px]" >
                    <div className="flex justify-center">
                        <img src={tutoring.picture} className="object-cover w-full h-48"/>
                    </div>
                    <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {tutoring.title}
                    </h5>
                    <div className=" flex justify-between font-normal text-gray-700 dark:text-gray-400">
                        <p>Ville: {tutoring.city}</p>
                    </div>
                    <div className="font-normal text-gray-700 dark:text-gray-400">
                        <p>Matière : {tutoring.info.subject}</p>
                        <p>Niveau scolaire : {tutoring.info.school_level}</p>
                    </div>
                    <Button className="w-24 m-auto"onClick={() => navigate(`/tutoring/details/${tutoring.id}`)}> Détails</Button>
                  </Card>
                </div>
            ))} 
        </div>
    </>
  );
}
