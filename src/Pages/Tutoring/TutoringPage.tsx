import { Button, Card, Datepicker, Label, Select } from "flowbite-react";
import { useEffect, useState } from "react";
import { getTutorings } from "../../services/api/tutoring";

export default function TutoringsPage() {
  const [buttonStatus, setButtonStatus] = useState(false);
  const handleClick = () => {
    setButtonStatus(!buttonStatus);
  };

  const [tutorings, setTutorings] = useState([]);

  useEffect(() => {
    async function loadTutorings() {
      const result: any = await getTutorings();
      console.log(result);
      setTutorings(result);
    }
    loadTutorings();
  });

  return (
    <>
    {/* Affichage des filtres */}
      <div className="flex flex-col w-4/5 m-auto gap-4">
        <div className="mt-4 flex justify-between">
          <Button
            onClick={handleClick}
            color={buttonStatus ? "bg-bleuPastel" : "failure"}
          >
            Afficher mes soutiens
          </Button>

          <Button className="bg-bleuPastel">+ Ajouter</Button>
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
              <Label htmlFor="localisation" value="Lieu de la sortie" />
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
              <option>Primaire</option>
              <option>Collège</option>
            </Select>
          </div>

          <div className="max-w-md">
            <div className="mb-2 block">
              <Label htmlFor="school" value="Matière" />
            </div>
            <Select id="school" required className="w-28">
              <option>Français</option>
              <option>Maths</option>
              <option>Maths</option>
              <option>Maths</option>
              <option>Maths</option>
              <option>Maths</option>
            </Select>
          </div>
        </div>

        <div className="flex justify-center mt-2">
          <Button color="success" pill>
            Appliquer
          </Button>
        </div>
      </div>

      {/* Affichage de la liste des soutiens scolaires  */}
      <div className="flex flex-wrap justify-center gap-4 m-auto mt-8">
        {tutorings &&
          tutorings.map((tutoring: any, index: number) => (
            <div key={index}>
              <Card className="" imgSrc={tutoring.picture} horizontal>
                <div className="flex items-baseline justify-between ">
                  <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {tutoring.title}
                  </h5>
                  <p className="font-normal text-gray-700 dark:text-gray-400">
                    Date : {tutoring.date}
                  </p>
                </div>

                <p className="font-normal text-gray-700 dark:text-gray-400">
                  {tutoring.description}
                </p>

                <div className="flex justify-between">
                  <p className="font-normal text-gray-700 dark:text-gray-400">
                    {tutoring.subject}
                  </p>
                  <p className="font-normal text-gray-700 dark:text-gray-400">
                    {tutoring.school_level}
                  </p>
                </div>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                  {tutoring.city}
                </p>

                <div className="flex justify-center gap-4">
                    <Button className="w-24" >Détails</Button>
                    <Button className="w-24" color="warning">Modifier</Button>
                    <Button className="w-24" color="failure">Supprimer</Button>
                </div>
              </Card>
            </div>
          ))}
      </div>
    </>
  );
}
