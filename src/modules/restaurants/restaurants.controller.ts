import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { RestaurantsService } from './application/restaurants.service';
import { CreateRestaurantDto } from './presentation/dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './presentation/dto/update-restaurant.dto';

@ApiTags('Restaurants')
@ApiBearerAuth()
@Controller('api/restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Post()
  @ApiOperation({ summary: 'Criar restaurante/tenant' })
  create(@Body() dto: CreateRestaurantDto) {
    return this.restaurantsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar restaurantes' })
  findAll() {
    return this.restaurantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar restaurante por id' })
  findOne(@Param('id') id: string) {
    return this.restaurantsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar restaurante' })
  update(@Param('id') id: string, @Body() dto: UpdateRestaurantDto) {
    return this.restaurantsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover restaurante' })
  remove(@Param('id') id: string) {
    return this.restaurantsService.remove(id);
  }
}
