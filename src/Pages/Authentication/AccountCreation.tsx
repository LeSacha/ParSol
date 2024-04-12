import { Button, Label, TextInput } from "flowbite-react";
import { useNavigate, useParams } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";

export default function AccountCreation() {
    const { role } = useParams();

    const schema = yup
        .object({
            email: yup.string().required("Le champ doit être complété"),
            password1: yup
                .string()
                .min(6, "le mot de passe doit contenir au moins 6 caractères")
                .required(),
            password2: yup
                .string()
                .required("le champ doit être complété")
                .oneOf(
                    [yup.ref("password1")],
                    "les mots de passe doivent correspondre"
                ),
            role: yup.string().required(),
        })
        .required();

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { role },
    });

    const onSubmit = (data: any) => console.log(data);
    return (
        <main className="flex flex-col h-screen ">
            <div className="flex flex-col  h-[100%] gap-10 justify-center items-center">
                <div>
                    <h1 className="">CREER VOTRE COMPTE</h1>
                </div>

                <form
                    className="flex flex-col w-[40%] gap-4  "
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <div>
                        <div className="mb-2 block">
                            <Label htmlFor="email" value="Votre email:" />
                        </div>
                        <TextInput
                            id="email"
                            type="email"
                            placeholder=""
                            {...register("email")}
                        />
                        <p>{errors.email?.message}</p>
                    </div>
                    <div>
                        <div className="mb-2 block">
                            <Label
                                htmlFor="password1"
                                value="Votre mot de passe:"
                            />
                        </div>
                        <TextInput
                            id="password1"
                            type="password"
                            {...register("password1")}
                        />
                        <p>{errors.password1?.message}</p>
                    </div>
                    <input type="hidden" {...register("role")} value={role} />
                    <div>
                        <div className="mb-2 block">
                            <Label
                                htmlFor="password2"
                                value="Confirmer votre mot de passe:"
                            />
                        </div>
                        <TextInput
                            id="password2"
                            type="password"
                            {...register("password2")}
                        />
                        <p>{errors.password2?.message}</p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <Button
                            className="w-1/2 "
                            onClick={() => navigate("")}
                            type="submit"
                        >
                            Confirmer
                        </Button>
                    </div>
                </form>
            </div>
        </main>
    );
}
