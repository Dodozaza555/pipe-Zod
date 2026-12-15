import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data.js';
import {
  CreateBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = bookings.map((item) => ({ ...item }));
  private nextId = 11;

  findAll(room?: string, date?: string, page = 1, limit = 10) {
    const filtered = this.items.filter((item) =>
      (!room || item.room === room) && (!date || item.date === date),
    );
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: { page, limit, total: filtered.length, totalPages: Math.ceil(filtered.length / limit) },
    };
  }

  search(q: string) {
    const keyword = q.toLowerCase();
    return this.items.filter((item) => item.bookedBy.toLowerCase().includes(keyword));
  }

  findOne(id: number): Booking {
    const item = this.items.find((booking) => booking.id === id);
    if (!item) throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    return item;
  }

  create(dto: CreateBookingDto): Booking {
    const item: Booking = {
      id: this.nextId++,
      room: dto.room,
      bookedBy: dto.bookedBy,
      date: dto.date,
      startHour: dto.startHour,
      hours: dto.hours,
    };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateBookingDto): Booking {
    const item = this.findOne(id);
    const startHour = dto.startHour ?? item.startHour;
    const hours = dto.hours ?? item.hours;
    if (startHour + hours > 20) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [{
          field: 'body',
          message: 'เวลาสิ้นสุดการจองต้องไม่เกิน 20 นาฬิกา',
        }],
      });
    }
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
