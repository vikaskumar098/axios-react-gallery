import axios from "axios"
import { useEffect, useState } from "react"
import Card from "./components/Card"
import Skeleton from "./components/Skeleton"
import "./App.css"

function App() {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(true)

  const getData = async () => {
    try {
      setLoading(true)

      const res = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=40`
      )

      setUserData(res.data)
    } catch (error) {
      console.error("API Error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [index])

  return (
    <div className="app-container p-6">

      <h1 className="app-title">
        ✨ SnapGrid Gallery
      </h1>

      <div className="flex flex-wrap justify-center gap-8">

        {loading
          ? Array.from({ length: 12 }).map((_, i) => (
              <Skeleton key={i} />
            ))
          : userData.map((elem, idx) => (
              <Card key={idx} elem={elem} />
            ))
        }

      </div>

      <div className="pagination">

        <button
          className="page-btn"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}
        >
          ◀
        </button>

        <span>Page {index}</span>

        <button
          className="page-btn"
          onClick={() => {
            setIndex(index + 1)
            setUserData([])
          }}
        >
          ▶
        </button>

      </div>
    </div>
  )
}

export default App
