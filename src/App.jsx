import "./App.css";
import { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const[user,setUser]=useState(null);
  const[error,setError]=useState(null);
  const[loading,setLoading]=useState(false);
 const [repo, setRepo] = useState([]);



async function searchUser(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let url = `https://api.github.com/users/${encodeURIComponent(username)}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("user not found");
      }

      const data = await res.json();
      setUser(data);

      let url2 = `https://api.github.com/users/${encodeURIComponent(username)}/repos`;
      const res2 = await fetch(url2);
      if (!res2.ok) {
        throw new Error("repos not found");
      }
      
      const data2 = await res2.json();
     setRepo(data2)
      
    } catch (error) {
      setError(error.message);
    }

    finally{
      setLoading(false);
    }
  }






  return ( <>
    <div className="container">
      <h1>Github profile viewer</h1>
      <form onSubmit={searchUser}>
     
        <input type="search" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter username"/>
<button> Search </button>
      </form>

<div className="profile">
  {user && (
<div className="profile-data">
<img src={user.avatar_url} alt={user.name} />
<h2>{user.name}</h2>
<h2> {user.login}</h2>
<a href={user.html_url} target="_blank">View Profile</a>

</div> 


  )
  }





</div>

<div className="repo">{

repo.length>0 &&(
<div> 
<h1> Respository detials </h1>
{repo.map((val)=>(

  <h2> <a href =""> {val.name} </a></h2>
 
))}


</div>




) 

}</div>

    </div>
    </>
  );
}

export default App;