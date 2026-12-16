import { Link } from 'react-router';

const Nav = () => {

    return(

        <div className='flex flex-col text-sm'>
            <Link to={"/"} >Dashboard</Link>
            <Link to={"/calendar"}>Calendar</Link>
            <Link to={"/tasks"}>Tasks</Link>
        </div>
    )
}

export default Nav;