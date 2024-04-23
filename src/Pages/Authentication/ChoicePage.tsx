import { Button } from "flowbite-react";

import { useNavigate } from "react-router-dom";

export default function ChoicePage() {
    const navigate = useNavigate();

    return (
        <body className="flex flex-col h-dvh ">
            <main className="flex flex-col h-full justify-center  gap-20">
                <div className="text-3xl text-center">PARENTS SOLIDAIRES</div>
                <div className="flex h-30% justify-center"></div>
                <div className="flex flex-row m-10 gap-20 max-h-70%  items-center justify-center">
                    {/* Ici, il faut ajouter une condition afin de faire appel soit à un role parent soit à un role asso*/}
                    <Button
                        onClick={() =>
                            navigate("/authentication/signup/parent")
                        }
                        className="h-[200px] w-[200px]"
                        color="gray"
                    >
                        Je suis un parent
                    </Button>

                    <Button
                        onClick={() =>
                            navigate("/authentication/signup/association")
                        }
                        className="h-[200px] w-[200px]"
                        color="gray"
                    >
                        Je suis une association
                    </Button>
                </div>
            </main>
        </body>
    );
}
