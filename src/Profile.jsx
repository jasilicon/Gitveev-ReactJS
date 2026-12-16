import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Profile(){
    const location = useLocation();
    const navigate = useNavigate();
    const user = location.state;
    console.log(user);
    const [repo, setRepo] = useState([]);
    useEffect(()=>{
        async function loadRepo() {
            try {
                const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(user.login)}/repos`);
                if(!resp.ok) return;
                const data = await resp.json();
                setRepo(data);
            } catch (error) {
                
            }
            }
        if(user?.login){
            loadRepo();
        }
    }, [user?.login]);
    
    return(
        <>
        <div className="max-w-4xl space-y-12 p-6 sm:p-10 mx-auto">
            <button onClick={()=>navigate("/")}
            className="text-slate-400 hover:text-slate-100 text-sm cursor-pointer inline-flex items-center gap-2"
            >
                ← Back to Search
            </button>
            <div className="flex flex-col sm:flex-row items-center gap-8 pb-8 border-b border-slate-700">
                <img src={user.avatar_url} 
                    alt="Avatar Picture" 
                    className="rounded-full border-2 border-slate-600 w-32 h-32 object-cover"
                    />
                <div className="text-center sm:text-left">
                    <a className="text-slate-100 text-4xl font-bold cursor-pointer hover:text-slate-300 "
                    href={user.html_url}
                    target="_blank"
                    rel="noreferrer"
                    >
                        {user.name}
                    </a>
                    <div className="flex flex-row gap-8">
                        <div>
                            <p className="text-slate-400 text-sm">Followers</p>
                            <p className="text-slate-100 font-semibold text-2xl">{user.followers}</p>
                        </div>
                        <div>
                            <p className="text-slate-400 text-sm">Following</p>
                            <p className="text-slate-100 font-semibold text-2xl">{user.following}</p>
                        </div>
                    </div>
                </div>
 
            </div>
            <div className="space-y-5">
                <h2 className="text-slate-300 text-xl font-semibold">Public Repositories ({repo.length})</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-5">
                    {repo.map((r)=> (
                            <a 
                            href={r.html_url}
                            className="tracking-wide text-slate-200 border border-slate-700 rounded-lg bg-slate-800/60 p-4 hover:border-green-500 hover:text-white transition truncate"
                             key={r.id}
                             target="_blank"
                             rel="noreferrer"
                            >
                                {r.name}
                            </a>
                        ))}
                </div>
            </div>

        </div>

        </>
    );
}