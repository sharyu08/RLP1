import menu1 from '../assets/breakfast.jpg';
import menu2 from '../assets/Cheesecake.jpg';
import menu3 from '../assets/dinner.jpg';
import menu4 from '../assets/lunch.jpg';
import menu5 from '../assets/wine.jpg.jpg';
import menu6 from '../assets/coffee.jpg';

const menuItems = [
  { name: 'breakfast', img: menu1 },
  { name: 'Cheesecake', img: menu2 },
  { name: 'dinner', img: menu3 },
  { name: 'lunch', img: menu4 },
  { name: 'wine', img: menu5 },
  { name: 'coffee', img: menu6 },
];

export default function MenuCard() {
  return (
    <section>
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Our Menu</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-lg shadow-lg hover:scale-105 transition-transform duration-500"
          >
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-64 object-cover brightness-75 group-hover:brightness-50 transition-all duration-300"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-white text-2xl font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
</section>
  );
}
