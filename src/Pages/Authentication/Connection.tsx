import { Button, Label, TextInput } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { logIn } from "../../services/api/user";
export default function ConnectionPage() {
    const schema = yup
        .object({
            email: yup.string().required("le champ doit être complété"),
            password: yup
                .string()
                .min(6, "le mot de passe doit contenir au moins 6 caractères")
                .required(),
        })
        .required();

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = async (data: any) => {
        console.log(data);
        try {
            const response = await logIn(data);
            console.log("🚀 ~ onSubmit ~ response:", response);
            //Récupere le token dans response

            const tokenResponse = response.token;
            console.log(tokenResponse);

            //Stocke dans le local storage avec clé nommée accessToken
            const newToken = localStorage.setItem("accessToken", tokenResponse);
            localStorage.setItem("refreshToken", response.refreshToken);
            console.log(newToken);

            //Stocker les infos de l'utilisateur connecté soit dans le localStorage soit dans le useContext

            //Tester si response.user.isCompleted. Si ok, orientez vers la page profil sinon envoyer vers formulaire.
            if(response.token){navigate("/")}
            //Si user.role = parent => formparent / asso => formasso
        } catch (error) {
            console.log(error);
        }
    };
    return (
        <>
            <main className="flex flex-col h-screen ">
                <div className="flex flex-col  h-[100%] gap-10 justify-center items-center">
                    <div>
                        <h1 className="">CONNEXION</h1>
                    </div>

                    <form
                        className="flex flex-col w-[40%] gap-4 "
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
                                    htmlFor="password"
                                    value="Votre mot de passe:"
                                />
                            </div>
                            <TextInput
                                id="password"
                                type="password"
                                {...register("password")}
                            />
                            <p>{errors.password?.message}</p>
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
                    <div>
                        <p>Mot de passe oublié ?</p>
                        <Button
                            className="m-auto"
                            onClick={() =>
                                navigate("/authentication/ForgottenPassword")
                            }
                        >
                            Cliquez ici
                        </Button>
                    </div>
                </div>
            </main>
        </>
    );
}
