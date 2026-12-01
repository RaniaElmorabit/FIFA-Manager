import {useState} from "react";
import {Link} from "react-router-dom";


export default function ForgetPassword(){
    const [email,setEmail]=useState("");
    const [msg,setMsg]=useState("");
    function handleSubmit(e){
        e.preventDefault();
        setMsg("If an account exists for {email} a reset link has been sent");
        setEmail("");
    }
    return(
        <div>
            <h1>Forgot Password</h1>
            <form onSubmit={handleSubmit}>
                <label>Email : </label>
                <input
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />
                <br/><button type="submit">Send Reset Link</button>
                {msg && <p>{msg}</p>}
            </form>
            <p><Link to="/login">Back to login</Link></p>
        </div>
        
    )
}