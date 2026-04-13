import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateUserDto } from '../presentation/dto/create-user.dto';
import { UpdateUserDto } from '../presentation/dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto, tenantId?: string) {
    const restaurantId = dto.restaurantId ?? tenantId;
    const passwordHash = await bcrypt.hash(dto.password, 10);

    return this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        passwordHash,
        role: dto.role,
        restaurantId,
      },
    });
  }

  findAll(tenantId?: string) {
    return this.prisma.user.findMany({
      where: tenantId ? { restaurantId: tenantId } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  findOne(id: string, tenantId?: string) {
    return this.prisma.user.findFirst({
      where: { id, ...(tenantId ? { restaurantId: tenantId } : {}) },
    });
  }

  async update(id: string, dto: UpdateUserDto, tenantId?: string) {
    const data: Record<string, unknown> = { ...dto };
    delete data.password;

    if (dto.password) {
      data.passwordHash = await bcrypt.hash(dto.password, 10);
    }

    if (!dto.restaurantId && tenantId) {
      data.restaurantId = tenantId;
    }

    await this.ensureTenantScope(id, tenantId);

    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  async remove(id: string, tenantId?: string) {
    await this.ensureTenantScope(id, tenantId);
    return this.prisma.user.delete({ where: { id } });
  }

  private async ensureTenantScope(id: string, tenantId?: string) {
    if (!tenantId) {
      return;
    }

    await this.prisma.user.findFirstOrThrow({
      where: { id, restaurantId: tenantId },
    });
  }
}
