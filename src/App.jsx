import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [randomWord, setRandomWord] = useState("")
  const [userWord, setUserWord] = useState("")
  const [j, setj] = useState(0)
  const [currentRow, setCurrentRow] = useState(0)
  const winRef = useRef(null)
  const correctRef = useRef(null)

  // 5 rows × 5 inputs = 2D refs
  const inputRef = Array.from({ length: 5 }, () =>
    Array.from({ length: 5 }, () => useRef(null))
  )

  useEffect(() => {
    const fetchWords = async () => {
      const response = await fetch("https://words-for-wordl.vercel.app/words.json")
      const words = await response.json()
      const word = words[Math.floor(Math.random() * words.length)]
      setRandomWord(word)
    }
    fetchWords()
  }, [])

  const handleChange = (e, row, col) => {
    if (e.target.value.length === 1 && col < 4) {
      setUserWord(userWord + e.target.value)
      inputRef[row][col + 1].current.focus()
    } 
    // else if (e.target.value.length === 0 && col > 0) {
    //   // setUserWord(userWord.slice(0, -1))
    //   inputRef[row][col - 1].current.focus()
    // }
    else if (e.target.value.length === 1 && col === 4) {
      setUserWord(userWord + e.target.value)
      setCurrentRow(row)
    }
  }

  const isExist = (word) =>{
    for (const e of randomWord) {
      if(word === e){
        return true
      }
    }
    return false
  }

  const onClickHandler = () => {
    if (j < 4) {
      setj(j + 1)
      inputRef[j + 1][0].current.focus() // focus first input of next row
    }
    let temp = userWord
    console.log(temp)
    setUserWord("")
    console.log(randomWord)
    console.log(currentRow)
    //Logic of comparing
    let right = 0
    for(let i = 0; i < temp.length; i++){
      if(temp[i] === randomWord[i]){
        inputRef[currentRow][i].current.style.backgroundColor = "green";
        inputRef[currentRow][i].current.style.color = "white";
        right += 1
      }
      else{
        if(isExist(temp[i])){
          inputRef[currentRow][i].current.style.backgroundColor = "#e2e24f";
          inputRef[currentRow][i].current.style.color = "white";
        }
        else{
          inputRef[currentRow][i].current.style.backgroundColor = "grey";
          inputRef[currentRow][i].current.style.color = "white";
        }
      }
    }
    if(right === 5){
      winRef.current.style.display = "block"
    }
    if(currentRow === 4 && right < 5){
      correctRef.current.style.display = "block"
    }
    
  }

  const handleKeyDown = (e, row, col) => {
    if (e.key === "Backspace") {
      setUserWord(userWord.slice(0, -1))
      if (!e.target.value && col > 0) {
        // Move focus left if current box is empty
        inputRef[row][col - 1].current.focus()
      }
    }
  }

  return (
    <>
      <div className='boxContainer'>
        {Array.from({ length: 5 }).map((_, row) => (
          <div key={row} className="wordBoxes">
            {Array.from({ length: 5 }).map((_, col) => (
              <input
                className="box"
                key={`${row}-${col}`}
                type="text"
                maxLength={1}
                ref={inputRef[row][col]}
                onChange={(e) => handleChange(e, row, col)}
                onKeyDown={(e) => handleKeyDown(e, row, col)}
              />
            ))}
          </div>
        ))}
        <div ref={winRef} className='winmsg'>You won</div>
        <div ref={correctRef} className='correct'>Sorry the word was "{randomWord}"</div>
        <button onClick={onClickHandler} className="btn">Submit</button>
      </div>
    </>
  )
}

export default App
