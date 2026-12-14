import {
    FaAmazon,
    FaDeezer,
    FaFacebook,
    FaInstagram,
    FaSoundcloud,
    FaSpotify,
    FaTiktok,
    FaTree,
    FaYoutube,
} from 'react-icons/fa';
import {SiApplemusic, SiTidal, SiYoutubemusic} from 'react-icons/si';
import {Banner, LabelLink, IconLink, LiveDate, Images} from './types';

const winterReleaseDate = new Date(2027, 0, 1);
const today = new Date();
today.setHours(0, 0, 0, 0);
const isReleased = winterReleaseDate <= today;

export const BANNER: Banner = {
    message: isReleased ? 'Unsere neue Single "Winter" ist draußen!' : 'Unsere neue Single "Winter" kommt am 01.01.!',
    button: {
        text: isReleased ? 'Hier hören' : 'Hier pre-saven',
        url: 'https://listen.music-hub.com/TCGFpT',
    },
};

export const LIVE_DATES: LiveDate[] = [
    {
        date: '04.01.2027',
        city: 'Dresden',
        venue: 'Groovestation',
        description: 'Handreicher Newcomer-Reihe',
        button: {
            text: 'Tickets',
            url: 'https://landstreicher-konzerte.de/konzerte/handreicher-indie-dd-27',
        },
        activate: true,
    },
    {
        date: '22.12.2026',
        city: 'Oldenburg',
        venue: 'Oldenbloc',
        description: 'Akustikkonzert',
        button: {text: 'Info', url: 'https://www.instagram.com/oldenbloc/'},
        activate: true,
    },
];

export const FOOTER_LINKS: IconLink[] = [
    {
        name: 'Instagram',
        url: 'https://instagram.com/veloclubband',
        icon: FaInstagram,
    },
    {
        name: 'TikTok',
        url: 'https://tiktok.com/@veloclubband',
        icon: FaTiktok,
    },
    {
        name: 'YouTube',
        url: 'https://youtube.com/@veloclubband',
        icon: FaYoutube,
    },
    {
        name: 'Facebook',
        url: 'https://facebook.com/veloclubband',
        icon: FaFacebook,
    },
    {
        name: 'Linktree',
        url: 'https://linktree.veloclubband.de',
        icon: FaTree,
    },
];

export const MUSIC_PLATFORMS: IconLink[] = [
    {
        name: 'Spotify',
        url: 'https://open.spotify.com/artist/2ATI9IAeXPE31HKReWj40a',
        icon: FaSpotify,
    },
    {
        name: 'Apple Music',
        url: 'https://music.apple.com/de/artist/v%C3%A9loclub/1706116595',
        icon: SiApplemusic,
    },
    {
        name: 'Deezer',
        url: 'https://www.deezer.com/de/artist/229236025',
        icon: FaDeezer,
    },
    {
        name: 'Tidal',
        url: 'https://tidal.com/artist/41872824',
        icon: SiTidal,
    },
    {
        name: 'Amazon Music',
        url: 'https://music.amazon.de/artists/B0CH91199R/v%C3%A9loclub',
        icon: FaAmazon,
    },
    {
        name: 'Youtube Music',
        url: 'https://music.youtube.com/channel/UCQEMKjV88u8Qrxu__8mpfeA',
        icon: SiYoutubemusic,
    },
    {
        name: 'Soundcloud',
        url: 'https://soundcloud.com/veloclubband',
        icon: FaSoundcloud,
    },
];

export const SPOTIFY_EMBED_URL: string = 'https://open.spotify.com/embed/artist/2ATI9IAeXPE31HKReWj40a?theme=0';
export const APPLE_MUSIC_EMBED_URL: string =
    'https://embed.music.apple.com/de/album/gef%C3%BChle-an-gef%C3%BChle-aus/6770928701';
export const YOUTUBE_EMBED_URL: string = 'https://www.youtube.com/embed/v76iIlg8P9o';

export const CONTACT_LINKS: LabelLink[] = [
    {
        label: 'Booking',
        mail: 'booking@veloclubband.de',
    },
    {
        label: 'Kontakt',
        mail: 'hi@veloclubband.de',
    },
    {
        label: 'Pressekit',
        url: 'https://pressekit.veloclubband.de',
    },
];

export const IMAGES: Images = {
    heroImage: {
        image: '/images/hero.webp',
        credit: 'David Scheiermann',
        url: 'https://www.instagram.com/atelier.teufel/',
    },
    aboutImage: {
        image: '/images/portrait.webp',
        credit: 'David Scheiermann',
        url: 'https://www.instagram.com/atelier.teufel/',
    },
};
