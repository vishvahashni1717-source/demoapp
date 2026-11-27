import React from "react";
import {Outlet,Link} from 'react-router-dom';
function Layout(){
    return(
        <div>
            <nav>
                <Link to="/Home">Home</Link>|<Link to="About_Us">AboutUs</Link>{' '}
                <Link to="/Contact">Contact</Link>
            </nav>
            <hr />
            <Outlet />



        </div>
        
    );
}
export default Layout;