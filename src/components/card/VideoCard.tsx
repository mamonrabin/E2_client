import Image from 'next/image';
import React from 'react';
import VideoQuickView from './VideoQuickView';
import { TVideo } from '@/src/types';

interface VideoCardProps {
    video:TVideo
}

const VideoCard:React.FC<VideoCardProps> = ({video}) => {
    return (
        <div className=''>
            <div className='lg:h-[420px] w-ful rounded-t relative'>
                <video 
                className='rounded-t'
                src={video.video} autoPlay loop muted playsInline />
            </div>
            <div className='flex gap-2 absolute bottom-12 left-5'>
                <div className='border border-gray-100 rounded p-1'>
                    <Image className='rounded' src={video.thumbelImage} alt='video' width={40} height={40}/>
                </div>
                <div className='text-white'>
                    <h2 className='font-medium text-base capitalize line-clamp-1'>{video.title}</h2>
                    <p>TK.{video.price}</p>
                </div>
            </div>
            <div className=''>
                <VideoQuickView/>
            </div>
        </div>
    );
};

export default VideoCard;