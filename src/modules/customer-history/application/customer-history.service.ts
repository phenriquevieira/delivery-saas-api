import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCustomerHistoryDto } from '../presentation/dto/create-customer-history.dto';
import { UpdateCustomerHistoryDto } from '../presentation/dto/update-customer-history.dto';

@Injectable()
export class CustomerHistoryService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCustomerHistoryDto, tenantId: string) {
    return this.prisma.customerHistory.create({
      data: {
        ...dto,
        restaurantId: tenantId,
      },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.customerHistory.findMany({
      where: { restaurantId: tenantId },
      include: { customer: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.customerHistory.findFirst({
      where: { id, restaurantId: tenantId },
      include: { customer: true },
    });
  }

  async update(id: string, dto: UpdateCustomerHistoryDto, tenantId: string) {
    await this.prisma.customerHistory.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.customerHistory.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.customerHistory.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.customerHistory.delete({ where: { id } });
  }
}
