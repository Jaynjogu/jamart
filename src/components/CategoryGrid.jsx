import Link from 'next/link';
import { 
  FaTv, FaMobileAlt, FaTshirt, FaHome, 
  FaHeartbeat, FaShoppingCart, FaLaptop, 
  FaDumbbell, FaCamera, FaHeadphones, 
  FaUtensils, FaChair 
} from 'react-icons/fa';

const CategoryGrid = ({ categories = [] }) => {
  const defaultCategories = [
    { id: 1, name: 'Electronics', slug: 'electronics', icon: <FaTv />, color: 'bg-blue-500' },
    { id: 2, name: 'Phones & Tablets', slug: 'phones-tablets', icon: <FaMobileAlt />, color: 'bg-green-500' },
    { id: 3, name: 'Fashion', slug: 'fashion', icon: <FaTshirt />, color: 'bg-pink-500' },
    { id: 4, name: 'Home & Office', slug: 'home-office', icon: <FaHome />, color: 'bg-purple-500' },
    { id: 5, name: 'Health & Beauty', slug: 'health-beauty', icon: <FaHeartbeat />, color: 'bg-red-500' },
    { id: 6, name: 'Supermarket', slug: 'supermarket', icon: <FaShoppingCart />, color: 'bg-yellow-500' },
    { id: 7, name: 'Computing', slug: 'computing', icon: <FaLaptop />, color: 'bg-indigo-500' },
    { id: 8, name: 'Sporting Goods', slug: 'sporting-goods', icon: <FaDumbbell />, color: 'bg-orange-500' },
  ];

  const displayCategories = categories.length > 0 ? categories.slice(0, 8) : defaultCategories;

  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        Shop by Category
      </h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {displayCategories.map((category) => (
          <Link
            key={category.id || category.slug}
            href={`/category/${category.slug}`}
            className="group"
          >
            <div className="bg-white rounded-lg p-4 text-center hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-orange-200">
              <div className={`${category.color || 'bg-gray-100'} w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                <div className="text-white text-xl">
                  {category.icon || <FaTv />}
                </div>
              </div>
              <h3 className="text-sm font-medium text-gray-800 group-hover:text-orange-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Shop Now →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category