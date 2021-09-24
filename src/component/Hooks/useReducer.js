import React, {useState, useEffect} from "react";
import "./style.css";

const UseReducer = () => {
  // const initialData = 15;
  const [myNum, setMyNum] = useState(0);
  console.log(myNum);
  useEffect(()=>{
      console.log("Hi");
      document.title=`Chats(${myNum})`
  })

  return (
    <>
      <div className="center_div">
        <p>{myNum}</p>
        <div class="button2" onClick={() => setMyNum(myNum + 1) }>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          INCR
        </div>
        <div
          class="button2"
          onClick={() => (myNum > 0 ? setMyNum(myNum - 1) : setMyNum(0))}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          DECR
        </div>
      </div>
    </>
  );
};

export default UseReducer;