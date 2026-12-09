import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Query,
  Delete,
  Param,
} from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from './auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('')
  create(@Body() body: { full_name: string; email: string; password: string }) {
    const payload = {
      full_name: body.full_name,
      email: body.email,
      password: body.password,
    };
    return this.userService.create(payload);
  }

  @Post('/login')
  login(@Body() body: { email: string; password: string }) {
    const payload = {
      email: body.email,
      password: body.password,
    };
    return this.userService.login(payload);
  }

  @UseGuards(AuthGuard)
  @Get('')
  findAll(@Query() query: { page: number; limit: number; keyword?: string }) {
    return this.userService.findAll(query);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  findOneUser(@Param('id') id: string) {
    return this.userService.findOneUser(id);
  }

  @UseGuards(AuthGuard)
  @Delete('/:id')
  async deleteUser(@Param('id') id: string) {
    return this.userService.deleteUserWhereId(id);
  }

  @UseGuards(AuthGuard)
  @Delete('/bulk-delete')
  async deleteManyUsers(@Body() dto: { id: string }[]): Promise<any> {
    return this.userService.deleteUserWhereManyUser(dto.map((item) => item.id));
  }
}
