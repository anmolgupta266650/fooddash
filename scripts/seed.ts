import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, writeBatch } from 'firebase/firestore';
import { firebaseConfig } from '../src/firebase/config';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const restaurants = [
  {
    id: 'taj-mahal-delights',
    name: 'Taj Mahal Delights',
    cuisine: 'North Indian',
    rating: 4.7,
    deliveryTime: '30-40 min',
    image: 'restaurant-1',
    contact: {
      phone: '123-456-7890',
      address: '123 Spice Street, Flavor Town',
    },
  },
  {
    id: 'kerala-kitchen',
    name: 'Kerala Kitchen',
    cuisine: 'South Indian',
    rating: 4.5,
    deliveryTime: '25-35 min',
    image: 'restaurant-2',
    contact: {
      phone: '123-456-7891',
      address: '456 Coconut Ave, Flavor Town',
    },
  },
  {
    id: 'mumbai-masala',
    name: 'Mumbai Masala',
    cuisine: 'Street Food',
    rating: 4.8,
    deliveryTime: '20-30 min',
    image: 'restaurant-3',
    contact: {
      phone: '123-456-7892',
      address: '789 Chaat Circle, Flavor Town',
    },
  },
  {
    id: 'goan-getaway',
    name: 'Goan Getaway',
    cuisine: 'Goan',
    rating: 4.6,
    deliveryTime: '35-45 min',
    image: 'restaurant-4',
    contact: {
      phone: '123-456-7893',
      address: '101 Beach Rd, Flavor Town',
    },
  },
];

const menuItems = {
  'taj-mahal-delights': [
    { id: 'butter-chicken', name: 'Butter Chicken', description: 'Creamy and rich tomato-based curry with tender chicken.', price: 15.99, image: 'menu-item-pasta' },
    { id: 'palak-paneer', name: 'Palak Paneer', description: 'Spinach and cottage cheese curry.', price: 13.99, image: 'menu-item-sushi' },
    { id: 'garlic-naan', name: 'Garlic Naan', description: 'Soft flatbread with garlic and butter.', price: 3.99, image: 'menu-item-pizza' },
  ],
  'kerala-kitchen': [
    { id: 'masala-dosa', name: 'Masala Dosa', description: 'Crispy rice crepe filled with spiced potatoes.', price: 10.99, image: 'menu-item-ramen' },
    { id: 'appam-stew', name: 'Appam with Stew', description: 'Fluffy rice hoppers with a mild vegetable stew.', price: 11.99, image: 'menu-item-burger' },
    { id: 'fish-moilee', name: 'Fish Moilee', description: 'Creamy fish curry with coconut milk.', price: 16.99, image: 'menu-item-tacos' },
  ],
  'mumbai-masala': [
    { id: 'pav-bhaji', name: 'Pav Bhaji', description: 'Spicy mashed vegetable curry served with soft bread rolls.', price: 9.99, image: 'menu-item-pizza' },
    { id: 'vada-pav', name: 'Vada Pav', description: 'The iconic Mumbai street food burger.', price: 5.99, image: 'menu-item-burger' },
    { id: 'pani-puri', name: 'Pani Puri', description: 'Hollow pastry balls filled with spiced water, chutney, and potatoes.', price: 7.99, image: 'menu-item-sushi' },
  ],
  'goan-getaway': [
    { id: 'prawn-curry', name: 'Goan Prawn Curry', description: 'Spicy and tangy prawn curry with coconut.', price: 17.99, image: 'menu-item-pasta' },
    { id: 'vindaloo', name: 'Pork Vindaloo', description: 'A fiery and flavorful pork curry.', price: 16.99, image: 'menu-item-tacos' },
    { id: 'bebinca', name: 'Bebinca', description: 'A traditional layered Goan pudding.', price: 6.99, image: 'menu-item-ramen' },
  ],
};


async function seedDatabase() {
  console.log('Starting to seed database...');

  try {
    const batch = writeBatch(db);

    // Add restaurants
    restaurants.forEach(restaurant => {
      const restRef = doc(db, 'restaurants', restaurant.id);
      batch.set(restRef, restaurant);
    });

    // Add menu items for each restaurant
    for (const restaurant of restaurants) {
      const items = menuItems[restaurant.id as keyof typeof menuItems];
      if (items) {
        items.forEach(item => {
          const itemRef = doc(db, 'restaurants', restaurant.id, 'menuItems', item.id);
          batch.set(itemRef, item);
        });
      }
    }

    await batch.commit();
    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    // In a real script, you might want to properly close the connection
    // For this simple script, we'll just let it exit.
    process.exit(0);
  }
}

seedDatabase();
