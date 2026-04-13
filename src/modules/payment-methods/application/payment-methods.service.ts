import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreatePaymentMethodDto } from '../presentation/dto/create-payment-method.dto';
import { UpdatePaymentMethodDto } from '../presentation/dto/update-payment-method.dto';

@Injectable()
export class PaymentMethodsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreatePaymentMethodDto, tenantId: string) {
    return this.prisma.paymentMethod.create({
      data: { ...dto, restaurantId: tenantId },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.paymentMethod.findMany({
      where: { restaurantId: tenantId },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.paymentMethod.findFirst({
      where: { id, restaurantId: tenantId },
    });
  }

  async update(id: string, dto: UpdatePaymentMethodDto, tenantId: string) {
    await this.prisma.paymentMethod.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.paymentMethod.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.paymentMethod.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.paymentMethod.delete({ where: { id } });
  }
}
