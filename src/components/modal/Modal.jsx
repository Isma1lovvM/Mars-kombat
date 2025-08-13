import React, { useState } from 'react'
import coin from "../../assets/marsCoin1.png"
import { IoMdCloseCircleOutline } from "react-icons/io";
import "./modal.css"


function Modal({modal, setModal, count, setCount, setClickU}) {

  const [chekBtn1, setChekBtn1] = useState(JSON.parse(localStorage.getItem("chekBtn1")))
  localStorage.setItem("chekBtn1", JSON.stringify(chekBtn1))

  const [chekBtn2, setChekBtn2] = useState(JSON.parse(localStorage.getItem("chekBtn2")))
  localStorage.setItem("chekBtn2", JSON.stringify(chekBtn2))

  const [chekBtn3, setChekBtn3] = useState(JSON.parse(localStorage.getItem("chekBtn3")))
  localStorage.setItem("chekBtn3", JSON.stringify(chekBtn3))

  const handleCheck = () => {
    if(count >= 100) {
      setCount(prev => prev - 100)
      setClickU(2)
      setChekBtn1(true)
    }
  }

  const handleCheck2 = () => {
    if(count >= 200) {
      setCount(prev => prev - 200)
      setClickU(3)
      setChekBtn2(true)
    }
  }

  const handleCheck3 = () => {
    if(count >= 300) {
      setCount(prev => prev - 300)
      setClickU(4)
      setChekBtn3(true)
    }
  }


  return (
    <div className="modalContainer">
      <button className='close' onClick={() =>  setModal(false)}><IoMdCloseCircleOutline /></button>

          <button disabled={chekBtn1} onClick={handleCheck} className="lvl1">
            <h3>Lvl 1</h3>
            <div>
              +1 
              <img width={30} src={coin} alt="" />
            </div>
            <div>
              -100 
              <img width={30} src={coin} alt="" />
            </div>
          </button>

          <button disabled={chekBtn2} onClick={handleCheck2} className="lvl1">
            <h3>Lvl 2</h3>
            <div>
              +2 
              <img width={30} src={coin} alt="" />
            </div>
            <div>
              -200 
              <img width={30} src={coin} alt="" />
            </div>
          </button>

          <button disabled={chekBtn3} onClick={handleCheck3} className="lvl1">
            <h3>Lvl 3</h3>
            <div>
              +3 
              <img width={30} src={coin} alt="" />
            </div>
            <div>
              -300 
              <img width={30} src={coin} alt="" />
            </div>
          </button>
    </div>
  )
}

export default Modal