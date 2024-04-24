import { Button, Label, Select, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";

export default function AddChildren() {
    const { register, handleSubmit } = useForm();

    const onSubmit = (data: any) => {
        console.log("🚀 ~ onSubmit ~ data:", data);
    };
    return (
        <main className="flex flex-col h-screen ">
            <div className="flex flex-col  h-[100%] gap-[15%]  items-center">
                <div className="mt-[5%]">
                    <h1 className="text-xl">VOS ENFANTS</h1>
                </div>

                <form
                    className="flex max-w-md flex-col gap-4 w-[40%]"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="lastname" value="Son Nom" />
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
                            <Label htmlFor="firstname" value="Son Prénom" />
                        </div>
                        <TextInput
                            id="firstname"
                            type="name"
                            required
                            {...register("firstname")}
                        />
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label
                                htmlFor="dateofbirth"
                                value="Sa date de naissance"
                            />
                        </div>
                        <TextInput
                            id="dateofbirth"
                            type="date"
                            required
                            {...register("dateofbirth")}
                        />
                    </div>
                    <div className="max-w-md">
                        <div className="mb-2 block">
                            <Label
                                htmlFor="grade"
                                value="Sa classe"
                                {...register("grade")}
                            />
                        </div>
                        <Select id="countries" required>
                            <option>CP</option>
                            <option>CE1</option>
                            <option>CE2</option>
                            <option>CM1</option>
                            <option>CM2</option>
                            <option>6è</option>
                            <option>5è</option>
                            <option>4è</option>
                            <option>3è</option>
                        </Select>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        Enregistrer cet enfant
                        <Button className="w-1/2 " type="submit">
                            Ajouter
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button className="w-1/2 " type="submit">
                            Enregistrer
                        </Button>
                        <Button className="w-1/2 " type="submit">
                            Modifier
                        </Button>
                    </div>
                </form>
            </div>
        </main>
    );
}
