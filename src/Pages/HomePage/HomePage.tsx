import {
    Banner,
    Button,
    Card,
    Dropdown,
    Label,
    TextInput,
} from "flowbite-react";
import { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import { getTodos } from "../../services/api/todo";
import NavBar from "../../components/NavBar/NavBar";
export default function HomePage() {
    const [todoList, setTodoList] = useState<any>([]);

    useEffect(() => {
        console.log("Je suis dans le useEffect");

        async function loadTodos() {
            const todos = await getTodos();
            setTodoList(todos);
        }

        loadTodos();
    }, []);

    return (
        <>
            {todoList.map((todo: any, index: number) => (
                <div key={index}>{/* <p>{todo.title}</p> */}</div>
            ))}

            <Dropdown label="Dropdown button" dismissOnClick={false}>
                <Dropdown.Item>Dashboard</Dropdown.Item>
                <Dropdown.Item>Settings</Dropdown.Item>
                <Dropdown.Item>Earnings</Dropdown.Item>
                <Dropdown.Item>Sign out</Dropdown.Item>
            </Dropdown>

            <button
                id="dropdownInformationButton"
                data-dropdown-toggle="dropdownInformation"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                type="button"
            >
                Dropdown header{" "}
                <svg
                    className="w-2.5 h-2.5 ms-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                >
                    <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="m1 1 4 4 4-4"
                    />
                </svg>
            </button>

            <div
                id="dropdownInformation"
                className="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700 dark:divide-gray-600"
            >
                <div className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                    <div>Bonnie Green</div>
                    <div className="font-medium truncate">
                        name@flowbite.com
                    </div>
                </div>
                <ul
                    className="py-2 text-sm text-gray-700 dark:text-gray-200"
                    aria-labelledby="dropdownInformationButton"
                >
                    <li>
                        <a
                            href="#"
                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                            Dashboard
                        </a>
                    </li>
                    <li>
                        <a
                            href="#"
                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                            Settings
                        </a>
                    </li>
                    <li>
                        <a
                            href="#"
                            className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                        >
                            Earnings
                        </a>
                    </li>
                </ul>
                <div className="py-2">
                    <a
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white"
                    >
                        Sign out
                    </a>
                </div>
            </div>

            <Banner>
                <div className="flex w-full items-center justify-between border-b border-gray-200 bg-gray-50 p-4 dark:border-gray-600 dark:bg-gray-700">
                    <div className="mx-auto flex w-full flex-shrink-0 items-center sm:w-auto">
                        <form
                            action="#"
                            className="flex w-full flex-col items-center md:flex-row md:gap-x-3"
                        >
                            <Label
                                htmlFor="email"
                                className="mb-2 mr-auto flex-shrink-0 text-sm font-medium text-gray-500 dark:text-gray-400 md:m-0 md:mb-0"
                            >
                                Sign up for our newsletter
                            </Label>
                            <TextInput
                                id="email"
                                placeholder="Enter your email"
                                required
                                type="email"
                            />
                            <Button type="submit">Subscribe</Button>
                        </form>
                    </div>
                    <Banner.CollapseButton
                        color="gray"
                        className="border-0 bg-transparent text-gray-500 dark:text-gray-400"
                    >
                        <HiX className="h-4 w-4" />
                    </Banner.CollapseButton>
                </div>
            </Banner>
            <Card className="max-w-sm overflow-auto">
                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Noteworthy technology acquisitions 2021
                </h5>
                <p className="font-normal text-gray-700 dark:text-gray-400">
                    Here are the biggest enterprise technology acquisitions of
                    2021 so far, in reverse chronological order.
                </p>
            </Card>
        </>
    );
}
