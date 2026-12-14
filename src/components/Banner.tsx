import {useLocation} from 'react-router-dom';
import {BANNER} from '../data/content';

const shouldShowBanner = (publishAt?: Date, expireAt?: Date): boolean => {
    const now = new Date();
    if (publishAt != null && now < publishAt) return false;
    if (expireAt) {
        const end = new Date(expireAt.getFullYear(), expireAt.getMonth(), expireAt.getDate() + 1);
        if (now >= end) return false;
    }
    return true;
};

const Banner = () => {
    const location = useLocation();
    const message = BANNER.message.trim();
    if (location.pathname !== '/' || !shouldShowBanner(BANNER.publishAt, BANNER.expireAt) || message.trim().length == 0)
        return null;

    const button = BANNER.button;

    return (
        <aside aria-label="Hinweis" className="w-full border-b border-gray-200 bg-gray-100 text-black">
            <div className="mx-auto flex max-w-275 items-center justify-center gap-3 px-6 py-2 text-xs sm:text-sm">
                <p className="truncate">{message}</p>
                {button && (
                    <a
                        href={button.url}
                        target={'_blank noopener noreferrer'}
                        className="shrink-0 font-semibold whitespace-nowrap text-orange-600 underline! underline-offset-2 transition-colors duration-300 hover:text-black"
                    >
                        {button.text || 'Mehr'}
                    </a>
                )}
            </div>
        </aside>
    );
};

export default Banner;
