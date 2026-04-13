import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateAddressDto } from '../presentation/dto/create-address.dto';
import { UpdateAddressDto } from '../presentation/dto/update-address.dto';

@Injectable()
export class AddressesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateAddressDto, tenantId: string) {
    return this.prisma.address.create({
      data: { ...dto, restaurantId: tenantId },
    });
  }

  findAll(tenantId: string) {
    return this.prisma.address.findMany({
      where: { restaurantId: tenantId },
      include: { customer: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId: string) {
    return this.prisma.address.findFirst({
      where: { id, restaurantId: tenantId },
      include: { customer: true },
    });
  }

  async update(id: string, dto: UpdateAddressDto, tenantId: string) {
    await this.prisma.address.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.address.update({ where: { id }, data: dto });
  }

  async remove(id: string, tenantId: string) {
    await this.prisma.address.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });

    return this.prisma.address.delete({ where: { id } });
  }
}
