import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  inStock: boolean;
  features?: string[];
  tags?: string[];
  image?: string;
}

@Component({
  selector: 'app-products-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-services.html',
  styleUrls: ['./products-services.css']
})
export class ProductsServices {
products: Product[] = [
  {
    id: 1,
    title: 'SmartCounter Planter (Small)',
    price: 3499,
    description: 'A compact smart planter with moisture/light sensors and Bluetooth monitoring.',
    inStock: true,
    features: ['Moisture sensor', 'Bluetooth app', 'Low-battery indicator'],
    tags: ['smart', 'indoor'],
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSSsSNoB446PMC97yG8Zwa68B50GhLrC1WtWGQiv9MEOO2Y5bQpLq4WK5X1IuI_AzP3j029LqEAg8BwgylCp4ZeO-0JFbBniFKSyhNrbrkUUbZhsXrSL8y-'
  },
  {
    id: 2,
    title: 'SmartCounter Planter (Large)',
    price: 4999,
    description: 'Large-capacity smart planter ideal for herbs, leafy greens, and balcony gardens.',
    inStock: true,
    features: ['Dual moisture sensors', 'Auto-water compatible', 'UV-resistant body'],
    tags: ['smart', 'outdoor'],
    image: 'https://p.globalsources.com/IMAGES/PDT/B1206142289/Indoor-Hydroponics-Herb-Growing-Kit.jpg?ver=5889032814'
  },
  {
    id: 3,
    title: 'Rooftop Green Kit',
    price: 18500,
    description: 'A modular rooftop gardening kit complete with irrigation-ready modules and layout support.',
    inStock: true,
    features: ['Modular beds', 'Flexible layout', 'Irrigation-ready'],
    tags: ['commercial', 'rooftop'],
    image: 'https://cdn11.bigcommerce.com/s-jqt0q786ma/images/stencil/1280x1280/products/2319/7558/my-green-roof-kit__21766.1762491194.jpg?c=1'
  },
  {
    id: 4,
    title: 'Seed & Soil Curator Box',
    price: 799,
    description: 'A curated collection of seasonal seeds paired with nutrient-dense soil mixes.',
    inStock: true,
    features: ['Organic soil', 'Heirloom seeds', 'Beginner-friendly'],
    tags: ['starter', 'kit'],
    image: 'https://stlwildones.org/wp-content/uploads/2016/11/2016-my-seed-box-kathy-bildner.jpg'
  },
  {
    id: 5,
    title: 'Maintenance Subscription (6 months)',
    price: 4500,
    description: 'Bi-monthly maintenance visits including plant trimming, soil topping, and sensor checks.',
    inStock: true,
    features: ['2 visits per month', 'Free plant replacements', 'Health diagnostics'],
    tags: ['service', 'maintenance'],
    image: 'https://www.sarezorfacility.com/wp-content/uploads/2023/12/garden-maintenance.jpg'
  },
  {
    id: 6,
    title: 'Auto-Water Module',
    price: 1999,
    description: 'A smart reservoir add-on that automatically waters your plants based on sensor detection.',
    inStock: false,
    features: ['2L reservoir', 'Smart moisture tracking', 'Easy snap-on design'],
    tags: ['upgrade', 'smart'],
    image: 'https://smartqat.com/cdn/shop/files/Screenshot2023-09-13at8.07.18AM_1024x1024.png?v=1694581818'
  },
  {
  id: 7,
  title: 'HydroGrow Desktop Garden',
  price: 2599,
  description: 'A mini hydroponic kit designed for desktops, study tables, and office spaces.',
  inStock: true,
  features: ['LED grow light', 'Silent pump system', 'Beginner-friendly'],
  tags: ['indoor', 'hydroponics', 'LED'],
  image: 'https://i.imgur.com/fOqGsFt.jpg'
},
{
  id: 8,
  title: 'Urban Balcony Rail Planter',
  price: 1899,
  description: 'A stylish railing-mounted planter ideal for apartments with limited floor space.',
  inStock: true,
  features: ['Weather-resistant', 'Secure locking system', 'Drainage included'],
  tags: ['outdoor', 'balcony'],
  image: 'https://www.ecofynd.com/cdn/shop/files/Multicolored_hanging_planters_for_balcony_railing.jpg?v=1747742306&width=480'
},
{
  id: 9,
  title: 'SolarSprout Watering System',
  price: 3299,
  description: 'A solar-powered automatic watering system perfect for low-maintenance gardening.',
  inStock: true,
  features: ['Solar panel included', 'Rain-detection mode', 'Works with all planters'],
  tags: ['smart', 'solar', 'watering'],
  image: 'https://indystry.cc/wp-content/uploads/2022/07/1.jpg'
},
{
  id: 10,
  title: 'Vertical Herb Tower',
  price: 2999,
  description: 'Stackable vertical planter for kitchens, patios, balconies, or outdoor gardens.',
  inStock: false,
  features: ['5 stackable tiers', 'Space-saving', 'Indoor & outdoor use'],
  tags: ['vertical', 'herbs'],
  image: 'https://gardeninatower.com/cdn/shop/products/TowerSmall.jpg?v=1675781711'
},
{
  id: 11,
  title: 'Smart Soil Moisture Tester',
  price: 899,
  description: 'A pocket-sized tester that accurately measures soil moisture and fertility.',
  inStock: true,
  features: ['Digital display', 'High accuracy', 'Battery included'],
  tags: ['smart', 'tools'],
  image: 'https://www.thespruce.com/thmb/qMaE7Iw0bFFI0NA1Naxl1DpYiFQ=/4000x0/filters:no_upscale():max_bytes(150000):strip_icc()/spr-moistenland-store-soil-moisture-meter-after-alyssa-biondo-04c-cac3e99a1aac43f5b8e19ee817497c75.jpeg'
},
{
  id: 12,
  title: 'Home Greenhouse Tent',
  price: 4999,
  description: 'A compact greenhouse tent ideal for seedlings, propagation, and rare plants.',
  inStock: true,
  features: ['UV-coated cover', 'Ventilation windows', 'Stable metal frame'],
  tags: ['greenhouse', 'indoor', 'outdoor'],
  image: 'https://vader-prod.s3.amazonaws.com/1582323775-51MFMHdl69L.jpg'
}
];



}
