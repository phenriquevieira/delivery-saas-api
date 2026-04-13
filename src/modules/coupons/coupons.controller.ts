import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { CouponsService } from './application/coupons.service';
import { CreateCouponDto } from './presentation/dto/create-coupon.dto';
import { UpdateCouponDto } from './presentation/dto/update-coupon.dto';

@ApiTags('Coupons')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/coupons')
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar cupom de desconto' })
  create(@Body() dto: CreateCouponDto, @CurrentTenant() tenantId?: string) {
    return this.couponsService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar cupons' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.couponsService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar cupom por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.couponsService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar cupom' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCouponDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.couponsService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover cupom' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.couponsService.remove(id, requireTenant(tenantId));
  }
}
