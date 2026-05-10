import React from 'react';
import { Calendar, List, Ticket } from 'lucide-react';
import Link from 'next/link'; // <-- INI YANG BIKIN BISA PINDAH PAGE 🚀

const WelcomeBanner = () => {
  return (
    <div className="relative bg-[#1a73e8] rounded-xl p-8 mb-8 overflow-hidden flex items-center justify-between shadow-sm">
      <div className="relative z-10">
        <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Selamat Datang !</h1>
        <p className="text-white text-lg font-medium opacity-90">Yosan Sonjayas - Perguruan tinggi</p>
      </div>
      
      {/* Decorative Square Pattern */}
      <div className="absolute top-0 right-8 h-full flex items-start -mt-4 opacity-90">
        <div className="grid grid-cols-4 gap-1">
          {/* Row 1 */}
          <div className="w-8 h-8 bg-white"></div>
          <div className="w-8 h-8 bg-transparent"></div>
          <div className="w-8 h-8 bg-white"></div>
          <div className="w-8 h-8 bg-white"></div>
          
          {/* Row 2 */}
          <div className="w-8 h-8 bg-transparent"></div>
          <div className="w-8 h-8 bg-white"></div>
          <div className="w-8 h-8 bg-transparent"></div>
          <div className="w-8 h-8 bg-white"></div>
          
          {/* Row 3 */}
          <div className="w-8 h-8 bg-transparent"></div>
          <div className="w-8 h-8 bg-transparent"></div>
          <div className="w-8 h-8 bg-white"></div>
          <div className="w-8 h-8 bg-transparent"></div>
        </div>
      </div>
    </div>
  );
};

interface EventCardProps {
  id: number; // <-- Tambahan supaya sistem tahu ini event nomor berapa
  image: string;
  title: string;
  duration: string;
  typesCount: string;
  price: string;
}

const EventCard: React.FC<EventCardProps> = ({ id, image, title, duration, typesCount, price }) => {
  return (
    <div className="bg-white rounded-xl border border-blue-300 shadow-sm flex flex-col hover:shadow-md transition-shadow duration-200 p-1.5">
      <div className="w-full rounded-lg overflow-hidden border border-gray-50 bg-gray-50/50 flex items-center justify-center">
         <img src={image} alt={title} className="w-full h-auto object-contain" />
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="text-lg font-bold text-gray-900 mb-4 line-clamp-2">{title}</h3>
        
        <div className="space-y-3 mb-6 flex-grow">
          <div className="flex items-center text-sm text-gray-700">
            <Calendar className="w-5 h-5 mr-3 text-gray-600 shrink-0" />
            <span className="flex-1">Durasi Lomba : <span className="font-semibold">{duration}</span></span>
          </div>
          <div className="flex items-center text-sm text-gray-700">
            <List className="w-5 h-5 mr-3 text-gray-600 shrink-0" />
            <span className="flex-1">Jumlah Jenis Lomba : <span className="font-semibold">{typesCount}</span></span>
          </div>
          <div className="flex items-center text-sm text-gray-700">
            <Ticket className="w-5 h-5 mr-3 text-gray-600 shrink-0" />
            <span className="flex-1">Biaya Pendaftaran : <span className="font-semibold">{price}</span></span>
          </div>
        </div>
        
        {/* Tombol dibungkus Link menuju /peserta/[id] */}
        <Link href={`/peserta/${id}`} className="w-full mt-auto">
          <button className="w-full bg-[#1a73e8] hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors duration-200 text-sm">
            Detail Event
          </button>
        </Link>
      </div>
    </div>
  );
};

const App = () => {
  const events = [
    {
      id: 1,
      title: 'Hackaton New Year+',
      duration: '26 Maret - 27 Maret 2026',
      typesCount: '5 Jenis Lomba',
      price: 'Rp 100.000.000.000.000',
      image: 'images/picture1.png'
    },
    {
      id: 2,
      title: 'Digital Creative Works Competition',
      duration: '26 Maret - 27 Maret 2026',
      typesCount: '5 Jenis Lomba',
      price: 'Rp 100.000.000.000.000',
      image: 'images/picture2.png'
    },
    {
      id: 3,
      title: 'PRADIPA ACARYA',
      duration: '26 Maret - 27 Maret 2026',
      typesCount: '5 Jenis Lomba',
      price: 'Rp 100.000.000.000.000',
      image: 'images/picture3.png'
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800 pb-16 pt-8">
      <div className="max-w-[1100px] mx-auto px-6">
        <WelcomeBanner />
        
        <div className="mb-6">
          <h2 className="text-[#1a73e8] text-2xl font-bold mb-1 tracking-tight">Event dan Jenis lomba yang Tersedia</h2>
          <p className="text-blue-400 text-base">Cek Event serta List Lomba yang tersedia</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard 
              key={event.id}
              id={event.id} // <-- Lempar id dari data array ke komponen
              title={event.title}
              duration={event.duration}
              typesCount={event.typesCount}
              price={event.price}
              image={event.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
