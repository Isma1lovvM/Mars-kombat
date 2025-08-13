import { useState } from 'react'
import './App.css'
import coinImg from "./assets/marsCoin1.png"
import cosmonaut from "./assets/cosmoCoin.png"
import airdrop from "./assets/airdrop.png"
import energy from "./assets/energy.png"
import { SiBinance } from "react-icons/si";
import { GiStrong } from "react-icons/gi";
import { MdGroups } from "react-icons/md";
import { LiaCoinsSolid } from "react-icons/lia";
import Modal from './components/modal/Modal'
import { TbWorld } from "react-icons/tb";



function App() {

  const [count, setCount] = useState(JSON.parse(localStorage.getItem("count")));
  const [active, setActive] = useState(false)
  const [clickU, setClickU] = useState(1)
  // const [clickU, setClickU] = useState(() => JSON.parse(localStorage.getItem("clickU")) || 1);
  const [modal, setModal] = useState(false)
  localStorage.setItem("count", JSON.stringify(count))

  // useEffect(() => {
  //     localStorage.setItem("clickU", JSON.stringify(clickU));
  // },  [clickU]);

  // function updateClickBtn() {
  //   if (count >= 12) {
  //     setClickU(2)
  //     setCount ((prev) => prev - 100)
  //   }
  // }

  return (
    <>
      <div className="container">
        <div className="wrapper">

          <div className="navBox">
            <div className="functions">
              <button className='updateBtn' onClick={() => {
                // updateClickBtn(count)
                setModal(true)
              }}>
                <p className='btnText'>Earn per tap</p>
                <div className="twice">
                  <img className='btnImg' src={coinImg} alt="" />
                  <span className='btnValue'>+100</span>
                </div>
              </button>
              {modal === true ? <Modal setClickU={setClickU} setCount={setCount} count={count} modal={modal} setModal={setModal} /> : <></>}
            </div>
            <button className='updateBtn1' onClick={() => {
            }}>
              <p className='btnText1'>Coins to level up</p>
              <div className="twice">
                <span className='btnValue'>10 M</span>
              </div>
            </button>
            <button className='updateBtn2' onClick={() => {
            }}>
              <p className='btnText2'>Profit per hour</p>
              <div className="twice">
                <img className='btnImg' src={coinImg} alt="" />
                <span className='btnValue'>+100</span>
              </div>
            </button>
          </div>

          <div className="box">
            <img className='coinImg' src={coinImg} alt="" />
            <h3 className='value'>{count}</h3>
          </div>
          <button className='cosmoBtn' onClick={() => {
            setCount((prev) => prev + clickU)
            setActive(true) 
          }}>
            <img className='cosmo' src={cosmonaut} alt="" />
          </button>

          <div className="energyBox">
            <div className="energy">
              <img src={energy} alt="" />
              <div className="allEnergy">
                <p className='defaultE'>5000 /</p>
                <p className='minusE'>5000</p>
              </div>
            </div>

            <h3 className='boost'>Boost</h3>
          </div>

          <div className="footerBox">
            <div className="imgs">
              <div className="boxBtn">
                <button className='btn1'><SiBinance /></button>
                <p>Exchange</p>
              </div>
              <div className="boxBtn">
                <button className='btn2'><GiStrong /></button>
                <p>Mine</p>
              </div>
              <div className="boxBtn">
                <button className='btn3'><MdGroups /></button>
                <p>Friends</p>
              </div>
              <div className="boxBtn">
                <button className='btn4'><LiaCoinsSolid /></button>
                <p>Earn</p>
              </div>
              <div className="boxBtn">
                <button className='btn5'><TbWorld /></button>
                <p>News</p>
              </div>
              <div className="boxBtnAir">
                <button className='airdropBtn'><img className='airderopImg' width={50} src={airdrop} alt="" /></button>
                <p>Airdrop</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
