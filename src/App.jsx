import { useEffect, useState } from "react"

function App() {
  // variable to store the input text
  const [string, setString] = useState('')

  // variable to store and count the string input characters
  const [charCounter, setCharCounter] = useState(0)

  // variable to store and count the words numbers
  const [wordsCounter, setWordsCounter] = useState(0)

  // variable to store the result of transformation
  const [result, setResult] = useState('')

  // variable to check if input in empty and disable the buttons
  const [disable, setDisable] = useState(false)



  //update state at string lenght change
  useEffect(() => {
    if (string.length === 0) {
      setDisable(true)
    } else {
      setDisable(false)
    }

    setCharCounter(string.length)

    const wordsArray = string.split(' ')

    if (string.length === 0) {
      setWordsCounter(0)
    } else {
      setWordsCounter(wordsArray.length)
    }
  }, [string.length])










  // function to uppercase
  function handleUppercase() {
    setResult(string.toUpperCase())
  }

  // function to lowercase
  function handleLowercase() {
    setResult(string.toLowerCase())
  }

  // function to upper initial char
  function handleInitialCaps() {
    const stringArray = string.split(' ')

    const transformed = stringArray.map(item => item.charAt(0).toUpperCase() + item.slice(1) + ' ')

    setResult(transformed)
  }

  // function to invert input
  function handleInvert() {
    const stringArray = string.split(' ')

    const inverted = stringArray.reverse().join(' ')

    setResult(inverted)
  }

  // function to reset fields
  function handleReset() {
    setString('')
    setResult('')
  }

  return (
    <>
      <header>
        <div className="container my-3">
          <h1 className="text-center">Text playground</h1>
        </div>
      </header>

      <main>
        <div className="container w-50">
          <div className="mb-3 w-50 mx-auto">
            <label htmlFor="text-playground" className="form-label">Text</label>
            <input
              type="text"
              className="form-control"
              name="text-playground"
              id="text-playground"
              aria-describedby="textPlayHelper"
              value={string}
              onChange={(e) => setString(e.target.value)}
            />
          </div>

          <hr className="my-5 w-50 mx-auto" />

          <div className="buttons w-50 mx-auto d-flex justify-content-between">
            <button
              className="btn btn-dark"
              onClick={handleUppercase}
              disabled={disable}>
              Upper
            </button>
            <button
              className="btn btn-primary"
              onClick={handleLowercase}
              disabled={disable}>
              Lower
            </button>
            <button
              className="btn btn-success"
              onClick={handleInitialCaps}
              disabled={disable}>
              Upper Initial
            </button>
            <button
              className="btn btn-warning"
              onClick={handleInvert}
              disabled={disable}>
              Invert words
            </button>
            <button
              className="btn btn-danger"
              onClick={handleReset}
              disabled={disable}>
              Reset
            </button>
          </div>

          <hr className="my-5 w-50 mx-auto" />

          <div className="counters w-50 mx-auto">
            <p>Characters: <strong>{charCounter}</strong></p>
            <p>Words: <strong>{wordsCounter}</strong></p>
          </div>

          <hr className="my-5 w-50 mx-auto" />

          <div className="result w-50 mx-auto">
            <p>Transform result</p>
            <p>
              <strong>{result}</strong>
            </p>
          </div>

        </div>
      </main>
    </>
  )
}

export default App
