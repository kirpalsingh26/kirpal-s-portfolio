import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const Navlinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "My Resume", path: "/resume" }
    ];

    return (
        <div>
            <div className="logo">
                <h1>KP Folio.</h1>
            </div>

            <div className="navlinks">
                {Navlinks.map((item, index) => (
                    <Link key={index} to={item.path}>
                        {item.name}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Navbar;
