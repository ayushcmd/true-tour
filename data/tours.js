/**
 * Curated All-India tour packages covering every Indian state
 * plus iconic union territory destinations (Ladakh & Andaman).
 * Used by seed.js to populate MongoDB.
 */
const tours = [
  {
    id: 1,
    title: 'Goa Beach Escape',
    location: 'North & South Goa',
    state: 'Goa',
    category: 'Beaches',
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
    location: 'Jaipur',
    state: 'Rajasthan',
    category: 'Heritage',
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
    location: 'Manali & Solang Valley',
    state: 'Himachal Pradesh',
    category: 'Mountains',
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
    location: 'Alleppey & Munnar',
    state: 'Kerala',
    category: 'Nature',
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
    location: 'Leh & Pangong Lake',
    state: 'Ladakh',
    category: 'Mountains',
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
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: 7500,
    seats: 20,
    description:
      'Blend thrill with serenity on the banks of the Ganges. Enjoy white-water rafting, guided morning yoga sessions, cliff views, and the iconic Ganga Aarti at Triveni Ghat.',
    image:
      'https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 7,
    title: 'Taj Mahal & Varanasi Trail',
    location: 'Agra & Varanasi',
    state: 'Uttar Pradesh',
    category: 'Heritage',
    duration: '5 Days / 4 Nights',
    price: 13800,
    seats: 16,
    description:
      'Witness sunrise at the Taj Mahal in Agra, explore Fatehpur Sikri, and experience the timeless evening Ganga Aarti from a wooden boat in Varanasi.',
    image:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 8,
    title: 'Araku Valley & Visakhapatnam Coast',
    location: 'Visakhapatnam & Araku',
    state: 'Andhra Pradesh',
    category: 'Nature',
    duration: '4 Days / 3 Nights',
    price: 11200,
    seats: 15,
    description:
      'Take the scenic hill route to Araku coffee plantations and Borra Caves, then unwind along the golden bays of Rushikonda and RK Beach.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 9,
    title: 'Tawang Monastery & Sela Pass',
    location: 'Tawang',
    state: 'Arunachal Pradesh',
    category: 'Mountains',
    duration: '6 Days / 5 Nights',
    price: 23500,
    seats: 10,
    description:
      'Cross the snow-framed Sela Pass to explore India’s largest Buddhist monastery, alpine lakes, and vibrant Monpa mountain villages.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 10,
    title: 'Kaziranga Rhino Safari & Majuli',
    location: 'Kaziranga & Majuli',
    state: 'Assam',
    category: 'Nature',
    duration: '5 Days / 4 Nights',
    price: 17900,
    seats: 12,
    description:
      'Spot one-horned rhinos on jeep safaris in Kaziranga National Park and ferry across the Brahmaputra to the serene river island of Majuli.',
    image:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 11,
    title: 'Bodh Gaya & Nalanda Circuit',
    location: 'Bodh Gaya & Rajgir',
    state: 'Bihar',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: 8900,
    seats: 18,
    description:
      'Visit the UNESCO Mahabodhi Temple and sacred Bodhi Tree in Bodh Gaya, then walk through the ancient ruins of Nalanda University and Rajgir hills.',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 12,
    title: 'Bastar & Chitrakote Falls Explorer',
    location: 'Jagdalpur',
    state: 'Chhattisgarh',
    category: 'Nature',
    duration: '4 Days / 3 Nights',
    price: 10500,
    seats: 14,
    description:
      'Marvel at the thunderous horseshoe Chitrakote Waterfalls, limestone caves of Kanger Valley, and authentic tribal craft markets of Bastar.',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 13,
    title: 'Rann of Kutch & Gir Safari',
    location: 'Kutch & Sasan Gir',
    state: 'Gujarat',
    category: 'Heritage',
    duration: '5 Days / 4 Nights',
    price: 18500,
    seats: 12,
    description:
      'Watch moonlit magic over the Great White Rann, explore Bhuj handicraft villages, and track Asiatic lions on a morning safari in Gir.',
    image:
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 14,
    title: 'Kurukshetra & Sultanpur Retreat',
    location: 'Kurukshetra & Gurugram',
    state: 'Haryana',
    category: 'Spiritual',
    duration: '2 Days / 1 Night',
    price: 6200,
    seats: 20,
    description:
      'Experience the serene evening lamps at Brahma Sarovar, visit historic Kurukshetra museums, and enjoy birdwatching trails at Sultanpur National Park.',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 15,
    title: 'Netarhat Hills & Hundru Falls',
    location: 'Ranchi & Netarhat',
    state: 'Jharkhand',
    category: 'Nature',
    duration: '4 Days / 3 Nights',
    price: 9400,
    seats: 15,
    description:
      'Catch golden sunrises over the forested plateaus of Netarhat, chase cascading waterfalls around Ranchi, and unwind in peaceful pine valleys.',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 16,
    title: 'Hampi Ruins & Coorg Coffee Estates',
    location: 'Hampi & Coorg',
    state: 'Karnataka',
    category: 'Heritage',
    duration: '6 Days / 5 Nights',
    price: 17500,
    seats: 14,
    description:
      'Cycle past sculpted stone chariots and boulder temples in Hampi, then slow down amidst misty coffee plantations and Abbey Falls in Coorg.',
    image:
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 17,
    title: 'Khajuraho & Bandhavgarh Heritage',
    location: 'Khajuraho & Bandhavgarh',
    state: 'Madhya Pradesh',
    category: 'Heritage',
    duration: '5 Days / 4 Nights',
    price: 16800,
    seats: 12,
    description:
      'Admire the UNESCO sandstone temples of Khajuraho and embark on guided wilderness drives through Bandhavgarh’s sal forests.',
    image:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 18,
    title: 'Lonavala, Ajanta & Ellora Trail',
    location: 'Aurangabad & Lonavala',
    state: 'Maharashtra',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    price: 13200,
    seats: 16,
    description:
      'Marvel at the rock-cut cave masterpieces of Ajanta and Ellora, paired with misty Sahyadri ridge viewpoints around Lonavala.',
    image:
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 19,
    title: 'Loktak Lake & Imphal Valley',
    location: 'Imphal & Moirang',
    state: 'Manipur',
    category: 'Nature',
    duration: '4 Days / 3 Nights',
    price: 15600,
    seats: 10,
    description:
      'Glide past the floating phumdis of Loktak Lake, visit the world’s only floating national park, and discover Imphal’s vibrant Ima Keithel market.',
    image:
      'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 20,
    title: 'Cherrapunji & Dawki Living Bridges',
    location: 'Shillong, Sohra & Dawki',
    state: 'Meghalaya',
    category: 'Nature',
    duration: '5 Days / 4 Nights',
    price: 18200,
    seats: 12,
    description:
      'Trek to ancient living root bridges, row on the crystal-clear Umngot River in Dawki, and chase dramatic waterfalls across Cherrapunji.',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 21,
    title: 'Aizawl Cloud Hills & Reiek Peak',
    location: 'Aizawl & Reiek',
    state: 'Mizoram',
    category: 'Mountains',
    duration: '4 Days / 3 Nights',
    price: 16200,
    seats: 10,
    description:
      'Wake up to mist-draped ridge towns in Aizawl, hike Reiek Heritage Village for panoramic valley views, and experience warm Mizo hospitality.',
    image:
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 22,
    title: 'Kohima & Dzukou Valley Trek',
    location: 'Kohima & Dzukou',
    state: 'Nagaland',
    category: 'Mountains',
    duration: '5 Days / 4 Nights',
    price: 19400,
    seats: 10,
    description:
      'Explore Angami heritage villages around Kohima and hike through emerald rolling meadows studded with seasonal lilies in Dzukou Valley.',
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 23,
    title: 'Puri Beach & Konark Sun Temple',
    location: 'Puri, Konark & Chilika',
    state: 'Odisha',
    category: 'Spiritual',
    duration: '4 Days / 3 Nights',
    price: 10800,
    seats: 16,
    description:
      'Visit the sacred Jagannath Temple, admire the carved wheel chariot at Konark Sun Temple, and spot Irrawaddy dolphins at Chilika Lake.',
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 24,
    title: 'Amritsar Golden Temple & Wagah',
    location: 'Amritsar',
    state: 'Punjab',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: 8800,
    seats: 20,
    description:
      'Experience the glowing serenity of Harmandir Sahib, partake in the community langar, savor Punjabi street food, and attend the Wagah Border ceremony.',
    image:
      'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 25,
    title: 'Gangtok, Tsomgo Lake & Pelling',
    location: 'Gangtok & Pelling',
    state: 'Sikkim',
    category: 'Mountains',
    duration: '5 Days / 4 Nights',
    price: 19800,
    seats: 12,
    description:
      'Wake up to Kanchenjunga sunrise views, visit high-altitude glacial Tsomgo Lake, and stroll through peaceful monasteries in Pelling.',
    image:
      'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 26,
    title: 'Ooty Hills & Madurai Temples',
    location: 'Ooty & Madurai',
    state: 'Tamil Nadu',
    category: 'Heritage',
    duration: '5 Days / 4 Nights',
    price: 14900,
    seats: 14,
    description:
      'Marvel at the towering colorful gopurams of Meenakshi Amman Temple in Madurai, then ride the Nilgiri hills into cool tea estates of Ooty.',
    image:
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 27,
    title: 'Hyderabad Royal Charminar & Ramoji',
    location: 'Hyderabad',
    state: 'Telangana',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    price: 9600,
    seats: 18,
    description:
      'Explore Golconda Fort, the bustling bazaars around Charminar, serene Hussain Sagar sunsets, and authentic Hyderabadi biryani walks.',
    image:
      'https://images.unsplash.com/photo-1572445271230-a78b5944a659?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 28,
    title: 'Ujjayanta Palace & Neermahal Escape',
    location: 'Agartala & Melaghar',
    state: 'Tripura',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    price: 11500,
    seats: 12,
    description:
      'Admire the white Mughal-style Neermahal water palace floating on Rudrasagar Lake and discover the royal gardens of Ujjayanta Palace.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 29,
    title: 'Darjeeling Tea Hills & Sundarbans',
    location: 'Darjeeling & Kolkata',
    state: 'West Bengal',
    category: 'Mountains',
    duration: '5 Days / 4 Nights',
    price: 15800,
    seats: 14,
    description:
      'Sip single-estate tea at sunrise over Tiger Hill, ride the heritage Darjeeling Himalayan Railway, and enjoy Kolkata’s colonial charm.',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 30,
    title: 'Havelock Island & Radhanagar Beach',
    location: 'Port Blair & Havelock',
    state: 'Andaman & Nicobar',
    category: 'Beaches',
    duration: '5 Days / 4 Nights',
    price: 26500,
    seats: 10,
    description:
      'Swim in turquoise coral reefs, kayak through serene mangroves, and watch unforgettable sunsets on the powdery sands of Radhanagar Beach.',
    image:
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80'
  }
];

module.exports = tours;
