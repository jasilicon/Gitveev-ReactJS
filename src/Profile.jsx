import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function Profile(){
    const {username} = useParams();
    const location = useLocation();
    const initialUser = 
        location.state?.login?.toLowerCase() === username.toLowerCase() 
        ? location.state 
        : null;
    const navigate = useNavigate();
    const [userData, setUserData] = useState(initialUser);
    const [repo, setRepo] = useState([]);
    const [loading, setLoading] = useState(!initialUser);
    const [error, setError] = useState("");  
    const [repoError, setRepoError] = useState("");
    const [repoLoading, setRepoLoading] = useState(true);
    useEffect(()=>{
        async function loadRepo() {
            setError("");

            if(!initialUser){
                try {
                        setLoading(true);

                        const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
                        if(resp.status === 404){
                            setLoading(false);
                            setError("User Not Found!");
                            return
                        }
                        if(resp.status === 403){
                            setLoading(false);
                            setError("Rate limit reached. Try again later");
                            return
                        }
                        if(!resp.ok) {
                            setLoading(false);
                            setError("Something went wrong. Try again.");
                            return
                        };
                        const data = await resp.json();
                        setUserData(data);
                } catch (error) {
                    setError("Network Error. Check your connection!")
                    setLoading(false);
                    return;
                }
                setLoading(false);
            } 
                try {
                    setRepoError("");
                    setRepoLoading(true);
                    const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`);
                    if(resp.status === 404){
                            setRepoError("Repositories Not Found!");
                            return
                        }
                    if(resp.status === 403){
                        setRepoError("Rate limit reached. Try again later");
                        return
                    }
                    if(!resp.ok){
                        setRepoError("Something went wrong. Try again.");
                        return;
                    }
                    const data = await resp.json();
                    setRepo(data);
                } catch (error) {
                    setRepoError("Could not load repositories.")
                } finally {
                    setRepoLoading(false);
                }
            
            
        }
        loadRepo();
    },  [location.state, username]);
    if(loading){
        return(<>
            <div className="text-slate-300 flex items-center justify-center min-h-screen"> 
                Loading...
            </div>
        </>);
    }
     if(error || !userData){
        return(<>
            <div className="text-slate-300 flex items-center justify-center flex-col min-h-screen"> 
               <p
               className="text-red-400 font-semibold"
               >{error || "User not found"}</p>
               <button onClick={()=>navigate("/")}
                className="text-slate-400 hover:text-slate-100 cursor-pointer text-sm"
                >
               ← Back to search
               </button>
            </div>
        </>);
    }
    return(
        <>
        <div className="max-w-4xl space-y-12 p-6 sm:p-10 mx-auto">
            <button onClick={()=>navigate("/")}
            className="text-slate-400 hover:text-slate-100 text-sm cursor-pointer inline-flex items-center gap-2"
            >
                ← Back to Search
            </button>
            <div className="flex flex-col sm:flex-row items-center gap-8 pb-8 border-b border-slate-700">
                <img src={userData.avatar_url} 
                    alt={userData.login} 
                    className="rounded-full border-2 border-slate-600 w-32 h-32 object-cover"
                    />
                <div className="text-center sm:text-left">
                    <a className="text-slate-100 text-4xl font-bold cursor-pointer hover:text-slate-300 "
                    href={userData.html_url}
                    target="_blank"
                    rel="noreferrer"
                    >
                        {userData.name || userData.login}
                    </a>
                        {userData.bio && (
                        <p className="mt-3 mb-4 max-w-xl rounded-md bg-slate-800/60 border border-slate-700 border-l-2 border-l-slate-400 px-3 py-2 text-center text-sm text-slate-300">
                            <span className="text-slate-500 select-none">// </span>
                            {userData.bio}
                        </p>
                        )}
                    <div className="flex flex-row gap-8 justify-center sm:justify-start">
                        <div>
                            <p className="text-slate-400 text-sm">Followers</p>
                            <p className="text-slate-100 font-semibold text-2xl">{userData.followers}</p>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Following</p>
                            <p className="text-slate-100 font-semibold text-2xl">{userData.following}</p>
                        </div>
                    </div>
                </div>
 
            </div>
            <div className="space-y-5">
                <h2 className="text-slate-300 text-xl font-semibold">Public Repositories ({repo.length})</h2>
                
                {repoLoading? (<p className="text-slate-400 text-sm">Loading repositories...</p>)
                : repoError? (<p className="text-red-400 text-sm">{repoError}</p>) 
                : repo.length === 0 ? (<p className="text-slate-400 text-sm">No public repositories yet.</p>)
                : (<div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-5">
                    {repo.map((r)=> (
                            <a 
                            href={r.html_url}
                            className="group min-w-0 flex flex-col justify-between gap-4 border border-slate-700 rounded-lg bg-slate-800/60 p-4 hover:border-green-500 transition"
                             key={r.id}
                             target="_blank"
                             rel="noreferrer"
                            >
                                <div className="space-y-1">
                                    <h3 className="font-semibold text-slate-100 group-hover:text-green-400 transition truncate">
                                    {r.name}
                                    </h3>
                                    <p className="text-sm text-slate-400 line-clamp-2">
                                    {r.description || "No description provided."}
                                    </p>
                                </div>

                                <div className="flex items-center text-xs text-slate-400">
                                    {r.language && (
                                    <span className="px-2 py-0.5 rounded bg-slate-700/70 text-slate-300">
                                        {r.language}
                                    </span>
                                    )}
                                    <span className="ml-auto flex items-center gap-1">
                                    <span className="text-yellow-400">★</span>
                                    {r.stargazers_count}
                                    </span>
                                </div>    
                            </a>
                        ))}
                </div>
                )}

            </div>

        </div>

        </>
    );
}