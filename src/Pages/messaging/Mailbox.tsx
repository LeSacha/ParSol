import { Avatar, Card } from "flowbite-react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../contexts/userContext";
import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMailBox } from "../../services/api/messaging";

export default function Mailbox() {

    const navigate = useNavigate();

    const user = useContext(UserContext)
    const userId = user?.id

    const { data, isSuccess } = useQuery({
        queryKey: ["chat", userId],
        queryFn: () => getMailBox(),
    });
    console.log("🚀 ~ Mailbox ~ data:", data)
 
    function handleDetailClick(id: number) {
        navigate(`/mailbox/chat${id}`);
    }
    

    return (

        <>
            <main>
                <Card className="flex mt-12 w-full">
                    <div className="mb-2 flex justify-center">
                        <h1 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Boite de réception</h1>
                    </div>
                    <div className="flow-root">
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                            {isSuccess && data.chatList.map((chat: any, index: number) => (
                                <div key={index} className="">
                                    <li className="py-3 sm:py-4">
                                        <Link to={`/mailbox/chat/${chat.id}`} onClick={() => handleDetailClick(chat.id)}>
                                            <a className="flex items-center space-x-4">
                                                <div className="shrink-0">
                                                    <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                                                        {chat.name}
                                                    </p>
                                                    <p className="truncate text-sm text-gray-500 dark:text-gray-400"> {chat.messages[chat.messages.length - 1].message}</p>
                                                </div>
                                                <div className="flex flex-col items-center">
                                                    {new Date(chat.messages[chat.messages.length - 1].created_at).toLocaleTimeString()}
                                                    <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                        3
                                                    </span>
                                                </div>
                                            </a>
                                        </Link>
                                    </li>
                                </div>
                            ))}
                        </ul>
                    </div>
                </Card>

                {/* <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li>
                            <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li>
                            <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li>
                            <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li>
                            <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li>

                            <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li>
                            <li className="py-3 sm:py-4">
                                <Link to={"/mailbox/chat"} >
                                    <a className="flex items-center space-x-4">
                                        <div className="shrink-0">
                                            <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Neil Sims</p>
                                            <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3
                                            </span>
                                        </div>
                                    </a>
                                </Link>
                            </li> */}
                {/* </ul>
                    </div>
                </Card> */}
            </main>
        </>
    )
}