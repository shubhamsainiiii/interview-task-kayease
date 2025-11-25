import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        password: ""
    });

    const handleChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post('http://localhost:8888/contact/contactdata', data);
            console.log(res.data.message);
            setData({ name: "", email: "", phone: "", password: "" });
        } catch (error) {
            console.error("Something went wrong:", error);
            alert("Something went wrong. Please try again.");
        }
    };

    return (
        <section className="bg-black h-screen flex flex-col justify-center items-center text-center px-4">
            <div className="mb-8 text-left w-full max-w-md">
                <h1 className="text-white text-3xl font-bold mb-2">
                    Let's Connect Constellations
                </h1>
                <p className="text-gray-300 text-lg">
                    Let's align our constellations! Reach out and let the <br />
                    magic of collaboration illuminate our skies.
                </p>
            </div>

            <div className="w-full max-w-md">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        value={data.name}
                        name="name"
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        className="text-white bg-transparent border border-gray-500 rounded-md p-3"
                    />

                    <input
                        type="email"
                        value={data.email}
                        name="email"
                        onChange={handleChange}
                        required
                        placeholder="Enter your email"
                        className="text-white bg-transparent border border-gray-500 rounded-md p-3"
                    />

                    <input
                        type="text"
                        value={data.phone}
                        name="phone"
                        onChange={handleChange}
                        required
                        placeholder="Enter your phone"
                        className="text-white bg-transparent border border-gray-500 rounded-md p-3"
                    />

                    <input
                        type="password"
                        value={data.password}
                        name="password"
                        onChange={handleChange}
                        required
                        placeholder="Enter your password"
                        pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"
                        className="text-white bg-transparent border border-gray-500 rounded-md p-3"
                    />

                    <button
                        type="submit"
                        className="mt-4 bg-white text-black font-semibold py-2 rounded-md hover:bg-gray-200 transition-all duration-500 cursor-pointer"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
