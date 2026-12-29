import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {

            const response = await axios.post(
                "https://mailer-backend-t6sj.onrender.com/api/email/send-email",
                {
                    recipientEmail: email
                }
            );

            setMessage(response.data.message);

            setEmail("");

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Something went wrong!"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">

            <div className="email-box">

                <h2>Send PDF Through Email</h2>

                <form onSubmit={handleSubmit}>

                    <label>Recipient Email</label>

                    <input
                        type="email"
                        placeholder="Enter recipient email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Send Email"}
                    </button>

                </form>

                {message && (
                    <p className="message">
                        {message}
                    </p>
                )}

            </div>

        </div>
    );
}

export default App;