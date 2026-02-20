import { useState, useCallback,useEffect,useRef} from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [length, setlength] = useState(5)
  const [numbers, setnumbers] = useState(false)
  const [character, setcharacter] = useState(false)
  const [password, setpassword] = useState("")

  const passwordref = useRef(null)

  const generator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrsyuvwxyz";
    if (numbers) str += "0123456789";
    if (character) str += "~`!@#$%^&*-_+={}[]";

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, numbers, character, setpassword]); 

  const copytoclipboard = useCallback(() =>{
    passwordref.current?.select();
    passwordref.current?.setSelectionRange(0, 101)
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(() =>{
    generator();
  },[length,numbers,character,generator])
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-xl px-4 my-9 text-white bg-black">
        <h1 className="text-white text-center my-4">Password Generator</h1>
        <div className="flex shadow rounded-xl overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 bg-white text-black"
            placeholder="passwords"
            readOnly
            ref={passwordref}
          />
          <button 
          onClick={copytoclipboard}
          className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">
            Copy
          </button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setlength(e.target.value);
              }}
            />
            <label>length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numbers}
              id="numberInput"
              onChange={() => {
                setnumbers((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={character}
              id="characterInput"
              onChange={() => {
                setcharacter((prev) => !prev);
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
