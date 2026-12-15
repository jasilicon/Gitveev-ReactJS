import { use } from "react";
import { useLocation } from "react-router-dom";

export default function Profile(){
    const location = useLocation();
    const user = location.state;
    console.log(user);
    return(
        <>
        <div className="flex flex-col">
            <div className="flex justify-center gap-10">
                <img
                    src={user.avatar_url} 
                    alt="Avatar Picture" 
                    className="rounded-full p-10"
                    />
                <div className="mt-20 flex flex-col gap-5">
                    <span
                        className="text-slate-100 text-9xl font-bold"
                        >{user.name}
                    </span>
                    <div className="flex flex-row gap-20">
                        <span className="text-slate-200 text-5xl flex flex-col gap-5">
                            Followers
                            <span>{user.followers}</span>
                        </span>
                        <span className="text-slate-200 text-5xl flex flex-col gap-5">
                            Following
                            <span>{user.following}</span>

                        </span>
                    </div>
                </div>
 
            </div>
            <div className="flex justify-center ">
                <span className="text-slate-100">Public Repo</span>
                <div>

                </div>
            </div>

        </div>

        </>
    );
}