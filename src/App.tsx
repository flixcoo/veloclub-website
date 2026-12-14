import {BrowserRouter, Route, Routes} from 'react-router-dom';
import Banner from './components/Banner';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './pages/Home';
import PrivacyPolicy from './pages/Privacy';
import LegalNotice from './pages/LegalNotice';
import NotFoundPage from './pages/NotFoundPage';
import ScrollToTop from './utils/ScrollToTop';

const App = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <div className="App flex min-h-screen flex-col bg-gray-50">
                <Banner />
                <Header />
                <main className="grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/impressum" element={<LegalNotice />} />
                        <Route path="/datenschutz" element={<PrivacyPolicy />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    );
};

export default App;
