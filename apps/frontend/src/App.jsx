import { useEffect } from 'react'
import { supabase } from './lib/supabaseClient'

function App() {
  useEffect(() => {
    const testConnection = async () => {
      const { data, error } = await supabase.from('users').select('*')
       console.log("DATA:", data)
    console.log("ERROR:", error)
    }
    testConnection()
  }, [])

  return <h1>Hello Supajjbase</h1>
}

export default App
