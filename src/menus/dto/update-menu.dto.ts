export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: 'rice' | 'noodle' | 'drink' | 'dessert';
  price?: number;
  spicyLevel?: number;
}
