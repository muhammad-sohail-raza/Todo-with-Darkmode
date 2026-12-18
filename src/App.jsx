import { useState } from 'react'

function App() {
  const [todos, setTodos] = useState([])
  const [darkMode, setDarkMode] = useState(false);

  const addTodo = (event) => {
    event.preventDefault()
    let inputvalue = event.target.children[0].value

    setTodos([...todos, inputvalue])
    event.target.reset()
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className='h-full flex flex-col justify-center items-center pt-20 dark:bg-blue-950'>
        <div className='border h-[500px] w-2xl flex justify-center pt-20 rounded-2xl'>
          <form onSubmit={addTodo}>
            <input className='border' type="text" />
            <button className='border px-3 h-7'>ADD</button>
            <button className='border px-3 h-7' onClick={() => setDarkMode(!darkMode)}>dark mode</button>
          </form>
          <div>
            <ul>
              {
                todos.map((elements, index) => {
                  return <li key={index}>{elements}</li>
                })
              }
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
