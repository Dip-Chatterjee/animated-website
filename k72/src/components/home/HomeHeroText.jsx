import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font1] pt-5 text-center'>
            <div className='text-[9.8vw] flex justify-center items-center uppercase leading-[8.5vw]'>The spark for</div>
            <div className='text-[9.8vw] flex justify-center items-start uppercase leading-[8.5vw]'>
                all
                <div className='h-[9vw] w-[18vw] overflow-hidden -mt-3 rounded-full'>
                <Video />
            </div>things</div>
            <div className='text-[10.8vw] flex justify-center items-center uppercase leading-[8.5vw]'>creative</div>
        </div>
    )
}

export default HomeHeroText
