import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { CustomersService } from './application/customers.service';
import { CreateCustomerDto } from './presentation/dto/create-customer.dto';
import { UpdateCustomerDto } from './presentation/dto/update-customer.dto';

@ApiTags('Customers')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @ApiOperation({ summary: 'Criar cliente' })
  create(@Body() dto: CreateCustomerDto, @CurrentTenant() tenantId?: string) {
    return this.customersService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar clientes do tenant' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.customersService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar cliente por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.customersService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar cliente' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCustomerDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.customersService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover cliente' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.customersService.remove(id, requireTenant(tenantId));
  }
}
