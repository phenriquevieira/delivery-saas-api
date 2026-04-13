import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCustomerDto } from '../presentation/dto/create-customer.dto';
import { UpdateCustomerDto } from '../presentation/dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCustomerDto, tenantId: string) {
    return this.prisma.customer.create({
      data: { ...dto, restaurantId: tenantId },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.customer.findMany({
      where: { restaurantId: tenantId },
      include: { addresses: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.customer.findFirst({
      where: { id, restaurantId: tenantId },
      include: { addresses: true, historyEntries: true, orders: true },
    });
  }

  async update(id: string, dto: UpdateCustomerDto, tenantId: string) {
    await this.prisma.customer.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.customer.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.customer.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.customer.delete({
      where: { id },
    });
  }
}
