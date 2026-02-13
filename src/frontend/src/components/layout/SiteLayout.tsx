import { Outlet } from '@tanstack/react-router';
import Header from './Header';
import Footer from './Footer';
import TopOfferBanner from './TopOfferBanner';

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopOfferBanner />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
