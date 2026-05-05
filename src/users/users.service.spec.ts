
import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './users.service';
import { NotFoundException } from '@nestjs/common';

describe('UsersService', () => {
  let service: UserService;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [UserService],
    }).compile();

    service = moduleRef.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all users',()=>{
    const users = service.findAll();
    expect(users).toHaveLength(2);
  })

  it('should return one user by id' , ()=>{
    const user = service.findOne(1);
    expect(user.name).toBe('John')
  });

  it('should throuw NotFoundException fro invalid id' , ()=>{
    expect(()=> service.findOne(999)).toThrow(NotFoundException)
  })

  it('should create a new user', () => {
    const newUser = service.create({
      name: 'Bob',
      email: 'bob@gmail.com',
      age: 30,
    });
    expect(newUser.name).toBe('Bob');
    expect(service.findAll()).toHaveLength(3);
  });

  it('should update a user', () => {
    const updated = service.update(1, { name: 'John Updated' });
    expect(updated.name).toBe('John Updated');
  });

  it('should delete a user', () => {
    service.remove(1);
    expect(service.findAll()).toHaveLength(1);
  });

});
