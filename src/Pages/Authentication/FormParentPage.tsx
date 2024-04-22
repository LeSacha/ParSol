import { Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function FormParent() {
    const { register, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log("🚀 ~ onSubmit ~ data:", data);
    };

    const navigate = useNavigate();
    return (
        <main className="flex flex-col h-screen ">
            <div className="flex flex-col  h-[100%] gap-[15%]  items-center">
                <div className="mt-[5%]">
                    <h1 className="text-xl">VOTRE PROFIL PARENT</h1>
                </div>

                <form
                    className="flex max-w-md flex-col  w-[40%] gap-10"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="lastname" value="Votre Nom" />
                        </div>
                        <TextInput
                            id="lastname"
                            type="name"
                            required
                            {...register("lastname")}
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="firstname" value="Votre Prénom" />
                        </div>
                        <TextInput
                            id="firstname"
                            type="name"
                            required
                            {...register("firstname")}
                        />
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        Enregistrer vos enfants
                        <Button
                            className="w-1/2 "
                            type="submit"
                            onClick={() =>
                                navigate("/authentication/addChildren")
                            }
                        >
                            Ajouter
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button className="w-1/2 " type="submit">
                            Enregistrer
                        </Button>
                        <Button className="w-1/2 " type="submit">
                            Supprimer
                        </Button>
                    </div>
                </form>
            </div>
        </main>
    );
}
