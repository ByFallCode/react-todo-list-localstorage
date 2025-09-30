import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
    id: number;
    text: string;
    priority: Priority;
    done?: boolean;
};

function App() {
    const savedTodos = localStorage.getItem("todos");
    const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
    const [todos, setTodos] = useState<Todo[]>(initialTodos);
    const [input, setInput] = useState<string>("");
    const [priority, setPriority] = useState<Priority>("Moyenne");
    const [filter, setFilter] = useState<Priority | "Tous">("Tous");

    const deleteTodo = (id: number) => {
        const newTodos = todos.filter((todo) => todo.id !== id);
        setTodos(newTodos);
    };

    const revertDoneTodo = (id: number) => {
        todos.map((todo) => {
            if (todo.id === id) {
                todo.done = false;
            }
            return !todo.done;  
        });
        console.log("Todos après mise à jour :",todos);
        setTodos([...todos]);
    }

    useEffect(() => {
        console.log("Todos mis à jour :", todos);
        
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addNewTodo = () => {
        if (input.trim() === "") return;
        const newTodo: Todo = {
            id: Date.now(),
            text: input,
            priority,
            done: false
        };
        const newTodos = [newTodo, ...todos];
        setTodos(newTodos);
        setInput("");
        setPriority("Moyenne");
    };

    let filteredTodos: Todo[] = [];

    if (filter === "Tous") {
        filteredTodos = todos;
    } else {
        filteredTodos = todos.filter((todo) => todo.priority === filter);
    }

    const urgentCount = todos.filter(
        (todo) => todo.priority === "Urgente"
    ).length;
    const mediumCount = todos.filter(
        (todo) => todo.priority === "Moyenne"
    ).length;
    const lowCount = todos.filter((todo) => todo.priority === "Basse").length;
    const totalCount = todos.length;

    const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

    function toggleSelectTodo(id: number) {
        const newSelectedTodos = new Set(selectedTodos);
        if (newSelectedTodos.has(id)) {
            newSelectedTodos.delete(id);
        } else {
            newSelectedTodos.add(id);
        }
        setSelectedTodos(newSelectedTodos);
    }

    function finishedSelected() {
        todos.map((todo) => {
            if (selectedTodos.has(todo.id)) {
                todo.done = true;
            }
            return !todo.done;  
        });
        console.log("Todos après mise à jour :",todos);
        setTodos([...todos]);
        setSelectedTodos(new Set());
    }

    return (
        <div className="flex justify-center">
            <div className="w-1/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2x1">
                <div className="flex gap-4">
                    <input
                        type="text"
                        className="input w-full"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ajouter une tâche"
                    />
                    <select
                        className="select w-full"
                        value={priority}
                        onChange={(e) =>
                            setPriority(e.target.value as Priority)
                        }
                        name=""
                        id=""
                    >
                        <option value="Urgente">Urgente</option>
                        <option value="Moyenne">Moyenne</option>
                        <option value="Basse">Basse</option>
                    </select>
                    <button className="btn btn-primary" onClick={addNewTodo}>
                        Ajouter
                    </button>
                </div>
                <div className="space-y-2 flex-1 h-fit">
                    <div className="flex justify-between">
                        <div className="flex flex-wrap gap-4">
                            <button
                                className={`btn btn-soft ${
                                    filter === "Tous" ? "btn-primary" : ""
                                }`}
                                onClick={() => setFilter("Tous")}
                            >
                                Tous ({totalCount})
                            </button>
                            <button
                                className={`btn btn-soft ${
                                    filter === "Urgente" ? "btn-error" : ""
                                }`}
                                onClick={() => setFilter("Urgente")}
                            >
                                Urgente ({urgentCount})
                            </button>
                            <button
                                className={`btn btn-soft ${
                                    filter === "Moyenne" ? "btn-warning" : ""
                                }`}
                                onClick={() => setFilter("Moyenne")}
                            >
                                Moyenne ({mediumCount})
                            </button>
                            <button
                                className={`btn btn-soft ${
                                    filter === "Basse" ? "btn-success" : ""
                                }`}
                                onClick={() => setFilter("Basse")}
                            >
                                Basse ({lowCount})
                            </button>
                        </div>
                        <button
                            className="btn btn-primary"
                            disabled={selectedTodos.size === 0}
                            onClick={finishedSelected}
                          >
                          Finir la sélection ({selectedTodos.size})
                        </button>
                    </div>
                    {filteredTodos.length > 0 ? (
                        <ul className="divide-y divide-primary/20">
                            {filteredTodos.map((todo) => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    onDelete={() => deleteTodo(todo.id)}
                                    isSelected={selectedTodos.has(todo.id)}
                                    onToggleSelect={toggleSelectTodo}
                                    revertDoneTodo={() => revertDoneTodo(todo.id)}
                                />
                            ))}
                        </ul>
                    ) : (
                        <div className="flex justify-center items-center flex-col p-5">
                            <Construction
                                strokeWidth={1}
                                className="w-40 h-40 text-primary"
                            />
                            <p className="text-lg">Aucune tâche à afficher</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
