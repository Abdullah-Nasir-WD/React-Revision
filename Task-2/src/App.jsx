import SignupForm from './components/SignUpForm'
import TodoApp from './components/TodoApp'

function App() {

  return (
    <>
      <h1 className="text-4xl text-center m-15">🔐 Forms & State </h1>

      < SignupForm/>

      <h1 className="text-4xl text-center m-15">📋 Todo App </h1>

      <TodoApp/>
    </>
  )
}

export default App
