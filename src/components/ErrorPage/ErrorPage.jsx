import { NavLink } from 'react-router-dom';
import errorImg from '../../assets/error.png'
const ErrorPage = () => {
    return (
        <div className='flex flex-col justify-center items-center my-24'>
            <img className='w-6/12 h-[300px]' src={errorImg} alt="" />
            <h1 className='text-6xl font-bold text-red-500 my-6'>Not Found Page</h1>
            <NavLink to='/'><button className='text-xl bg-green-400 btn'>Go Home</button></NavLink>
        </div>
    );
};

export default ErrorPage;