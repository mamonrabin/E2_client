import { archivoa } from '@/src/app/font';
import React from 'react';

const TopNav = () => {
    return (
        <div className={`bg-secondary text-white text-center py-2 line-clamp-1 ${archivoa.className}`}>
            <p className='text-sm font-medium uppercase'>Get 10% offer over 3000TK + orders</p>
        </div>
    );
};

export default TopNav;