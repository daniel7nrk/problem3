import {useState, useEffect} from 'react'

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export function useFetch<T>(url: string): { data: T | null, loading: boolean, error: Error | null } {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(()=>{
    const controller = new AbortController()

    async function fetchData(){
        setLoading(true)
        setError(null)

        if(!url){
            setLoading(false)
            return
        }

        try {
            const res = await fetch(url,{signal: controller.signal})

            if(!res.ok){
                throw new Error(`The post deny with status ${res.status}`)
            }
            
            const json:T = await res.json()

            if (!controller.signal.aborted) {
                setData(json)
            }


        } catch (error) {
            if(error instanceof Error){
                if (error instanceof Error && error.name === "AbortError") return
                setError(new Error(`It didn't work with this error:: ${error.message}`))
            }            
            
        }finally{
            if(!controller.signal.aborted){
                setLoading(false)
            }
        }

    }



    fetchData()

    return () =>  controller.abort()



  },[url]);



  return {data,loading,error}
}