import { useRef, useState } from 'react';
import './TicTacToe.css';
import circle_icon from '../../assets/circle.png';
import cross_icon from '../../assets/cross.png';

let data = ["", "", "", "", "", "", "", "", ""];

const TicTacToe = () => {

    const [count, setCount] = useState<any>(0);
    const [lock, setLock] = useState<any>(false);
    const titelRef = useRef<any>(null);

    const box1 = useRef<any>(null);
    const box2 = useRef<any>(null);
    const box3 = useRef<any>(null);
    const box4 = useRef<any>(null);
    const box5 = useRef<any>(null);
    const box6 = useRef<any>(null);
    const box7 = useRef<any>(null);
    const box8 = useRef<any>(null);
    const box9 = useRef<any>(null);
    const box_array = [box1,box2,box3,box4,box5,box6,box7,box8,box9];

    const toggle = (e:any, num:any) =>{
     if (lock) {
        return 0;
     } 
     if (count % 2 === 0) {
        e.target.innerHTML = `<img src='${cross_icon}' />`;
        data[num] = "x";
        setCount(count + 1);
     } else {
        e.target.innerHTML = `<img src='${circle_icon}' />`;
        data[num] = "o";
        setCount(count + 1);
     }
     checkWin();
    }
     const checkWin = () =>{
        if(data[0]===data[1] && data[1]===data[2] && data[2] !== "" ){
            won(data[2]);
     }
     else if(data[3]===data[4] && data[4]===data[5] && data[5] !== "" ){
        won(data[5]);
     }
     else if(data[6]===data[7] && data[7]===data[8] && data[8] !== "" ){
        won(data[8]);
     }
     else if(data[0]===data[3] && data[3]===data[6] && data[6] !== "" ){
        won(data[6]);
     }
     else if(data[1]===data[4] && data[4]===data[7] && data[7] !== "" ){
        won(data[7]);
     }
     else if(data[2]===data[5] && data[5]===data[8] && data[8] !== "" ){
        won(data[8]);
     }
     else if(data[0]===data[4] && data[4]===data[8] && data[8] !== "" ){
        won(data[8]);
     }
     else if(data[2]===data[4] && data[4]===data[6] && data[6] !== "" ){
        won(data[6]);
     }
    }
     const won = (winner:any) => {
        setLock(true);
        if(winner==="x")
        {
           titelRef.current.innerHTML = `<img src='${cross_icon}'>` + " Player Win";
        }
        else{
            titelRef.current.innerHTML = `<img src='${circle_icon}'>` + " Player Win";
        }
     }

     const resetGame = () =>{
        setCount(0);
        setLock(false);
        data = ["", "", "", "", "", "", "", "", ""];
        titelRef.current.innerHTML = "Tic Tac Toe <span>Game</span>";

        box_array.map((e) => {
            e.current.innerHTML = "";
        })
     }

    return (
        <div className='container'>
            <h1 className='title' ref={titelRef}>Tic Tac Toe <span>Game</span></h1>
            <div className='board'>
                <div className='row1'>
                    <div className='box' ref={box1} onClick={(e)=>toggle(e, 0)}></div>
                    <div className='box' ref={box2} onClick={(e)=>toggle(e, 1)}></div>
                    <div className='box' ref={box3} onClick={(e)=>toggle(e, 2)}></div>
                </div>
                <div className='row2'>
                    <div className='box' ref={box4} onClick={(e)=>toggle(e, 3)}></div>
                    <div className='box' ref={box5} onClick={(e)=>toggle(e, 4)}></div>
                    <div className='box' ref={box6} onClick={(e)=>toggle(e, 5)}></div>
                </div>
                <div className='row3'>
                    <div className='box' ref={box7} onClick={(e)=>toggle(e, 6)}></div>
                    <div className='box' ref={box8} onClick={(e)=>toggle(e, 7)}></div>
                    <div className='box' ref={box9} onClick={(e)=>toggle(e, 8)}></div>
                </div>
            </div>
            <button className='reset' onClick={()=>{resetGame()}}>Reset</button>
        </div>
    )
}

export default TicTacToe
