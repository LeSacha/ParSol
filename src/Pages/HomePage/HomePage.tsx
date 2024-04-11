
import { useEffect, useState } from "react";

import { getTodos } from "../../services/api/todo";


export default function HomePage() {
    const [todoList, setTodoList] = useState<any>([]);

    useEffect(() => {
      
        async function loadTodos() {
            const todos = await getTodos();
            console.log("🚀 ~ loadTodos ~ todos:", todos)
            setTodoList(todos);
        }

        loadTodos();
    }, []);

    return (
        <>
            COUCOU C EST NOUS
        </>
    );
}
