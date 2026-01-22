// Banner data
export const banners = [
  {
    id: 1,
    title: 'Yangi mahsulotlar',
    subtitle: 'Eng yaxshi takliflar',
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzkCyruqzv1g87aA7k_wznFbqkdVMXii9hQw&s',
  },
  {
    id: 2,
    title: 'Maxsus chegirmalar',
    subtitle: '50% gacha chegirma',
    image:
      'https://www.geeky-gadgets.com/wp-content/uploads/2025/08/iphone-17-pro-max-camera-upgrades-8k-video.webp',
  },
  {
    id: 3,
    title: 'Yangi kolleksiya',
    subtitle: 'Zamonaviy dizayn',
    image:
      'https://cdn.macstories.net/apple-intelligence-starting-next-month-1729695141368.jpg',
  },
]

// Mock data for FlatList
export const products = [
  {
    id: 1,
    title: 'iPhone 16 Pro',
    price: "100,000 so'm",
    oldPrice: "150,000 so'm",
    discount: '-30%',
    onSale: true,
    image:
      'https://images.hindustantimes.com/tech/htmobile4/p999938703/heroimage/iphone-17-pro-model-unselect-gallery-2-202509-GEO-EMEA.jpg',
    images: [
      'https://images.hindustantimes.com/tech/htmobile4/p999938703/heroimage/iphone-17-pro-model-unselect-gallery-2-202509-GEO-EMEA.jpg',
      'https://www.geeky-gadgets.com/wp-content/uploads/2025/08/iphone-17-pro-max-camera-upgrades-8k-video.webp',
      'https://cdn.macstories.net/apple-intelligence-starting-next-month-1729695141368.jpg',
    ],
    characteristics: {
      battery: 4500,    // mAh
      camera: 108,      // MP
      ram: 12,          // GB
      storage: 256,     // GB
      screen: 6.7,      // inches
      weight: 228,      // grams
    },
  },
  {
    id: 2,
    title: 'Samsung Galaxy S24',
    price: "150,000 so'm",
    onSale: false,
    image:
      'https://www.apple.com/newsroom/images/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/article/Apple-iPhone-16-Pro-hero-240909_inline.jpg.large.jpg',
    images: [
      'https://www.apple.com/newsroom/images/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/article/Apple-iPhone-16-Pro-hero-240909_inline.jpg.large.jpg',
      'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg',
    ],
    characteristics: {
      battery: 4000,    // mAh
      camera: 50,       // MP
      ram: 8,           // GB
      storage: 128,     // GB
      screen: 6.1,      // inches
      weight: 172,      // grams
    },
  },
  {
    id: 3,
    title: 'OnePlus 12',
    price: "200,000 so'm",
    oldPrice: "300,000 so'm",
    discount: '-50%',
    onSale: true,
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg',
    images: [
      'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro.jpg',
      'https://m.media-amazon.com/images/I/51VfGGh7quL.jpg',
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ2kI-d44DJb-5wiHRpv-4IET1cQ14LwDzaA&s',
    ],
    characteristics: {
      battery: 5000,    // mAh
      camera: 200,      // MP
      ram: 16,          // GB
      storage: 512,     // GB
      screen: 6.8,      // inches
      weight: 233,      // grams
    },
  },
  {
    id: 4,
    title: 'Xiaomi 14',
    price: "250,000 so'm",
    onSale: false,
    image:
      'https://samsungmobilepress.com/file/E2D865121417BED4CCCE3AB6288204C6D10F27F744C5DA9475826F3CB5DC71EF261AC479715828213145AFB12DE9D44B464767C4A30B4E584FA0694EC4CE33A95AF3914FF18C9539AD4BDB058282C9FA128C39363B2D1503347D5496C2410128A8340AD04090BD6582AE881B89F5B2257FA7343BBEC5725513CA21B107939A25B9AF41361FF726E729CE0E44560746EC',
    images: [
      'https://samsungmobilepress.com/file/E2D865121417BED4CCCE3AB6288204C6D10F27F744C5DA9475826F3CB5DC71EF261AC479715828213145AFB12DE9D44B464767C4A30B4E584FA0694EC4CE33A95AF3914FF18C9539AD4BDB058282C9FA128C39363B2D1503347D5496C2410128A8340AD04090BD6582AE881B89F5B2257FA7343BBEC5725513CA21B107939A25B9AF41361FF726E729CE0E44560746EC',
    ],
    characteristics: {
      battery: 4500,    // mAh
      camera: 50,       // MP
      ram: 8,           // GB
      storage: 256,     // GB
      screen: 6.6,      // inches
      weight: 195,      // grams
    },
  },
  {
    id: 5,
    title: 'Google Pixel 8',
    price: "300,000 so'm",
    oldPrice: "400,000 so'm",
    discount: '-25%',
    onSale: true,
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ2kI-d44DJb-5wiHRpv-4IET1cQ14LwDzaA&s',
    images: [
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ2kI-d44DJb-5wiHRpv-4IET1cQ14LwDzaA&s',
    ],
    characteristics: {
      battery: 4800,    // mAh
      camera: 64,       // MP
      ram: 12,          // GB
      storage: 256,     // GB
      screen: 6.5,      // inches
      weight: 210,      // grams
    },
  },
  {
    id: 6,
    title: 'Huawei P60',
    price: "350,000 so'm",
    onSale: false,
    image: 'https://m.media-amazon.com/images/I/51VfGGh7quL.jpg',
    images: ['https://m.media-amazon.com/images/I/51VfGGh7quL.jpg'],
    characteristics: {
      battery: 4200,    // mAh
      camera: 48,       // MP
      ram: 8,           // GB
      storage: 128,     // GB
      screen: 6.4,      // inches
      weight: 189,      // grams
    },
  },
]
