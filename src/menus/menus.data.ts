export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมู', shop: 'ร้านแม่แจ่ม', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือ', shop: 'เรือทอง', category: 'noodle', price: 60, spicyLevel: 2 },
  { id: 3, name: 'ชาเย็น', shop: 'ร้านหวานใจ', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'ข้าวมันไก่', shop: 'ไก่ทอง', category: 'rice', price: 50, spicyLevel: 0 },
  { id: 5, name: 'บะหมี่หมูแดง', shop: 'เรือทอง', category: 'noodle', price: 65, spicyLevel: 1 },
  { id: 6, name: 'ลอดช่อง', shop: 'ร้านหวานใจ', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 7, name: 'ข้าวผัดปู', shop: 'ร้านทะเล', category: 'rice', price: 120, spicyLevel: 1 },
  { id: 8, name: 'น้ำส้มคั้น', shop: 'ฟาร์มผลไม้', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 9, name: 'สปาเกตตีต้มยำ', shop: 'ร้านอิตาเลียน', category: 'noodle', price: 150, spicyLevel: 4 },
  { id: 10, name: 'มะม่วงน้ำปลาหวาน', shop: 'ร้านแม่แจ่ม', category: 'dessert', price: 80, spicyLevel: 2 },
];
