import { useState } from "react";

function Login() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!form.email || !form.password) {
            alert("Please enter email & password");
            return;
        }

        console.log(form);
        alert("Login successful");
    }

    return (
        <div className="container">
            <h1>STUDENT LOGIN</h1>

            <form onSubmit={handleSubmit}>
                <input
                    name="email"
                    type="email"
                    placeholder="Enter your email id"
                    value={form.email}
                    onChange={handleChange}
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;