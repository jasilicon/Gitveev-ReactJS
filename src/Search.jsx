import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
export default function Search(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    async function handleSubmit(e){
        e.preventDefault();
        const form = new FormData(e.target);
        const submittedUsername = form.get('username').toString().trim();

        if(!submittedUsername) return;
        setError("");
        setLoading(true);
        try {
            const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(submittedUsername)}`);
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
                setError("Something went wrong. Try again.");
                return
            };
            const data = await resp.json();
            navigate(`/profile/${encodeURIComponent(data.login)}`,{state:data});

        } catch (error) {
                setError("Network Error. Check your connection!")

        } finally{
            setLoading(false);
        }

    }
    return(
        <>
        <div className="min-h-screen flex flex-col justify-center items-center p-4 space-y-6">
            <div className="text-slate-100 text-center space-y-2">
                <h1 className="text-4xl font-bold tracking-tight">Gitveev</h1>
                <p className="text-slate-400 text-sm">Enter a GitHub username to inspect their profile</p>
            </div>
           <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6 mx-auto" >
                <div className="flex gap-2">
                    <label className="sr-only">Search</label>
                    <input name="username" placeholder="e.g. torvalds" className="flex-1 px-4 py-3 rounded-lg placeholder-slate-400 text-slate-100  bg-slate-800 border border-slate-700 ps-4 focus:ring-2 focus:ring-green-500 focus:outline-none"/>           
                    <button
                        type="submit"
                        className="px-6 py-3  rounded-lg bg-green-600 text-slate-200 hover:bg-green-500 hover:text-slate-100 flex justify-center items-center disabled:opacity-50 font-medium transition min-w-[100px]"
                        disabled={loading}
                    >
                        { loading ? ( <span className="block w-5 h-5 border-4 border-white rounded-full border-t-transparent animate-spin" />): ("Search")}
                    </button>
                    
                </div>
                


            </form>
            {error && 
                (<p className="text-red-400 text-sm text-center">
                    {error}
                </p>)}
            <footer className="text-slate-500 text-sm text-center" > {'>  '}
                <a className='text-slate-300 hover:text-green-400 transition' href="https://github.com/jasilicon/Gitveev" target="_blank" rel="noreferrer">
                {'>'} gitveev
                </a>
            </footer>
        </div>
        </>
    );
}