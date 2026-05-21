import { SignIn } from "@clerk/react";
import Navbar from "../components/Navbar";

export default function Login() {
    return (
        <>
            <Navbar/>
            <div className="login-page">
                {/* Background glow effects matching the home page */}
                <div className="hero-glow-1" />
                <div className="hero-glow-2" />
                
                {/* Wrapper to control position and fadeUp entrance animation without editing the card itself */}
                <div className="login-card-wrapper">
                    <SignIn />
                </div>
            </div>
        </>
    );
}
