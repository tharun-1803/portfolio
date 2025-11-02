import "./index.css"

const Header=()=>{
    return(
        <nav className="nav-header">
            <div className="nav-content">
                <p className="website-logo">TA</p>
                <ul className="nav-menu">
                    <li>
                        <a href="https://github.com/tharun-1803?tab=repositories" target="/blank">
                            <img 
                                className="social-network-img" 
                                src="https://assets.ccbp.in/frontend/react-js/projects-github-img.png"
                                alt="Git Hub"
                            />
                        </a>
                    </li>
                    <li>
                        <a href="https://www.linkedin.com/in/avulatharun" target="/blank">
                            <img 
                                className="social-network-img" 
                                src="https://assets.ccbp.in/frontend/react-js/projects-linkedin-img.png"
                                alt="Linked-In"
                            />
                        </a>
                    </li>
                    {/* <li>
                        <img 
                            className="social-network-img" 
                            src="https://assets.ccbp.in/frontend/react-js/projects-twitter-img.png"
                            alt="X"
                        />
                    </li> */}
                </ul>
            </div>
        </nav>
    )     
}

export default Header