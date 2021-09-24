import React from 'react'
import "./style.css"
const UseState = () => {
    // const initialState=10;
    const [myNum, setMyNum] = React.useState(0);
    return (
        <>
            <div className="center_div">
                <p>{myNum}</p>
                <div class="button2" onClick={()=>setMyNum(myNum+1)}>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    HOVER ME
                </div>
                <div class="button2">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    HOVER ME
                </div>
            </div>
        </>
    )
}

export default UseState
