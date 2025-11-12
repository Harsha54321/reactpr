import React, { useState, useEffect } from "react";
import "./AipUseeffect.css"
import { NavLink } from "react-router-dom";

export default function AipUseeffect() {
    const [user, setUser] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUser(data);
            });
    }, []);
    return (
        <div className="list">
            <ul>
                {user.map((user) => (
                    <li key={user.id}>
                        <NavLink to={`/blogs/${user.id}`}>
                            {user.id}. {user.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    );
}
