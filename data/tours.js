/**
 * Curated All-India tour packages (20 iconic destinations across every region).
 * All images are verified local assets served from /public/images/tours/.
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
    image: '/images/tours/goa-beach.jpg'
  },
  {
    id: 2,
    title: 'Havelock Island & Radhanagar Beach',
    location: 'Port Blair & Havelock',
    state: 'Andaman & Nicobar',
    category: 'Beaches',
    duration: '5 Days / 4 Nights',
    price: 26500,
    seats: 10,
    description:
      'Swim in turquoise coral reefs, kayak through serene mangroves, and watch unforgettable sunsets on the powdery sands of Radhanagar Beach.',
    image: '/images/tours/andaman-radhanagar.jpg'
  },
  {
    id: 3,
    title: 'Royal Jaipur Heritage Tour',
    location: 'Jaipur',
    state: 'Rajasthan',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    price: 9800,
    seats: 14,
    description:
      'Walk through the Pink City visiting Amber Fort, Hawa Mahal, City Palace, and Jantar Mantar. Includes guided bazaar walks and a traditional Rajasthani cultural dinner.',
    image: '/images/tours/jaipur-hawa-mahal.jpg'
  },
  {
    id: 4,
    title: 'Taj Mahal & Agra Heritage Trail',
    location: 'Agra & Fatehpur Sikri',
    state: 'Uttar Pradesh',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    price: 11800,
    seats: 16,
    description:
      'Witness sunrise at the Taj Mahal in Agra, wander through the sandstone courtyards of Agra Fort, and explore the royal ghost city of Fatehpur Sikri.',
    image: '/images/tours/agra-taj-mahal.jpg'
  },
  {
    id: 5,
    title: 'Hampi Ruins & Temple Trail',
    location: 'Hampi',
    state: 'Karnataka',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    price: 14500,
    seats: 14,
    description:
      'Cycle past sculpted stone temples and Virupaksha’s towering gopuram amidst dramatic boulder-strewn hills overlooking the Tungabhadra River.',
    image: '/images/tours/hampi-chariot.jpg'
  },
  {
    id: 6,
    title: 'Ajanta & Ellora Rock-Cut Caves',
    location: 'Aurangabad (Chhatrapati Sambhajinagar)',
    state: 'Maharashtra',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    price: 13200,
    seats: 16,
    description:
      'Marvel at the monolithic Kailasa Temple carved from a single cliff at Ellora alongside the ancient painted Buddhist murals of Ajanta.',
    image: '/images/tours/ellora-kailasa.jpg'
  },
  {
    id: 7,
    title: 'Khajuraho Sandstone Temples',
    location: 'Khajuraho',
    state: 'Madhya Pradesh',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    price: 12900,
    seats: 12,
    description:
      'Discover the UNESCO masterpiece spires of Kandariya Mahadeva Temple, intricate stone carvings, and peaceful evening sound-and-light shows.',
    image: '/images/tours/khajuraho-temple.jpg'
  },
  {
    id: 8,
    title: 'Hyderabad Charminar & Royal Forts',
    location: 'Hyderabad',
    state: 'Telangana',
    category: 'Heritage',
    duration: '3 Days / 2 Nights',
    price: 9600,
    seats: 18,
    description:
      'Explore Golconda Fort, the bustling pearl bazaars around Charminar, serene Hussain Sagar sunsets, and authentic Hyderabadi biryani walks.',
    image: '/images/tours/hyderabad-charminar.jpg'
  },
  {
    id: 9,
    title: 'Great Rann of Kutch Escape',
    location: 'Dhordo & Bhuj',
    state: 'Gujarat',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    price: 16500,
    seats: 12,
    description:
      'Watch moonlit horizons stretch across the white salt desert of the Great Rann and meet master artisans in Bhuj handicraft villages.',
    image: '/images/tours/rann-of-kutch.jpg'
  },
  {
    id: 10,
    title: 'Madurai & Tamil Temple Circuit',
    location: 'Madurai & Thanjavur',
    state: 'Tamil Nadu',
    category: 'Heritage',
    duration: '4 Days / 3 Nights',
    price: 13900,
    seats: 14,
    description:
      'Stand beneath vibrant sculpted gopurams in Madurai, witness centuries-old Dravidian temple rituals, and savor authentic filter coffee and Chettinad fare.',
    image: '/images/tours/madurai-meenakshi.jpg'
  },
  {
    id: 11,
    title: 'Manali Mountain Adventure',
    location: 'Manali & Solang Valley',
    state: 'Himachal Pradesh',
    category: 'Mountains',
    duration: '5 Days / 4 Nights',
    price: 16500,
    seats: 12,
    description:
      'Experience snow-capped Himalayan peaks, Solang Valley adventures, Atal Tunnel sightseeing, and peaceful evenings in Old Manali surrounded by pine forests.',
    image: '/images/tours/manali-himalayas.jpg'
  },
  {
    id: 12,
    title: 'Leh-Ladakh High-Altitude Expedition',
    location: 'Leh & Pangong Lake',
    state: 'Ladakh',
    category: 'Mountains',
    duration: '7 Days / 6 Nights',
    price: 28500,
    seats: 8,
    description:
      'Ride across dramatic high-altitude highways, camp beside shimmering Pangong Lake, and visit ancient Buddhist monasteries framed by desert peaks.',
    image: '/images/tours/ladakh-pangong.jpg'
  },
  {
    id: 13,
    title: 'Gangtok & Tsomgo Lake Retreat',
    location: 'Gangtok & Tsomgo',
    state: 'Sikkim',
    category: 'Mountains',
    duration: '5 Days / 4 Nights',
    price: 19800,
    seats: 12,
    description:
      'Wake up to Kanchenjunga sunrise views, visit the glacial high-altitude waters of Tsomgo Lake, and stroll through peaceful monasteries in Sikkim.',
    image: '/images/tours/sikkim-tsomgo.jpg'
  },
  {
    id: 14,
    title: 'Darjeeling Tea Hills & Peaks',
    location: 'Darjeeling',
    state: 'West Bengal',
    category: 'Mountains',
    duration: '4 Days / 3 Nights',
    price: 14800,
    seats: 14,
    description:
      'Sip single-estate tea at sunrise over the Eastern Himalayas, visit hilltop stupas lined with prayer flags, and ride the heritage Toy Train.',
    image: '/images/tours/darjeeling-tea-hills.jpg'
  },
  {
    id: 15,
    title: 'Kerala Backwaters Retreat',
    location: 'Alleppey & Munnar',
    state: 'Kerala',
    category: 'Nature',
    duration: '6 Days / 5 Nights',
    price: 21000,
    seats: 10,
    description:
      'Drift through tranquil palm-fringed backwaters on a traditional houseboat in Alleppey, then unwind amidst misty tea plantations and spice gardens.',
    image: '/images/tours/kerala-backwaters.jpg'
  },
  {
    id: 16,
    title: 'Meghalaya Living Root Bridges',
    location: 'Shillong, Sohra & Nongriat',
    state: 'Meghalaya',
    category: 'Nature',
    duration: '5 Days / 4 Nights',
    price: 18200,
    seats: 12,
    description:
      'Trek down misty forest trails to the iconic double-decker living root bridge in Nongriat, row on crystal-clear Dawki waters, and chase waterfalls.',
    image: '/images/tours/meghalaya-living-root-bridge.jpg'
  },
  {
    id: 17,
    title: 'Kaziranga One-Horned Rhino Safari',
    location: 'Kaziranga National Park',
    state: 'Assam',
    category: 'Nature',
    duration: '4 Days / 3 Nights',
    price: 17900,
    seats: 12,
    description:
      'Spot the rare Indian one-horned rhinoceros on guided jeep safaris through Kaziranga’s tall elephant grass, wetlands, and sal forests.',
    image: '/images/tours/kaziranga-rhino.jpg'
  },
  {
    id: 18,
    title: 'Rishikesh Yoga & River Rafting',
    location: 'Rishikesh',
    state: 'Uttarakhand',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: 7500,
    seats: 20,
    description:
      'Blend thrill with serenity on the banks of the Ganges — enjoy white-water rafting, guided morning yoga, iconic riverside temples, and evening Ganga Aarti.',
    image: '/images/tours/rishikesh-ganga.jpg'
  },
  {
    id: 19,
    title: 'Amritsar Golden Temple & Heritage',
    location: 'Amritsar',
    state: 'Punjab',
    category: 'Spiritual',
    duration: '3 Days / 2 Nights',
    price: 8800,
    seats: 20,
    description:
      'Experience the golden reflection of Harmandir Sahib at dusk, partake in the community langar, savor Punjabi street food, and visit Wagah Border.',
    image: '/images/tours/amritsar-golden-temple.jpg'
  },
  {
    id: 20,
    title: 'Konark Sun Temple & Puri Coast',
    location: 'Konark & Puri',
    state: 'Odisha',
    category: 'Spiritual',
    duration: '4 Days / 3 Nights',
    price: 10800,
    seats: 16,
    description:
      'Admire the towering carved chariot architecture of Konark Sun Temple, visit sacred Puri shrines, and watch sunrise waves along the Bay of Bengal.',
    image: '/images/tours/konark-sun-temple.jpg'
  }
];

module.exports = tours;
