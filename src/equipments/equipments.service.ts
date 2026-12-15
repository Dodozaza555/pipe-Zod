import { Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(type?: string, status?: string, page = 1, limit = 10) {
    const filtered = this.items.filter((item) =>
      (!type || item.type === type) && (!status || item.status === status),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(q: string) {
    const keyword = q.toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(keyword));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((equipment) => equipment.id === id);
    if (!item) throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    return item;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const item: Equipment = {
      id: this.nextId++,
      name: dto.name,
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
