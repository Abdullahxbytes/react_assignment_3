import gulfstreamPhoto from './assets/gulfstream-g650.jpg';
import bombardierPhoto from './assets/bombardier-global-express.jpg';
import cessnaPhoto from './assets/cessna-citation.jpg';
import embraerPhoto from './assets/embraer-legacy-600.jpg';

export const AIRCRAFT = [
  {
    id: 'gulfstream-g650',
    name: 'Gulfstream G650',
    category: 'Long-range',
    description: 'Plan international journeys with a long-range cabin for multi-day trips.',
    imageUrl: gulfstreamPhoto,
    imageAlt: 'Gulfstream private jet flying in a clear sky',
  },
  {
    id: 'bombardier-global-6000',
    name: 'Bombardier Global 6000',
    category: 'Long-range',
    description: 'Compare a spacious long-range cabin for longer routes and larger groups.',
    imageUrl: bombardierPhoto,
    imageAlt: 'Bombardier Global Express jet flying against a blue sky',
  },
  {
    id: 'cessna-citation',
    name: 'Cessna Citation',
    category: 'Business jet',
    description: 'Choose a Cessna Citation for direct regional travel.',
    imageUrl: cessnaPhoto,
    imageAlt: 'Cessna Citation private jet on an airport runway',
  },
  {
    id: 'embraer-legacy-600',
    name: 'Embraer Legacy 600',
    category: 'Executive jet',
    description: 'Plan business trips and group travel in an executive cabin.',
    imageUrl: embraerPhoto,
    imageAlt: 'Embraer Legacy 600 jet flying in a clear sky',
  },
];
