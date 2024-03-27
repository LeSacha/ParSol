import { Avatar, Card } from "flowbite-react";
import { CiUser } from "react-icons/ci";
import Image from "next/image";

export default function Mailbox() {
    return (
        <>
            <main className="flex justify-center">
                <Card className="max-w-sm flex mt-12">
                    <div className="mb-2 flex justify-center ">
                        <h1 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Boite de réception</h1>
                    </div>
                    <div className="flow-root">
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                            <li className="py-3 sm:py-4">
                                <div className="flex items-center space-x-4">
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
                                </div>
                            </li>
                            <li className="py-3 sm:py-4">
                                <div className="flex items-center space-x-4">
                                    <div className="shrink-0">
                                        <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        {/* <Image
                  alt="Bonnie image"
                  height="32"
                  src="/images/people/profile-picture-3.jpg"
                  width="32"
                  className="rounded-full"
                /> */}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Bonnie Green</p>
                                        <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3 
                                            </span>
                                    </div>
                                </div>
                            </li>
                            <li className="py-3 sm:py-4">
                                <div className="flex items-center space-x-4">
                                    <div className="shrink-0">
                                        <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        {/* <Image
                  alt="Michael image"
                  height="32"
                  src="/images/people/profile-picture-2.jpg"
                  width="32"
                  className="rounded-full"
                /> */}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Michael Gough</p>
                                        <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3 
                                            </span>
                                    </div>
                                </div>
                            </li>
                            <li className="py-3 sm:py-4">
                                <div className="flex items-center space-x-4">
                                    <div className="shrink-0">
                                        <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        {/* <Image
                  alt="Lana image"
                  height="32"
                  src="/images/people/profile-picture-4.jpg"
                  width="32"
                  className="rounded-full"
                /> */}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Lana Byrd</p>
                                        <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3 
                                            </span>
                                    </div>
                                </div>
                            </li>
                            <li className="pb-0 pt-3 sm:pt-4">
                                <div className="flex items-center space-x-4">
                                    <div className="shrink-0">
                                        <Avatar img="/images/people/profile-picture-5.jpg" alt="avatar of Jese" rounded />
                                        {/* <Image
                  alt="Thomas image"
                  height="32"
                  src="/images/people/profile-picture-5.jpg"
                  width="32"
                  className="rounded-full"
                /> */}
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Thomes Lean</p>
                                        <p className="truncate text-sm text-gray-500 dark:text-gray-400">L'aperçu du dernier message</p>
                                    </div>
                                    <div className="flex flex-col items-center">
                                        <p>15:03</p>
                                            <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                                                3 
                                            </span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </Card>
            </main>
        </>
    )
}