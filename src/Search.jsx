import { useState } from "react";


export default function Search(){
    const [username, setUsername] = useState("");
    function handleSubmit(e){
        e.preventDefault();
        const target = e.target;
        const form = new FormData(target);
        setUsername(form.get('username'));
        alert(username);
    }


    return(
        <>
        <div className="flex justify-center items-center min-h-screen flex-col gap-2">
           <form onSubmit={handleSubmit} className="flex gap-2">
                <label className="sr-only">Search</label>
                <input name="username" placeholder="Find user.." className="px-3 py-2 bg-slate-200 rounded-lg ps-4 ring-3 focus:ring-blue-300 focus:outline-none"/>
                <button type="submit" className="p-2 rounded-lg bg-green-600 text-slate-200 hover:bg-green-700 font-semibold ">Search</button>
            </form>
            <span className="text-slate-400" > {'>'}<a className='text-slate-400 text-1xl font-semibold italic' hrefLang=""> gitveev</a></span>
           

        </div>

        </>
    );
}