export type Equipment = {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง EOS R50', type: 'camera', status: 'available', pricePerDay: 500, year: 2567 },
  { id: 2, name: 'โน้ตบุ๊ก Lenovo ThinkPad', type: 'laptop', status: 'borrowed', pricePerDay: 800, year: 2566 },
  { id: 3, name: 'เซ็นเซอร์อุณหภูมิ DHT22', type: 'sensor', status: 'available', pricePerDay: 150, year: 2565 },
  { id: 4, name: 'โปรเจกเตอร์ Epson', type: 'projector', status: 'repair', pricePerDay: 600, year: 2564 },
  { id: 5, name: 'กล้องแอ็กชัน GoPro', type: 'camera', status: 'available', pricePerDay: 450, year: 2568 },
  { id: 6, name: 'โน้ตบุ๊ก MacBook Air', type: 'laptop', status: 'available', pricePerDay: 1200, year: 2569 },
  { id: 7, name: 'เซ็นเซอร์ความชื้น', type: 'sensor', status: 'borrowed', pricePerDay: 180, year: 2563 },
  { id: 8, name: 'โปรเจกเตอร์ BenQ', type: 'projector', status: 'available', pricePerDay: 700, year: 2567 },
  { id: 9, name: 'กล้องมิคโครโฟน', type: 'camera', status: 'repair', pricePerDay: 300, year: 2562 },
  { id: 10, name: 'เซ็นเซอร์วัดระยะ Lidar', type: 'sensor', status: 'available', pricePerDay: 900, year: 2568 },
];
