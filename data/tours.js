/**
 * In-memory sample tour packages for Step 2 (MVP).
 * Will be migrated to MongoDB with Mongoose in Step 4.
 */
const tours = [
  {
    id: 1,
    title: 'Goa Beach Escape',
    location: 'Goa, India',
    duration: '4 Days / 3 Nights',
    price: 12500,
    seats: 18,
    description:
      'Relax along sun-kissed beaches in North and South Goa, explore historic Portuguese forts, enjoy sunset cruises on the Mandovi River, and savor authentic coastal cuisine.',
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 2,
    title: 'Royal Jaipur Heritage Tour',
    location: 'Jaipur, Rajasthan',
    duration: '3 Days / 2 Nights',
    price: 9800,
    seats: 14,
    description:
      'Walk through the Pink City visiting Amber Fort, Hawa Mahal, City Palace, and Jantar Mantar. Includes guided bazaar walks and a traditional Rajasthani cultural dinner.',
    image:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 3,
    title: 'Manali Mountain Adventure',
    location: 'Manali, Himachal Pradesh',
    duration: '5 Days / 4 Nights',
    price: 16500,
    seats: 12,
    description:
      'Experience snow-capped Himalayan peaks, Solang Valley adventures, Atal Tunnel sightseeing, and peaceful evenings in Old Manali surrounded by pine forests.',
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 4,
    title: 'Kerala Backwaters Retreat',
    location: 'Alleppey & Munnar, Kerala',
    duration: '6 Days / 5 Nights',
    price: 21000,
    seats: 10,
    description:
      'Drift through tranquil palm-fringed backwaters on a traditional houseboat in Alleppey, then unwind amidst misty tea plantations and spice gardens in Munnar.',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    title: 'Leh-Ladakh High-Altitude Expedition',
    location: 'Ladakh, India',
    duration: '7 Days / 6 Nights',
    price: 28500,
    seats: 8,
    description:
      'Conquer Khardung La, camp beside the shimmering waters of Pangong Lake, and visit ancient Buddhist monasteries set against dramatic desert mountain landscapes.',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 6,
    title: 'Rishikesh Yoga & River Rafting',
    location: 'Rishikesh, Uttarakhand',
    duration: '3 Days / 2 Nights',
    price: 7500,
    seats: 20,
    description:
      'Blend thrill with serenity on the banks of the Ganges. Enjoy white-water rafting, guided morning yoga sessions, cliff views, and the iconic Ganga Aarti at Triveni Ghat.',
    image:
      'https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=1000&q=80'
  }
];

module.exports = tours;
