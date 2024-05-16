import React, { useContext, useEffect, useState } from "react";
import { Card, TextInput } from "flowbite-react";
import { AiOutlineSend } from "react-icons/ai";
import { VscSmiley } from "react-icons/vsc";
import { FaRegUserCircle } from "react-icons/fa";
import { UserContext } from "../../contexts/userContext";
import { useQuery } from "@tanstack/react-query";
import { getChat, getInfo, sendMessage } from "../../services/api/messaging";
import { useParams } from "react-router-dom";


export default function Chat() {

    const user = useContext(UserContext)
    console.log("🚀 ~ Chat ~ user:", user)
    const userId = user?.id

    const { id } = useParams();

    // Convertir l'ID en nombre
    const chatId = parseInt(id || "")
    console.log("🚀 ~ Chat ~ chatId:", chatId)


    const { data, isSuccess } = useQuery({
        queryKey: ["chat", `id:${chatId}`],
        queryFn: () => getChat(chatId),
    });

    //Récupération du premier utilisateur 

    const { data: userData } = useQuery({
        queryKey: ["user", `userId:${userId}`],
        queryFn: () => getInfo(userId || 0),
    });

    console.log("🚀 ~ Chat ~ userData:", userData)

    // Après avoir récupéré les données du chat on récupére le 2eme utilisateur
    const otherUserId = data.chat.users.find((user: any) => user.userId !== userId)?.userId;

    const { data: otherUserData } = useQuery({
        queryKey: ["user", `userId:${otherUserId}`],
        queryFn: () => getInfo(otherUserId || 0),
    });
    console.log("🚀 ~ Chat ~ otherUserData:", otherUserData);

    const [messageInput, setMessageInput] = useState(""); //stocker le message

    const handleMessageSend = async () => {
        try {
            console.log("userId:", userId);
            console.log("chatId:", chatId);

            if (userId !== undefined) {
                await sendMessage(messageInput, userId, chatId);
                setMessageInput(""); // Pour effacer le input a l'envoie
            }

        } catch (error) {
            console.error("Erreur lors de l'envoi du message :", error);
        }
    };


    console.log("🚀 ~ Chat ~ data:", data)
    return (

        <>
            {isSuccess && data && data.chat && (
                <div className="flex items-center justify-center gap-1">
                    <FaRegUserCircle />
                    <h1>{data.chat.name}</h1>
                </div>
            )}

            <main className="flex flex-col-reverse bg-gray-100 max-h-full h-full overflow-y-auto">
                <div>
                    <div className="overflow-y-auto mb-2">
                        {isSuccess && data && data.chat && data.chat.messages.map((message: any) => (
                            <div key={message.id} className={`flex ${message.userId === userId ? 'items-end' : 'items-start'} flex-col mb-2 mt-2`}>
                                <Card className={`max-w-sm ${message.userId === userId ? 'bg-gray-100' : 'bg-blue-100'}`}>
                                    <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                                        {message.userId === userId ? userData?.parent?.firstname + " (moi)" : message.userId === otherUserId ? otherUserData?.parent?.firstname : ""}
                                    </h5>
                                    <p className="font-normal text-gray-700 dark:text-gray-400">
                                        {message.message}
                                    </p>
                                    <p className="text-gray-400 flex justify-end">
                                        {message.created_at.split('T')[1].slice(0, 5)}
                                    </p>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            <div className="">
                <form className="bg-white p-4 rounded-lg mb-2">
                    <div className="flex items-center">
                        <VscSmiley style={{ fontSize: "2rem" }} className="flex-2 mr-2" />
                        <TextInput id="small" type="text" sizing="sm" className="flex-1" value={messageInput} onChange={(e) => setMessageInput(e.target.value)} />
                        <AiOutlineSend onClick={handleMessageSend} style={{ fontSize: "2rem" }} className="flex-2 ml-2" />
                    </div>
                </form>
            </div>
        </>
    );
}




{/* <div>
<div className="overflow-y-auto mb-2">
    <div className="flex flex-col items-start mb-2 mt-2">
        <Card className="max-w-sm bg-blue-100 ">
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Denny Suarez
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
            </p>
            <p className="text-gray-400 flex justify-end">12:12</p>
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
            <p className="text-gray-400 flex justify-end">12:12</p>
        </Card>
    </div>
    <div className="flex flex-col items-start mb-2 mt-2">
        <Card className="max-w-sm bg-blue-100 ">
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Denny Suarez
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
            </p>
            <p className="text-gray-400 flex justify-end">12:12</p>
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
            <p className="text-gray-400 flex justify-end">12:12</p>
        </Card>
    </div>
    <div className="flex flex-col items-start mb-2 mt-2">
        <Card className="max-w-sm bg-blue-100 ">
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Denny Suarez
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
            </p>
            <p className="text-gray-400 flex justify-end">12:12</p>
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
            <p className="text-gray-400 flex justify-end">12:12</p>
        </Card>
    </div>
    <div className="flex flex-col items-start mb-2 mt-2">
        <Card className="max-w-sm bg-blue-100 ">
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                Denny Suarez
            </h5>
            <p className="font-normal text-gray-700 dark:text-gray-400">
                Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.
            </p>
            <p className="text-gray-400 flex justify-end">12:12</p>
        </Card>
    </div>
    <div className="flex items-end flex-col">
        <Card className="max-w-sm bg-gray-100">
            <h5 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                You
            </h5>
            <div className="flex flex-col">
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    I don't remember anything
                </p>
                <p className="text-gray-400 flex justify-end">12:12</p>
            </div>
        </Card>
    </div>

</div>

</div>

</main>
<div className="">
<form className="bg-white p-4 rounded-lg mb-2">
<div className="flex items-center">
    <VscSmiley style={{ fontSize: "2rem" }} className="flex-2 mr-2" />
    <TextInput id="small" type="text" sizing="sm" className="flex-1" />
    <AiOutlineSend style={{ fontSize: "2rem" }} className="flex-2 ml-2" />
</div>
</form>
</div> */}