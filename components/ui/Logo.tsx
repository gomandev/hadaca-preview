import React from 'react';

export const Logo = ({ className = "" }: { className?: string }) => {
    return (
        <div className={`flex items-center gap-1 ${className}`}>
            {/* Symbol Container */}
            <div className="flex items-end -space-x-1">
                {/* First Figure */}
                <div className="relative flex flex-col items-center">
                    {/* Head */}
                    <div className="w-2.5 h-1.5 bg-gold-500 mb-0.5 rounded-[1px]"></div>
                    {/* Body (Plus Sign) */}
                    <div className="relative w-6 h-6 flex items-center justify-center text-gold-500">
                        <div className="absolute w-1.5 h-full bg-current rounded-[1px]"></div>
                        <div className="absolute w-full h-1.5 bg-current rounded-[1px]"></div>
                    </div>
                </div>

                {/* Second Figure */}
                <div className="relative flex flex-col items-center">
                    {/* Head */}
                    <div className="w-2.5 h-1.5 bg-gold-500 mb-0.5 rounded-[1px]"></div>
                    {/* Body (Plus Sign) */}
                    <div className="relative w-6 h-6 flex items-center justify-center text-gold-500">
                        <div className="absolute w-1.5 h-full bg-current rounded-[1px]"></div>
                        <div className="absolute w-full h-1.5 bg-current rounded-[1px]"></div>
                    </div>
                </div>
            </div>

            {/* Text */}
            <span className="text-2xl font-bold tracking-tighter text-white">
                adaca<span className="text-gold-500">.</span>
            </span>
        </div>
    );
};
