import { collection, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Vendor, Product } from '../types';

export const BENGALURU_DEMO_VENDORS: Omit<Vendor, 'id'>[] = [
  {
    userId: 'demo_blr_1',
    fullName: 'Ramesh Kumar',
    mobile: '+91 98450 11001 (Demo)',
    email: 'ramesh.dosa@streetconnect.in',
    businessName: 'Sri Lakshmi Dosa Centre',
    category: 'Food',
    location: 'Majestic',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560009',
    description: 'Crispy butter dosa and steaming hot idli served with fresh coconut chutney and sambar.',
    operatingHours: '6:30 AM - 11:30 AM & 5:00 PM - 9:30 PM',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-001',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_2',
    fullName: 'Lakshmi Devi',
    mobile: '+91 98450 11002 (Demo)',
    email: 'lakshmi.veg@streetconnect.in',
    businessName: 'Lakshmi Fresh Vegetables',
    category: 'Vegetables',
    location: 'Jayanagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560011',
    description: 'Fresh farm-sourced green leafy vegetables, tomatoes, onions, and seasonal vegetables.',
    operatingHours: '5:00 AM - 7:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-002',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_3',
    fullName: 'Suresh Babu',
    mobile: '+91 98450 11003 (Demo)',
    email: 'suresh.tea@streetconnect.in',
    businessName: 'Bengaluru Tea Corner',
    category: 'Tea and Snacks',
    location: 'Basavanagudi',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560004',
    description: 'Special strong filter coffee, cardamom tea, and crispy rusk biscuits for morning commuters.',
    operatingHours: '6:00 AM - 9:00 PM (Mon - Sat)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-003',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_4',
    fullName: 'Anitha',
    mobile: '+91 98450 11004 (Demo)',
    email: 'anitha.fruits@streetconnect.in',
    businessName: 'Fresh Fruit Cart',
    category: 'Fruits',
    location: 'Malleshwaram',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560003',
    description: 'Juicy Alphonso mangoes, fresh bananas, apples, and sliced seasonal fruit bowls.',
    operatingHours: '9:00 AM - 9:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-004',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_5',
    fullName: 'Manjunath',
    mobile: '+91 98450 11005 (Demo)',
    email: 'manju.flowers@streetconnect.in',
    businessName: 'Mallige Flower Stall',
    category: 'Flowers',
    location: 'KR Market',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560002',
    description: 'Fresh fragrant Mysore Mallige, Jaaji, and Sevanthi flower garlands for pooja and weddings.',
    operatingHours: '6:00 AM - 8:30 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-005',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_6',
    fullName: 'Ravi Kumar',
    mobile: '+91 98450 11006 (Demo)',
    email: 'ravi.juice@streetconnect.in',
    businessName: 'Ravi Juice Centre',
    category: 'Beverages',
    location: 'Vijayanagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560040',
    description: 'Refreshing fresh mosambi juice, watermelon juice, tender coconut milkshake, and dry fruit shakes.',
    operatingHours: '10:00 AM - 10:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-006',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_7',
    fullName: 'Shilpa',
    mobile: '+91 98450 11007 (Demo)',
    email: 'shilpa.snacks@streetconnect.in',
    businessName: 'Shilpa Homemade Snacks',
    category: 'Snacks',
    location: 'Rajajinagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560010',
    description: 'Crunchy Kodubale, Nippat, Chakli, and traditional South Indian fried snacks prepared fresh.',
    operatingHours: '9:30 AM - 8:30 PM (Mon - Sat)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1599487488170-ded1ec91244f?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-007',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_8',
    fullName: 'Nagaraj',
    mobile: '+91 98450 11008 (Demo)',
    email: 'nagaraj.coconut@streetconnect.in',
    businessName: 'Nagaraj Coconut Stall',
    category: 'Coconut',
    location: 'Banashankari',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560050',
    description: 'Sweet tender coconut water (elaneer) and fresh scraped coconut kernels to quench thirst.',
    operatingHours: '7:00 AM - 9:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-008',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_9',
    fullName: 'Farzana',
    mobile: '+91 98450 11009 (Demo)',
    email: 'farzana.chaat@streetconnect.in',
    businessName: 'Farzana Chaat Corner',
    category: 'Street Food',
    location: 'Shivajinagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560001',
    description: 'Spicy Masala Puri, Sev Puri, Dahi Puri, and crispy Bhel Puri made with authentic chutneys.',
    operatingHours: '4:00 PM - 10:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-009',
    status: 'Pending',
    createdAt: new Date().toISOString()
  },
  {
    userId: 'demo_blr_10',
    fullName: 'Prakash',
    mobile: '+91 98450 11010 (Demo)',
    email: 'prakash.mobiles@streetconnect.in',
    businessName: 'Prakash Mobile Accessories',
    category: 'Accessories',
    location: 'Koramangala',
    city: 'Bengaluru',
    state: 'Karnataka',
    pinCode: '560095',
    description: 'Mobile phone covers, tempered glass screen protectors, charging cables, and earphones.',
    operatingHours: '10:00 AM - 9:00 PM (Everyday)',
    shopPhotoUrl: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&auto=format&fit=crop&q=80',
    municipalLicenseNo: 'BBMP-SV-BLR-010',
    status: 'Pending',
    createdAt: new Date().toISOString()
  }
];

export const BENGALURU_DEMO_PRODUCTS: Omit<Product, 'id'>[] = [
  // SV-BLR-001 Sri Lakshmi Dosa Centre
  { vendorId: 'SV-BLR-001', name: 'Masala Dosa', price: 60, description: 'Crispy golden dosa stuffed with spiced potato masala, served with chutney.', imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&auto=format&fit=crop&q=80', category: 'Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-001', name: 'Plain Dosa', price: 40, description: 'Traditional crispy dosa served with coconut chutney and sambar.', imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&auto=format&fit=crop&q=80', category: 'Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-001', name: 'Idli (2 pieces)', price: 30, description: 'Soft and fluffy steamed rice idlis served with hot sambar and chutney.', imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&auto=format&fit=crop&q=80', category: 'Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-001', name: 'Medu Vada (2 pieces)', price: 40, description: 'Crispy golden fried lentil vadas served hot.', imageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400&auto=format&fit=crop&q=80', category: 'Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-001', name: 'Filter Coffee', price: 20, description: 'Authentic South Indian degree filter coffee.', imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop&q=80', category: 'Beverages', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-002 Lakshmi Fresh Vegetables
  { vendorId: 'SV-BLR-002', name: 'Fresh Tomatoes (1kg)', price: 40, description: 'Fresh farm-picked ripe red tomatoes.', imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&auto=format&fit=crop&q=80', category: 'Vegetables', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-002', name: 'Onions (1kg)', price: 35, description: 'Fresh crisp farm onions.', imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400&auto=format&fit=crop&q=80', category: 'Vegetables', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-002', name: 'Green Chillies (250g)', price: 20, description: 'Fresh spicy green chillies.', imageUrl: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&auto=format&fit=crop&q=80', category: 'Vegetables', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-002', name: 'Coriander Leaves (Bunch)', price: 15, description: 'Fresh aromatic green coriander.', imageUrl: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=400&auto=format&fit=crop&q=80', category: 'Vegetables', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-002', name: 'Carrots (1kg)', price: 50, description: 'Sweet and crunchy fresh carrots.', imageUrl: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&auto=format&fit=crop&q=80', category: 'Vegetables', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-003 Bengaluru Tea Corner
  { vendorId: 'SV-BLR-003', name: 'Strong Filter Coffee', price: 20, description: 'Traditional South Indian strong brew coffee with frothy milk.', imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400&auto=format&fit=crop&q=80', category: 'Tea and Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-003', name: 'Masala Chai', price: 15, description: 'Hot brewed tea infused with ginger and cardamom.', imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&auto=format&fit=crop&q=80', category: 'Tea and Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-003', name: 'Bun Maska', price: 25, description: 'Soft buttery bun loaded with fresh white butter.', imageUrl: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&auto=format&fit=crop&q=80', category: 'Tea and Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-003', name: 'Veg Puffs', price: 20, description: 'Flaky baked pastry filled with spicy mixed vegetables.', imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400&auto=format&fit=crop&q=80', category: 'Tea and Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-003', name: 'Osmania Biscuit (Pack)', price: 10, description: 'Classic Hyderabadi sweet-and-salty buttery biscuits.', imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&auto=format&fit=crop&q=80', category: 'Tea and Snacks', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-004 Fresh Fruit Cart
  { vendorId: 'SV-BLR-004', name: 'Alphonso Mangoes (1kg)', price: 180, description: 'Sweet and juicy seasonal Alphonso mangoes.', imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&auto=format&fit=crop&q=80', category: 'Fruits', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-004', name: 'Fresh Bananas (Dozen)', price: 50, description: 'Ripe yellow Robusta bananas.', imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&auto=format&fit=crop&q=80', category: 'Fruits', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-004', name: 'Red Apples (1kg)', price: 160, description: 'Crisp and sweet Washington red apples.', imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&auto=format&fit=crop&q=80', category: 'Fruits', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-004', name: 'Papaya Slices (Plate)', price: 40, description: 'Freshly cut sweet ripe papaya plate.', imageUrl: 'https://images.unsplash.com/photo-1617117830712-e1d1a9805474?w=400&auto=format&fit=crop&q=80', category: 'Fruits', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-004', name: 'Pomegranate (1kg)', price: 140, description: 'Fresh ruby-red pomegranate arils.', imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&auto=format&fit=crop&q=80', category: 'Fruits', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-005 Mallige Flower Stall
  { vendorId: 'SV-BLR-005', name: 'Mysore Mallige Garland', price: 80, description: 'Fresh fragrant jasmine flower string for hair and pooja.', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80', category: 'Flowers', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-005', name: 'Jaaji Mallige String', price: 70, description: 'Fresh royal white jaaji flowers.', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80', category: 'Flowers', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-005', name: 'Sevanthi Flowers (1kg)', price: 60, description: 'Bright yellow and orange chrysanthemum flowers.', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80', category: 'Flowers', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-005', name: 'Rose Petals (Packet)', price: 50, description: 'Fresh red rose petals for rituals and decorations.', imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80', category: 'Flowers', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-005', name: 'Pooja Flower Box', price: 100, description: 'Assorted fresh sacred flowers for daily prayers.', imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&auto=format&fit=crop&q=80', category: 'Flowers', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-006 Ravi Juice Centre
  { vendorId: 'SV-BLR-006', name: 'Fresh Mosambi Juice', price: 50, description: 'Squeezed fresh sweet lime juice with black salt.', imageUrl: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&auto=format&fit=crop&q=80', category: 'Beverages', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-006', name: 'Watermelon Juice', price: 40, description: 'Chilled refreshing fresh watermelon juice.', imageUrl: 'https://images.unsplash.com/photo-1589733955941-5eeaf722f6bf?w=400&auto=format&fit=crop&q=80', category: 'Beverages', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-006', name: 'Tender Coconut Shake', price: 60, description: 'Blended tender coconut malai and water shake.', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&auto=format&fit=crop&q=80', category: 'Beverages', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-006', name: 'Dry Fruit Shake', price: 90, description: 'Rich milkshake loaded with almonds, cashews, and dates.', imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&auto=format&fit=crop&q=80', category: 'Beverages', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-006', name: 'Pineapple Juice', price: 50, description: 'Fresh pulpy pineapple juice.', imageUrl: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400&auto=format&fit=crop&q=80', category: 'Beverages', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-007 Shilpa Homemade Snacks
  { vendorId: 'SV-BLR-007', name: 'Crispy Kodubale (Pack)', price: 60, description: 'Traditional ring-shaped spicy rice flour snack.', imageUrl: 'https://images.unsplash.com/photo-1599487488170-ded1ec91244f?w=400&auto=format&fit=crop&q=80', category: 'Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-007', name: 'Butter Nippat (Pack)', price: 50, description: 'Crispy flattened spicy savory disc made with butter and peanuts.', imageUrl: 'https://images.unsplash.com/photo-1599487488170-ded1ec91244f?w=400&auto=format&fit=crop&q=80', category: 'Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-007', name: 'Ribbon Pakoda (Pack)', price: 55, description: 'Crispy ribbon-shaped savory snack.', imageUrl: 'https://images.unsplash.com/photo-1599487488170-ded1ec91244f?w=400&auto=format&fit=crop&q=80', category: 'Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-007', name: 'Thattai (Pack)', price: 50, description: 'Crispy fried South Indian savory cracker.', imageUrl: 'https://images.unsplash.com/photo-1599487488170-ded1ec91244f?w=400&auto=format&fit=crop&q=80', category: 'Snacks', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-007', name: 'South Indian Mixture (Pack)', price: 70, description: 'Spicy mixture loaded with fried peanuts, sev, and curry leaves.', imageUrl: 'https://images.unsplash.com/photo-1599487488170-ded1ec91244f?w=400&auto=format&fit=crop&q=80', category: 'Snacks', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-008 Nagaraj Coconut Stall
  { vendorId: 'SV-BLR-008', name: 'Tender Coconut Water', price: 40, description: 'Fresh natural sweet tender coconut water.', imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80', category: 'Coconut', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-008', name: 'Malai Coconut (Tender Kernel)', price: 50, description: 'Tender coconut with soft edible cream inside.', imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80', category: 'Coconut', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-008', name: 'Fresh Scraped Coconut Kernel', price: 45, description: 'Freshly scraped coconut meat ready for cooking.', imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80', category: 'Coconut', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-008', name: 'Coconut Water Bottle (500ml)', price: 50, description: 'Pure chilled tender coconut water in a convenient bottle.', imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400&auto=format&fit=crop&q=80', category: 'Coconut', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-009 Farzana Chaat Corner
  { vendorId: 'SV-BLR-009', name: 'Masala Puri', price: 50, description: 'Crushed puris soaked in hot green pea gravy with tangy chutneys.', imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&auto=format&fit=crop&q=80', category: 'Street Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-009', name: 'Sev Puri', price: 60, description: 'Flat puris topped with potatoes, onions, chutneys, and fine sev.', imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&auto=format&fit=crop&q=80', category: 'Street Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-009', name: 'Dahi Puri', price: 60, description: 'Crispy puris filled with potatoes, sweet curd, and tangy tamarind.', imageUrl: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&auto=format&fit=crop&q=80', category: 'Street Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-009', name: 'Bhel Puri', price: 40, description: 'Puffed rice tossed with crisp sev, onions, tomatoes, and chutneys.', imageUrl: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=400&auto=format&fit=crop&q=80', category: 'Street Food', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-009', name: 'Pani Puri (6 pcs)', price: 40, description: 'Crispy hollow puris served with spicy mint water and tamarind.', imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&auto=format&fit=crop&q=80', category: 'Street Food', isAvailable: true, createdAt: new Date().toISOString() },

  // SV-BLR-010 Prakash Mobile Accessories
  { vendorId: 'SV-BLR-010', name: 'Silicon Back Cover', price: 250, description: 'Shock-proof flexible silicon phone case for popular models.', imageUrl: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&auto=format&fit=crop&q=80', category: 'Accessories', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-010', name: 'Tempered Glass Protector', price: 150, description: '9H hardness scratch-resistant screen glass protector.', imageUrl: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&auto=format&fit=crop&q=80', category: 'Accessories', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-010', name: 'Type-C Fast Charging Cable', price: 200, description: 'Durable braided 3A fast charging and data sync cable.', imageUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop&q=80', category: 'Accessories', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-010', name: 'Wired Earphones with Mic', price: 180, description: 'Comfortable in-ear headphones with deep bass.', imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&auto=format&fit=crop&q=80', category: 'Accessories', isAvailable: true, createdAt: new Date().toISOString() },
  { vendorId: 'SV-BLR-010', name: 'Mobile Ring Holder Stand', price: 100, description: '360-degree rotating metal phone grip and stand.', imageUrl: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&auto=format&fit=crop&q=80', category: 'Accessories', isAvailable: true, createdAt: new Date().toISOString() }
];

export async function checkAndSeedDatabase() {
  try {
    const vendorsSnap = await getDocs(collection(db, 'vendors'));
    if (vendorsSnap.empty || vendorsSnap.size < 10) {
      console.log('Seeding 10 exclusive Bengaluru demonstration vendors into Firestore...');
      for (let i = 0; i < BENGALURU_DEMO_VENDORS.length; i++) {
        const vendorId = `SV-BLR-${String(i + 1).padStart(3, '0')}`;
        await setDoc(doc(db, 'vendors', vendorId), {
          ...BENGALURU_DEMO_VENDORS[i],
          id: vendorId,
        });
      }
    }

    const productsSnap = await getDocs(collection(db, 'products'));
    if (productsSnap.empty || productsSnap.size < 20) {
      console.log('Seeding demo product menus for Bengaluru vendors into Firestore...');
      for (let j = 0; j < BENGALURU_DEMO_PRODUCTS.length; j++) {
        const prodId = `prod_blr_${j + 1}_${Date.now()}`;
        await setDoc(doc(db, 'products', prodId), {
          ...BENGALURU_DEMO_PRODUCTS[j],
          id: prodId,
        });
      }
      console.log('Bengaluru demo products seeded successfully!');
    }
  } catch (err) {
    console.warn('Database seeding note:', err);
  }
}
