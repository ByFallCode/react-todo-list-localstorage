import { RotateCcw, Trash } from "lucide-react"

type Priority = 'Urgente' | 'Moyenne' | 'Basse'

type Todo = {
  id: number
  text: string
  priority: Priority,
  done?: boolean
}
type Props = {
  todo: Todo,
  onDelete: () => void,
  isSelected: boolean,
  onToggleSelect: (id: number) => void,
  revertDoneTodo?: () => void
}

const TodoItem = ({ todo, onDelete, isSelected, onToggleSelect, revertDoneTodo }: Props) => {
  return (
    <li className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => onToggleSelect(todo.id)}
            className="checkbox checkbox-sm checkbox-primary"
          />
          <span className={`text-md font-bold ${todo.done ? 'line-through' : ''} `}>{todo.text}</span>
          <span
            className={`badge badge-sm badge-soft
              ${todo.priority === 'Urgente' ? 'badge-error' :
                todo.priority === 'Moyenne' ? 'badge-warning' :
                  'badge-success'
              }`}
          >
            {todo.priority}
          </span>
        </div>
        <div className="flex gap-2">
          {
            todo.done && 
            <button className="btn btn-sm btn-soft btn-success" onClick={revertDoneTodo}>
              <RotateCcw className="w-4 h-4" />
            </button>
          }
          <button className="btn btn-sm btn-soft btn-error" onClick={onDelete}>
            <Trash className="w-4 h-4" />
          </button>
        </div>

      </div>
    </li>
  )
}

export default TodoItem