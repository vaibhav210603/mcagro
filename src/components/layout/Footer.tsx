import { MRC_LIVING_URL } from '../../config/links';
import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer className="bg-white py-12 border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-brand-900 font-bold text-xl">MRC AgroTech ltd.</div>

                <div className="flex gap-8 text-sm text-gray-500">
                    <a href="#" className="hover:text-brand-900 transition-colors">Privacy Policy</a>
                    <a href={MRC_LIVING_URL} className="hover:text-brand-900 transition-colors">MRC Living</a>
                    <a href="https://agronicaseeds.com/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-900 transition-colors">Group Companies</a>
                    <Link to="/terms" className="hover:text-brand-900 transition-colors">Terms of Service</Link>
                    <a href="#" className="hover:text-brand-900 transition-colors">Sitemap</a>
                </div>

                <div className="text-sm text-gray-400">
                    © 2026 MRC Agrotech Ltd. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};
