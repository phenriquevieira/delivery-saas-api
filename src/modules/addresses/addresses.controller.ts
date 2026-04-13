import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { AddressesService } from './application/addresses.service';
import { CreateAddressDto } from './presentation/dto/create-address.dto';
import { UpdateAddressDto } from './presentation/dto/update-address.dto';

@ApiTags('Addresses')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/addresses')
export class AddressesController {
  constructor(private readonly addressesService: AddressesService) {}

  @Post()
  @ApiOperation({ summary: 'Criar endereço' })
  create(@Body() dto: CreateAddressDto, @CurrentTenant() tenantId?: string) {
    return this.addressesService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar endereços do tenant' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.addressesService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar endereço por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.addressesService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar endereço' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAddressDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.addressesService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover endereço' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.addressesService.remove(id, requireTenant(tenantId));
  }
}
