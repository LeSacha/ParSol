import { Button, Label, TextInput } from "flowbite-react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";

export default function ForgottenPassword() {
    const schema = yup
        .object({
            newpassword1: yup
                .string()
                .min(6, "le mot de passe doit contenir au moins 6 caractères")
                .required(),
            newpassword2: yup
                .string()
                .required("le champ doit être complété")
                .oneOf(
                    [yup.ref("newpassword1")],
                    "les mots de passe doivent correspondre"
                ),
        })
        .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = (data: any) => console.log(data);

    return (
        <>
            <main className="flex flex-col h-screen ">
                <div className="flex flex-col  h-[100%] gap-10 justify-center items-center">
                    <div>
                        <h1 className="">CHANGEMENT DE MOT DE PASSE</h1>
                    </div>

                    <form
                        className="flex flex-col w-[40%] gap-4  "
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        <div>
                            <div className="mb-2 block">
                                <Label
                                    htmlFor="newpassword1"
                                    value="Votre nouveau mot de passe:"
                                />
                            </div>
                            <TextInput
                                id="newpassword1"
                                type="password"
                                placeholder=""
                                {...register("newpassword1")}
                            />
                            <p>{errors.newpassword1?.message}</p>
                        </div>
                        <div>
                            <div className="mb-2 block">
                                <Label
                                    htmlFor="newpassword2"
                                    value="Confirmer votre nouveau mot de passe:"
                                />
                            </div>
                            <TextInput
                                id="newpassword2"
                                type="password"
                                {...register("newpassword2")}
                            />
                            <p>{errors.newpassword2?.message}</p>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <Button className="w-1/2" type="submit">
                                Confirmer
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}
