import "./PostFecher.css";
import {useFetch} from "../hooks/useFetch";
import { useState } from "react";

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

export default function PostFetcher() {
    const[count,setCount] = useState<number>(0)
    const[visible, setVisibility] = useState<Post[]|null>()
    const[url,setUrl] = useState<string>(``)

    
    const {data, loading, error} = useFetch<Post[]>(url)
    console.log(url)
    if(loading) return <p>loading...</p>
    if(error) return <p>error: ${error.message}</p>
    
    function getData(){
      console.log(data)
    }

  return (
    <div className="page">
      <h1 className="page-title" >Post Fetcher</h1>
      <p className="page-subtitle" >Enter a Url to fetch and display posts:</p>
      <div className="card">
        <p className="card-title">Fetch Posts</p>
        <p className="card-description">
          Enter the API endpoint URL TO FETCH POSTS FROM:
        </p>
        <input className="url-input" type="text" placeholder="Enter URL" onChange={(e) => setUrl(e.target.value)} />
        <button className="fetch-button" onClick={getData}>Fetch</button>
      </div>

      <div>
        <h2>POST ({data?.length})</h2>
      </div>

      <div>
        {data?.map((d)=>{
          return(
            <div>
              <h1>{d.title}</h1>
              <p>Post Id: {d.userId}| User Id:{d.id}</p>
              <p>{d.body}</p>
              <hr />
            </div>
          )
        }

        )}
      </div>
    </div>

  );
}