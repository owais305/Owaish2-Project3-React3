import React, { useState } from "react";
import { auth, provider } from "../Firebase";
import { signInWithPopup, signOut } from "firebase/auth";

const Navbar = () => {
    const [user, setUser] = useState(null);
    const [showLogin, setShowLogin] = useState(false);

    const handleGoogleLogin = async () => {
        try {
            const result = await signInWithPopup(auth, provider);
            setUser(result.user);
            setShowLogin(false);
        } catch (error) {
            console.log(error);
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        setUser(null);
    };

    return (
        <nav style={styles.nav}>
            <h2>MyApp</h2>

            {user ? (
                <div>
                    <img
                        src={user.photoURL}
                        alt="user"
                        style={{ width: "35px", borderRadius: "50%" }}
                    />
                    <button onClick={handleLogout} style={styles.btn}>
                        Logout
                    </button>
                </div>
            ) : (
                <button onClick={() => setShowLogin(!showLogin)} style={styles.btn}>
                    Login
                </button>
            )}

            {showLogin && (
                <div style={styles.loginBox}>
                    <h3>Login</h3>
                    <button onClick={handleGoogleLogin} style={styles.googleBtn}>
                        Continue with Google
                    </button>
                </div>
            )}
        </nav>
    );
};

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#222",
        color: "white",
        alignItems: "center",
        position: "relative"
    },
    btn: {
        padding: "8px 15px",
        cursor: "pointer"
    },
    loginBox: {
        position: "absolute",
        top: "60px",
        right: "20px",
        background: "white",
        color: "black",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)"
    },
    googleBtn: {
        padding: "10px",
        background: "#4285F4",
        color: "white",
        border: "none",
        cursor: "pointer",
        borderRadius: "5px"
    }
};

export default Navbar;