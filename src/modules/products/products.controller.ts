import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiSecurity, ApiTags } from '@nestjs/swagger';
import { CurrentTenant } from 'src/core/common/decorators/current-tenant.decorator';
import { requireTenant } from 'src/core/common/utils/require-tenant.util';
import { ProductsService } from './application/products.service';
import { CreateProductDto } from './presentation/dto/create-product.dto';
import { UpdateProductDto } from './presentation/dto/update-product.dto';

@ApiTags('Products')
@ApiBearerAuth()
@ApiSecurity('tenant-id')
@Controller('api/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar produto' })
  create(@Body() dto: CreateProductDto, @CurrentTenant() tenantId?: string) {
    return this.productsService.create(dto, requireTenant(tenantId));
  }

  @Get()
  @ApiOperation({ summary: 'Listar produtos' })
  findAll(@CurrentTenant() tenantId?: string) {
    return this.productsService.findAll(requireTenant(tenantId));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar produto por id' })
  findOne(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.productsService.findOne(id, requireTenant(tenantId));
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar produto' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
    @CurrentTenant() tenantId?: string,
  ) {
    return this.productsService.update(id, dto, requireTenant(tenantId));
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover produto' })
  remove(@Param('id') id: string, @CurrentTenant() tenantId?: string) {
    return this.productsService.remove(id, requireTenant(tenantId));
  }
}
