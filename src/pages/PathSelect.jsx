import React from 'react';
import { useNavigate } from 'react-router-dom';
import zepto_logo from "../assets/img/zepto_logo.png";
import blinkit_logo from "../assets/img/blinkit_logo.png";
import OrbBackground from '../components/OrbBackground';

const PathSelect = () => {
    const navigate = useNavigate();

    const handleEcoSoulClick = () => {
        navigate('/dashboard');
    };

    const handleKineticaClick = () => {
        navigate('/kinetica-dashboard');
    };

    return (
        <>
            <div className='bg-white w-full h-full flex flex-col items-center justify-center h-screen relative'>
                <div className='absolute inset-0 z-0'>
                    <OrbBackground hoverIntensity={0.5} />
                </div>
                <div className='bg-white/20 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-md text-black space-y-10 relative z-10 border border-white/30'>
                    <h1 className='text-black text-4xl font-bold text-center'>Select Organization</h1>
                    <div className='flex flex-col items-center justify-center gap-4'>
                        <button 
                            onClick={handleEcoSoulClick}
                            className='flex items-center justify-center gap-4 bg-green-200 text-black px-4 py-2 rounded-md hover:bg-green-300 transition-colors w-full'
                        >
                            <img src={zepto_logo} alt="EcoSoul" className='w-10 h-15' />
                            <span className='text-black text-lg font-bold'>EcoSoul</span>
                        </button>
                        <button 
                            onClick={handleKineticaClick}
                            className='flex items-center justify-center gap-4 bg-blue-200 text-black px-4 py-2 rounded-md hover:bg-green-300 transition-colors w-full'
                        >
                            <img src={blinkit_logo} alt="Kinetica" className='w-10 h-15' />
                            <span className='text-black text-lg font-bold'>Kinetica</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PathSelect;