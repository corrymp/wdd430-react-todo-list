import TodoItem from './TodoItem';
const TodoList = ({ todos, toggleTodo, deleteTodo }) => (
    <ul className='list'>
        {todos.length === 0 && 'None!'}
        {todos.map(todo => <TodoItem key={todo.id} {...todo} toggle={toggleTodo} del={deleteTodo} />)}
    </ul>
);
export default TodoList;
