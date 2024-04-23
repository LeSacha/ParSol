import React, { useEffect } from "react";
import { Card, TextInput } from "flowbite-react";
import { AiOutlineSend } from "react-icons/ai";
import { VscSmiley } from "react-icons/vsc";
import { FaRegUserCircle } from "react-icons/fa";

export default function Chat() {

    return (
        <>
            <div className="flex items-center justify-center gap-1">
                <FaRegUserCircle />
                <h1>Denny Suarez</h1>
            </div>
            <main className="flex flex-col-reverse bg-gray-100 max-h-full h-full overflow-y-auto">

                <div>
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
            </div>
        </>
    );
}
