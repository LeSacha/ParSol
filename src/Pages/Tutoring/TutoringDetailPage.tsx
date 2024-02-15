import { useParams } from "react-router-dom";
import { getTutoringById } from "../../services/api/tutoring";
import { Button, Card } from "flowbite-react";
import { useEffect, useState } from "react";

export default function TutoringDetailPage() {
  const { idTutoring } = useParams();
  const [tutoring, setTutoring] = useState({  });

//   console.log(idTutoring);

    useEffect(() => {
        async function getTutoring() {
            try {
                const result: any = await getTutoringById(tutoring);
                setTutoring(result);
                console.log(result);
            } catch (error) {
                console.error("Error loading tutoring:", error);
            }
        }
        getTutoring();
    })
console.log(tutoring);


  return (
    <>
        {idTutoring}

        <Card className="md:w-80" 
            imgSrc={"https://flowbite.com/docs/images/blog/image-1.jpg"}>
            <div className="flex items-baseline justify-between ">
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {  }
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Date : {  }
                </p>
            </div>

            <p className="font-normal text-gray-700 dark:text-gray-400">{  }</p>

            <div className="flex justify-between">
            <p className="font-normal text-gray-700 dark:text-gray-400">{ }</p>
            <p className="font-normal text-gray-700 dark:text-gray-400">{ }</p>
            </div>
            <p className="font-normal text-gray-700 dark:text-gray-400">{ }</p>

            <div className="flex justify-center gap-4">
            <Button className="w-24" color="warning">
                Modifier
            </Button>
            <Button className="w-24" color="failure">
                Supprimer
            </Button>
            </div>
      </Card>
    




    
        {/* ne marche pas, affiche undefined, ne reçoit pas les infos du soutien */}
        {/* {tutoring && (
        <Card className="md:w-80" 
            imgSrc={"https://flowbite.com/docs/images/blog/image-1.jpg"}>
            <div className="flex items-baseline justify-between ">
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {  }
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Date : {  }
                </p>
            </div>

            <p className="font-normal text-gray-700 dark:text-gray-400">{  }</p>

            <div className="flex justify-between">
            <p className="font-normal text-gray-700 dark:text-gray-400">{ }</p>
            <p className="font-normal text-gray-700 dark:text-gray-400">{ }</p>
            </div>
            <p className="font-normal text-gray-700 dark:text-gray-400">{ }</p>

            <div className="flex justify-center gap-4">
            <Button className="w-24" color="warning">
                Modifier
            </Button>
            <Button className="w-24" color="failure">
                Supprimer
            </Button>
            </div>
      </Card>
      )} */}

    </>
  );
}
