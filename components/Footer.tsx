
import React from 'react';
import { LinkedInIcon } from './icons';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-white mt-12 border-t border-linkedin-border">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-sm text-linkedin-text-secondary">
                <div className="flex items-center justify-center space-x-2">
                    <LinkedInIcon className="h-5 w-5 text-linkedin-text-secondary"/>
                    <p>&copy; {new Date().getFullYear()} LinkedIn Profile Optimizer AI. This is an independent project and is not affiliated with LinkedIn Corporation.</p>
                </div>
            </div>
        </footer>
    );
};
