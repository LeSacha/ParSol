import { Label, TextInput, Select, FileInput, Textarea, Button } from "flowbite-react";
import { useState } from "react";
//import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";


interface AdsContent {
    title: string;
    category: string;
    message: string;
}


export default function AdsCreatePage() {

    const navigate = useNavigate();

    const [form, setForm] = useState<AdsContent>({
        title: "",
        category: "",
        message: "",

    })

    function handleSubmit(e: any) {
        e.preventDefault();
        setForm({ title: "", category: "", message: "" });
        console.log(form)
    }

    function handleChange(evt: any) {
        const { name, value } = evt.target;
        setForm({ ...form, [name]: value })
    }



    return (
        <>
            <div className=" flex flex-col ml-2 mr-2">
                <br />
                <h1 className="mb-4 font-bold text-xl">Publier une annonce</h1>

                <br />
                <form onSubmit={(evt) => handleSubmit(evt)}>
                    <div className="flex max-w-md flex-col gap-4">
                        <div>
                            <div className="mb-2 block">
                                <Label htmlFor="small" value="Titre de l'annonce" />
                            </div>
                            <TextInput onChange={(evt) => handleChange(evt)} id="small" type="text" sizing="sm" name="title" />
                        </div>
                        <div>
                            <div className="mb-2 block">
                                <Label htmlFor="base" value="Catégorie" />
                            </div>
                            <Select onChange={(evt) => handleChange(evt)} id="categorie" name="category" required>
                                <option>Objets trouvés</option>
                                <option>Objets perdus</option>
                                <option>Dons</option>
                                <option>Divers</option>

                            </Select>
                        </div>
                        <div className="max-w-md">
                            <div className="mb-2 block">
                                <Label htmlFor="localisation" value="Localisation" />
                            </div>
                            <Select onChange={(evt) => handleChange(evt)} id="localisation" name="localisation" required>
                                <option>Autour de moi</option>
                                <option>Mon établissement</option>
                                <option>Ma ville</option>
                            </Select>
                        </div>
                        <div>
                            <div>
                                <Label htmlFor="picture" value="Photo" />
                            </div>
                            <FileInput onChange={(evt) => handleChange(evt)} id="picture" name="picture" helperText="SVG, PNG, JPG or GIF (MAX. 800x400px)." />
                        </div>
                        <div className="">
                            <Label htmlFor="description" value="Description" />
                        </div>
                        <Textarea onChange={(evt) => handleChange(evt)} id="description" name="message" placeholder="Détails de votre annonce..." required rows={4} />
                    </div>

                    <div className="mt-2 flex justify-left ml-2 mr-2 gap-4">
                        <Button onClick={() => navigate("/ads")} color="failure">Retour</Button>
                        <Button type="submit">Publier votre annonce</Button>
                    </div>
                </form>
            </div>


        </>
    );
}

