import { useState , useCallback, useEffect, useRef } from 'react'
import './App.css'


function App() {
  const [length, setLength] = useState(8);
  const [allowNum , setAllowNum] = useState(false);
  const [allowChar , setAllowChar] = useState(false);
  const [pass , setPass] = useState("");

  //useRef hook
  const passref = useRef(null);

  //useCallback
  const passGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(allowNum){
      str = str + "0123456789"
    }

    if(allowChar){
      str = str + "@#$%^&*()_[]{}"
    }

    for(let i = 1 ; i<=length ; i++){   // error solve
      let char = Math.floor(Math.random() * str.length + 1);
      pass = pass + str.charAt(char);          // error solve
    }

    setPass(pass);

  } , [length , allowNum , allowChar , setPass])


  //useEffect
  useEffect(() => {
    passGenerator();
  }, [length , allowChar , allowNum , passGenerator])

  
  //pass copy to clipboard
  const copyPassToClip = useCallback(() => {
    passref.current?.select()
    window.navigator.clipboard.writeText(pass)
  } , [pass])


  return (
    <>
      <div className="main-container">
        <h1>Password Generator</h1>
        <div className="sub-container">
          <input type="text" className='txt' value={pass} placeholder='Password' ref={passref} readOnly />
          <button onClick={copyPassToClip}>Copy</button>
        </div>

        <div className="parent">
          <div className="child1">
            <input type="range" className="slider" min={8} max={50} value={length} onChange={(e) => {setLength(e.target.value)}} />
            <label>Length : {length}</label>
          </div>

          <div className="child2">
            <input type="checkbox" defaultChecked={allowNum} onChange={() => {setAllowNum((prev) => !prev)}}/>
            <label>Allow Num</label>
          </div>
           <div className="child2">
            <input type="checkbox" defaultChecked={allowChar} onChange={() => {setAllowChar((prev) => !prev)}}/>
            <label>Allow Char</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
