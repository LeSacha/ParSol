import React, { useEffect } from "react";
import { Card, TextInput } from "flowbite-react";
import { AiOutlineSend } from "react-icons/ai";
import { VscSmiley } from "react-icons/vsc";

export default function Chat() {
    // useEffect(() => {
    //     // Désactiver le défilement lors du montage du composant
    //     disableScroll();

    //     // Réactiver le défilement lors du démontage du composant
    //     return enableScroll;
    // }, []);

    // function disableScroll() {
    //     // Calcule la largeur de la barre de défilement
    //     const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    //     // Ajoute une marge droite pour compenser la barre de défilement
    //     document.body.style.marginRight = `${scrollbarWidth}px`;

    //     // Empêche le défilement de la fenêtre
    //     document.body.style.overflow = 'hidden';
    // }

    // function enableScroll() {
    //     // Supprime la marge droite ajoutée
    //     document.body.style.marginRight = '';

    //     // Active le défilement de la fenêtre
    //     document.body.style.overflow = '';
    // }

    return (
        <>
    
            <main className="flex flex-col-reverse bg-gray-100 h-screen max-h-full">
                <div>
                    <div className="overflow-y-auto mb-2">
                        <div className="flex flex-col items-start mb-2">
                            <Card className="max-w-sm bg-blue-100 ">
                                <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                    Denny Suarez
                                </h5>
                                <p className="font-normal text-gray-700 dark:text-gray-400">
                                    Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
                                </p>
                            </Card>
                        </div>
                        <div className="flex items-end flex-col">
                            <Card className="max-w-sm bg-gray-100 ">
                                <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                    You
                                </h5>
                                <p className="font-normal text-gray-700 dark:text-gray-400">
                                    I don't remember anything
                                </p>
                            </Card>
                        </div>
                    </div>
                    <div className="max-w-1280px mx-auto">
                        <form className="bg-white p-4 rounded-lg mb-2 bottom-0 left-0 right-0 relative">
                            <div className="flex items-center">
                                <VscSmiley style={{ fontSize: "2rem" }} className="flex-2 mr-2" />
                                <TextInput id="small" type="text" sizing="sm" className="flex-1" />
                                <AiOutlineSend style={{ fontSize: "2rem" }} className="flex-2 ml-2" />
                            </div>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}
