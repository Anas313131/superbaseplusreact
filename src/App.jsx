import { useEffect, useState } from "react"
import { supabase } from "./supabaseClient"

function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    const { data: result, error } = await supabase
      .from("users") // change this to your real table name
      .select("*")

    if (error) {
      console.error("Error fetching data:", error.message)
      setData([]) // ✅ prevent crash
    } else {
      setData(result || []) // ✅ safe fallback
    }
  }

  return (
    <div>
      <h1>Data from Supabase</h1>

      {data.length === 0 ? (
        <p>No data found</p>
      ) : (
        data.map((item) => (
          <p key={item.id}>{item.name}</p>
        ))
      )}
    </div>
  )
}

export default App