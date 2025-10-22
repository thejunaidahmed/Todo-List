import React from 'react'

function TodoList_Items({ value, indexNum, todoList, setTodoList }) {

    const deleteRow = () => {
        const updatedList = todoList.filter((data, index) => {
            return index !== indexNum;
        })
        setTodoList(updatedList)
    }

    return (
        <div>
            <li>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                    <span className='index'>{`${indexNum + 1})`}</span>
                    <span className="task-text">{value}</span>
                </div>
                <span onClick={deleteRow} className='delete'>&times;</span>
            </li>
        </div>
    )
}

export default TodoList_Items