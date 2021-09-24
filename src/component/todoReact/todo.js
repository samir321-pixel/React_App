import React, { useState } from 'react'
import "./style.css"
const Todo = () => {
    const [inputdata, setInputData] = useState("");
    const [items, setItems] = useState([]);

    const addItem = () => {
        if (!inputdata) {
            alert('Please fill data');
        }
        else {
            const myNewInputData = {
                id: new Date().getTime().toString(),
                name: inputdata
            }
            console.log(myNewInputData)
            setItems([...items, myNewInputData]);
            setInputData("");
        }
    }

    const deleteItem = (index) => {
        const updatedItem = items.filter((curElem) => {
            return curElem.id !== index;

        });
        setItems(updatedItem);
    }

    return (
        <>
            <div className="main-div">
                <div className="child-dev">
                    <figure>
                        <img src="./images/todo.svg" alt="todologo" />
                        <figcaption>Add Your List Here!</figcaption>
                    </figure>
                    <div className="addItems">
                        <input type="text"
                            placeholder="Add Items"
                            className="form-control"
                            value={inputdata}
                            onChange={(event) => setInputData(event.target.value)}
                        />
                    </div>
                    <i className="fa fa-plus add-btn" onClick={addItem}></i>
                </div>

                <div className="showItems">
                    {
                        items.map((curElem, index) => {
                            return (
                                <div className="eachItem" key={index}>
                                    <h3>
                                        {curElem.name}
                                    </h3>
                                    <div className="todo-btn">
                                        <i className="far fa-edit add-btn"></i>
                                        <i className="far fa-trash-alt add-btn" onClick={() => {
                                            deleteItem(curElem.id)
                                        }}></i>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
                <div className="showItems">
                    <button className="btn effect04" data-sm-link-text="remove All">
                        <span>Check List</span>
                    </button>
                </div>
            </div>
        </>
    )
}

export default Todo
