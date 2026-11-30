import "./App.css";
import { useState } from "react";

const App = () => {
  const [username, setUsername] = useState("");
  const[user,setUser]=useState(null);
  const[error,setError]=useState(null);
  const[loading,setLoading]=useState(false);


async function searchUser(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const url = `https://api.github.com/users/${encodeURIComponent(username)}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("user not found");
      }

      const data = await res.json();
      setUser(data);
      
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



    </div>
    </>
  );
}

export default App;