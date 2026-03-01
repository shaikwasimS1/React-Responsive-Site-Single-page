import React from 'react'

const Navbar = () => {
    return (
        <>
            <nav className='container'>
                <div className="container-wrapper">
                    <div className="logo">
                        <img src="/images/brand_logo.svg" alt="logo" />
                    </div>

                    <div>
                        <ul  className="lists">
                            <li><a href='#'>MENU</a></li>
                            <li><a href='#'>LOCATION</a></li>
                            <li><a href='#'>ABOUT</a></li>
                            <li><a href='#'>CONTACT</a></li>
                        </ul>
                    </div>
                    <div className="nav-btn">
                        <button className='button-red'>Login</button>
                    </div>
                </div>

            </nav>
        </>
    )
}

export default Navbar
