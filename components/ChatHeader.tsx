
import React from 'react';

const LeTrungAvatar: React.FC = () => (
    <div className="relative">
        <img
            className="w-10 h-10 rounded-full"
            src="https://picsum.photos/seed/letrung/200"
            alt="Lê Trung's avatar"
        />
        <span className="bottom-0 left-7 absolute w-3.5 h-3.5 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full"></span>
    </div>
);

const ActionIcons: React.FC = () => (
    <div className="flex items-center space-x-4 text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    </div>
);


const ChatHeader: React.FC = () => {
    return (
        <div className="flex items-center justify-between p-3 border-b bg-white shadow-sm">
            <div className="flex items-center space-x-3">
                <LeTrungAvatar />
                <div>
                    <p className="text-md font-semibold text-gray-800">Lê Trung</p>
                    <p className="text-xs text-gray-500">Active now</p>
                </div>
            </div>
            <ActionIcons />
        </div>
    );
};

export default ChatHeader;
