import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { StickyHero } from './components/StickyHero';
import { BookingModal } from './components/BookingModal';
import {
  BottomCtaSection,
  EveningTableSection,
  Footer,
  GallerySection,
  HouseSection,
  PoolBanner,
  RoomsSection,
  SeaSection,
} from './components/Sections';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [bookedRooms, setBookedRooms] = useState({});

  const openBooking = (roomId = null) => {
    setSelectedRoomId(roomId);
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = (roomId, refCode) => {
    setBookedRooms((prev) => ({
      ...prev,
      [roomId]: refCode,
    }));
  };

  return (
    <>
      <Navbar onReserveClick={() => openBooking(null)} />
      <main>
        <StickyHero />
        <HouseSection />
        <RoomsSection onBookRoom={openBooking} bookedRooms={bookedRooms} />
        <PoolBanner />
        <EveningTableSection />
        <SeaSection />
        <GallerySection />
        <BottomCtaSection onReserveClick={() => openBooking(null)} />
      </main>
      <Footer />
      <BookingModal
        isOpen={isBookingOpen}
        initialRoomId={selectedRoomId}
        onClose={() => setIsBookingOpen(false)}
        onConfirmBooking={handleConfirmBooking}
      />
    </>
  );
}
