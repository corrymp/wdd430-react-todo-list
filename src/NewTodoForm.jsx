import { useState } from 'react';

const FormRow = ({ id, text, value, setValue, optional }) => (
    <div className='form-row'>
        <label htmlFor={id}>{text}{optional ? (<small> (optional)</small>) : ''}</label>
        <input id={id} type="text" onChange={e => setValue(e.target.value)} value={value} />
    </div>
);

export default function NewTodoForm({ adder }) {
    const [newItem, setNewItem] = useState('');
    const [newDesc, setNewDesc] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        if (newItem === '') return;
        adder(newItem, newDesc);
        setNewItem('');
        setNewDesc('');
    };

    return (
        <form onSubmit={handleSubmit} className='new-item-form'>
            <FormRow id='item' text='New Item' value={newItem} setValue={setNewItem} />
            <FormRow id='desc' text='Description' optional={true} value={newDesc} setValue={setNewDesc} />
            <button className='btn'>Add</button>
        </form>
    );
};
