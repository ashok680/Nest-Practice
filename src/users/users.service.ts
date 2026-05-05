import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './interfaces/user.interfaces';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class UserService {
  constructor (private readonly prisma: PrismaService) {}


  findAll(){
    return this.prisma.user.findMany();
  }

  async findOne(id:number){
    const user = await this.prisma.user.findUnique({
      where: {id},
    });
    
    if(!user){
      throw new NotFoundException(`User #${id} not found`);
    }
    return user
  }

  create(createUserDto: CreateUserDto){
    return this.prisma.user.create({
      data: createUserDto
    });
  }

  async update(id: number , updateUserDto:UpdateUserDto){
    await this.findOne(id);
    return this.prisma.user.update({
      where: {id},
      data: updateUserDto,
    });
  }

  async remove(id: number){
    await this.findOne(id)
    return this.prisma.user.delete({
      where: {id},
    });
  }

  // findOne(id: number): User {
  //   const user = this.users.find((user) => user.id === id);
  //   if (!user) {
  //     throw new NotFoundException(`User #${id} not found`);
  //   }
  //   return user;
  // }

  // create(createUserDto: CreateUserDto): User {
  //   const newUser: User = {
  //     id: this.users.length + 1,
  //     ...createUserDto,
  //   };
  //   this.users.push(newUser);
  //   return newUser;
  // }

  // update(id: number, updateUserDto: UpdateUserDto): User {
  //   const user = this.findOne(id);
  //   const updatedUser = { ...user, ...updateUserDto };
  //   this.users = this.users.map((u) => (u.id === id ? updatedUser : u));
  //   return updatedUser;
  // }

  // remove(id: number): User {
  //   const user = this.findOne(id);
  //   this.users = this.users.filter((u) => u.id !== id);
  //   return user;
  // }
}
