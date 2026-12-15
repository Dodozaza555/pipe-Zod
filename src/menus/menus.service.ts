import { Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './menus.data.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(shop?: string, maxPrice?: number, page = 1, limit = 10) {
    const filtered = this.items.filter((item) =>
      (!shop || item.shop === shop) && (maxPrice === undefined || item.price <= maxPrice),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(q: string) {
    const keyword = q.toLowerCase();
    return this.items.filter((item) =>
      item.name.toLowerCase().includes(keyword) || item.shop.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number): Menu {
    const item = this.items.find((menu) => menu.id === id);
    if (!item) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return item;
  }

  create(dto: CreateMenuDto): Menu {
    const item: Menu = {
      id: this.nextId++,
      name: dto.name,
      shop: dto.shop,
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateMenuDto): Menu {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
