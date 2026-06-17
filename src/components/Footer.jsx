import React from 'react';

const Footer = () => {
    return (
        <div className='text-center p-5' style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
            &copy; {new Date().getFullYear()} Copyright:{' '}
            <a className='text-dark' href='http://localhost:5173/'>
                AuthiFy
            </a>
        </div>

    );
}
export default Footer;