import { useForm } from "react-hook-form";
import { Button, Label, Select, TextInput, Textarea } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function TutoringAddPage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

const navigate = useNavigate();

  return (
    <>
      <h1 className="text-3xl ">Créer un soutien</h1>
      <form onSubmit={handleSubmit((data) => console.log(data))}>
        <div className="flex max-w-md flex-col gap-4 m-auto mt-6">
            <div>
                <div className="mb-2 block">
                <Label htmlFor="title" value="Titre de l'annonce :" />
                </div>
                <TextInput id="title" type="text" sizing="sm" />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="category" value="Catégorie" />
                </div>
                <Select id="category" required>
                    <option>Soutien scolaire</option>
                    <option>Annonce</option>
                </Select>
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="date" value="Date :" />
                </div>
                <TextInput id="date" type="date" sizing="md" />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="large" value="Large input" />
                </div>
                <TextInput id="large" type="text" sizing="lg" />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="school_level" value="Niveau scolaire :" />
                </div>
                <Select id="school_level" required>
                    <option>CP</option>
                    <option>CE1</option>
                    <option>CE2</option>
                    <option>CM1</option>
                    <option>CM2</option>
                    <option>6ème</option>
                    <option>5ème</option>
                    <option>4ème</option>
                    <option>3ème</option>
                </Select>
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="subject" value="Matière :" />
                </div>
                <Select id="subject" required>
                    <option>Français</option>
                    <option>Maths</option>
                    <option>Anglais</option>
                    <option>Espagnol</option>
                    <option>Histoire</option>
                    <option>Sciences</option>
                    <option>Flute</option>
                </Select>
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="disponobility" value="Disponibilités :" />
                </div>
                <Select id="disponobility" required>
                    <option>Lundi</option>
                    <option>Mardi</option>
                    <option>Mercredi</option>
                    <option>Jeudi</option>
                    <option>Vendredi</option>
                    <option>Week end</option>
                </Select>
            </div>
            <div className="max-w-md">
                <div className="mb-2 block">
                <Label htmlFor="comment" value="Your message" />
                </div>
                <Textarea id="comment" placeholder="Leave a comment..." required rows={4} />
            </div>
            <div className="flex justify-center gap-4">
                <Button className="w-24" color="gray" onClick={() => navigate("/tutoring")}>Retour</Button>
                <Button className="w-24">Envoyer</Button>
            </div>
        </div>
        

        {/* register your input into the hook by invoking the "register" function */}
        <input defaultValue="test" {...register("example")} />
        {/* include validation with required or other standard HTML validation rules */}
        <input {...register("exampleRequired", { required: true })} />
        {/* errors will return when field validation fails */}
        {errors.exampleRequired && <span>This field is required</span>}
        <input type="submit" />
      </form>
    </>
  );
}
