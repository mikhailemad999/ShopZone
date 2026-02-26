"""
Seed script: creates admin user, sample categories, and products.
Run with: python manage.py shell < seed_data.py
"""
import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecommerce.settings')
django.setup()

from accounts.models import User
from store.models import Category, Product
from django.utils.text import slugify

# Create admin user
if not User.objects.filter(username='admin').exists():
    admin = User.objects.create_superuser(
        username='admin',
        email='admin@shop.com',
        password='Admin1234!',
        role='admin'
    )
    print(f'Admin created: {admin.username}')

# Create customer user
if not User.objects.filter(username='customer').exists():
    customer = User.objects.create_user(
        username='customer',
        email='customer@shop.com',
        password='Customer1234!',
        role='customer'
    )
    print(f'Customer created: {customer.username}')

# Categories
categories_data = [
    {'name': 'Electronics', 'description': 'Gadgets and electronic devices'},
    {'name': 'Clothing', 'description': 'Fashion and apparel'},
    {'name': 'Books', 'description': 'Books and educational materials'},
    {'name': 'Home & Garden', 'description': 'Home decor and garden supplies'},
    {'name': 'Sports', 'description': 'Sports equipment and accessories'},
]

categories = {}
for cat_data in categories_data:
    cat, created = Category.objects.get_or_create(
        name=cat_data['name'],
        defaults={'slug': slugify(cat_data['name']), 'description': cat_data['description']}
    )
    categories[cat.name] = cat
    if created:
        print(f'Category created: {cat.name}')

# Products
import uuid
products_data = [
    {'name': 'Wireless Headphones', 'category': 'Electronics', 'price': 79.99, 'stock': 50, 'description': 'Premium wireless headphones with noise cancellation and 30-hour battery life.'},
    {'name': 'Smart Watch Pro', 'category': 'Electronics', 'price': 199.99, 'stock': 30, 'description': 'Feature-packed smartwatch with health tracking, GPS, and 7-day battery.'},
    {'name': 'USB-C Hub 7-in-1', 'category': 'Electronics', 'price': 39.99, 'stock': 100, 'description': 'Expand your laptop connectivity with HDMI, USB 3.0, SD card, and more.'},
    {'name': 'Mechanical Keyboard', 'category': 'Electronics', 'price': 129.99, 'stock': 25, 'description': 'RGB mechanical keyboard with Cherry MX switches for gaming and typing.'},
    {'name': 'Classic White T-Shirt', 'category': 'Clothing', 'price': 19.99, 'stock': 200, 'description': 'Premium cotton classic fit t-shirt, available in multiple sizes.'},
    {'name': 'Slim Fit Jeans', 'category': 'Clothing', 'price': 49.99, 'stock': 80, 'description': 'Modern slim fit jeans with stretch fabric for all-day comfort.'},
    {'name': 'Running Jacket', 'category': 'Clothing', 'price': 69.99, 'stock': 45, 'description': 'Lightweight water-resistant running jacket with reflective details.'},
    {'name': 'Python Programming', 'category': 'Books', 'price': 34.99, 'stock': 60, 'description': 'Comprehensive guide to Python programming from beginner to advanced.'},
    {'name': 'Clean Code', 'category': 'Books', 'price': 29.99, 'stock': 40, 'description': 'A handbook of agile software craftsmanship by Robert C. Martin.'},
    {'name': 'The Pragmatic Programmer', 'category': 'Books', 'price': 32.99, 'stock': 35, 'description': 'Your journey to mastery in software development.'},
    {'name': 'Yoga Mat Premium', 'category': 'Sports', 'price': 44.99, 'stock': 70, 'description': 'Non-slip premium yoga mat with alignment lines, 6mm thick.'},
    {'name': 'Dumbbell Set 20kg', 'category': 'Sports', 'price': 89.99, 'stock': 20, 'description': 'Adjustable dumbbell set with rack, perfect for home workouts.'},
    {'name': 'Indoor Plant Pot Set', 'category': 'Home & Garden', 'price': 24.99, 'stock': 90, 'description': 'Set of 3 ceramic plant pots with drainage holes and bamboo trays.'},
    {'name': 'LED Desk Lamp', 'category': 'Home & Garden', 'price': 35.99, 'stock': 55, 'description': 'Adjustable LED desk lamp with USB charging port and 5 brightness levels.'},
]

for p_data in products_data:
    cat = categories.get(p_data['category'])
    slug = slugify(p_data['name']) + '-' + str(uuid.uuid4())[:6]
    product, created = Product.objects.get_or_create(
        name=p_data['name'],
        defaults={
            'slug': slug,
            'category': cat,
            'price': p_data['price'],
            'stock': p_data['stock'],
            'description': p_data['description'],
            'is_active': True,
        }
    )
    if created:
        print(f'Product created: {product.name}')

print('\n✅ Seed data complete!')
print('Admin login: admin / Admin1234!')
print('Customer login: customer / Customer1234!')
