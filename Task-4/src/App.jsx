import FakeStoreViewer from "./components/FakeStoreViewer"
import RandomJoke from "./components/RandomJoke"

function App() {

  return (
    <>
      <h1 className="bg-[#0f172a] text-white text-center text-3xl p-5">Effects & Data Fetching</h1>

      <FakeStoreViewer/>

      <h1 className="text-center text-3xl p-5">Random Joke Generator</h1>

      <RandomJoke />
    </>
  )
}

export default App
