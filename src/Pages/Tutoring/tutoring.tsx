import { Button, Card, Datepicker, Label, Select } from "flowbite-react";
import { useState } from "react";

export default function Outings() {
  const [buttonStatus, setButtonStatus] = useState(false);

  const handleClick = () => {
    setButtonStatus(!buttonStatus);
  };

  return (
    <>
      <div className="flex flex-col w-2/3 m-auto gap-4">
        <div className="mt-4 flex justify-between">
          <Button
            onClick={handleClick}
            color={buttonStatus ? "bg-bleuPastel" : "failure"}
          >
            Mes soutiens
          </Button>

          <Button className="bg-bleuPastel">+</Button>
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

          <div className="max-w-md">
            <div className="mb-2 block">
              <Label htmlFor="school" value="Matière" />
            </div>
            <Select id="school" required>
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

      <div className="flex flex-wrap justify-center gap-4 m-auto mt-8">
        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

        <Card
            className=""
            imgSrc="https://th.bing.com/th/id/R.103796a9f6dd03740323dfb14710f250?rik=S67YtI3qkpDsgQ&pid=ImgRaw&r=0"
            horizontal
            >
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
            <div className="flex justify-center gap-4">
                <Button color="warning">Modifier</Button>
                <Button color="failure">Supprimer</Button>
            </div>
        </Card>

       
      </div>
    </>
  );
}
