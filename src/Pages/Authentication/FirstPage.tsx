import { Button } from "flowbite-react";
import { useNavigate } from "react-router-dom";

export default function FirstPage() {
    const navigate = useNavigate();

    return (
        <>
            <main className=" flex flex-col h-screen   ">
                <div className=" flex-auto my-[5%]   text-3xl text-center">
                    PARENTS SOLIDAIRES
                </div>

                <div className=" flex-auto mx-[20%] text-xl text-center">
                    Bienvenue sur Parents Solidaires ! L'application dédiée aux
                    parents d'élèves pour simplifier leur vie au quotidient.
                    Connectez-vous ou créez un compote dès maintenant pour
                    accèder à un monde d'opportunités pour vous et votre enfant.
                    Notre plateforme offre un ensemble complet de
                    fonctionnalités pour vous aider à organiser, communiquer et
                    collaborer éfficacement avec d'autres parents d'élèves.
                </div>

                <div className="flex-1 justify-center">
                    <Button
                        className="w-1/3 m-auto  "
                        onClick={() => navigate("/authentication/ChoicePage")}
                    >
                        Entrer
                    </Button>
                </div>
                <div className="flex-auto flex-col  ">
                    <div className="  mx-[20%] text-center">
                        Vous avez déjà un compte ?
                    </div>
                    <div>
                        <Button
                            className=" w-1/3 m-auto"
                            onClick={() =>
                                navigate("/authentication/Connection")
                            }
                        >
                            Se connecter
                        </Button>
                    </div>
                </div>
            </main>
        </>
    );
}
