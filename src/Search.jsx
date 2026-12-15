import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Search(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    async function handleSubmit(e){
        e.preventDefault();
        const form = new FormData(e.target);
        const submittedUsername = form.get('username').toString();

        if(!submittedUsername) return;

        setLoading(true);
        try {
            const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(submittedUsername)}`);
            if(!resp.ok) {
                setError("User Not Found!");
                return
            };
            const data = await resp.json();
            navigate("/profile",{state:data});

        } catch (error) {

            console.log(error);
        } finally{
            setLoading(false);
        }

    }
    return(
        <>
        <div className="h-screen overflow-hidden">
           <form onSubmit={handleSubmit} className="flex items-center flex-col h-full" >
                <label className="sr-only">Search</label>
                <input name="username" placeholder="Find user.." className="w-full h-[40%] px-3 py-2 text-8xl text-center bg-slate-200 ps-4 ring-3 focus:ring-blue-300 focus:outline-none"/>
                
            
                <button
                    type="submit"
                    className="w-full h-[50%] p-2 text-8xl bg-green-600 text-slate-200 hover:bg-green-700 hover:text-slate-100 flex justify-center items-center"
                    disabled={loading}
                >
                    { loading ? ( <span className="block w-24 h-24 border-16 border-slate-200 rounded-full border-t-transparent animate-spin" />): ("Search")}
                </button>
                <span className="text-slate-400  h-[10%] flex items-center" > {'>  '}
                    <a className='text-slate-200 hover:text-blue-300 ' href="https://github.com/jasilicon/Gitveev" target="_blank">
                    {'>'} gitveev
                    </a>
                </span>
            </form>     
        </div>
        </>
    );
}