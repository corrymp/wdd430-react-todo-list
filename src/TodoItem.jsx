const TodoItem = ({ title, desc, id, completed, toggle, del }) => (
    <li>
        <label>
            <input type='checkbox' checked={completed} onChange={e => toggle(id, e.target.checked)} />
            {title}
        </label>
        {desc ? (
            <details>
                <summary>{(s => s.length < 9 ? s : s.trim() + '...')(desc.slice(0, 9))}</summary>
                <span>{desc}</span>
            </details>
        ) : ''}
        <button className='btn btn-danger' onClick={() => del(id)}>Delete</button>
    </li>
);

export default TodoItem;
