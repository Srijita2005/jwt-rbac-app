import { Link } from "react-router-dom";

function Unauthorized() {
    return (
        <div className="container">

            <div className="card login-box">

                <h1 style={{ fontSize: "80px" }}>🚫</h1>

                <h1>Access Denied</h1>

                <p>
                    Sorry! You do not have permission to access this page.
                </p>

                <p>
                    Please log in with an account that has the required role.
                </p>

                <br />

                <Link to="/">

                    <button>
                        ⬅ Back to Login
                    </button>

                </Link>

            </div>

        </div>
    );
}

export default Unauthorized;