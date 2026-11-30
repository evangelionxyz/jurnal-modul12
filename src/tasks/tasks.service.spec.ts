import { Test } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';
import { describe, beforeEach, jest, it, expect} from '@jest/globals';

describe('TasksService', () => {
  let service: TasksService;

  const prismaMock = {
    task: { 
      findUnique: jest.fn<(...args: unknown[]) => Promise<unknown | null>>(), 
      delete: jest.fn<(...args: unknown[]) => Promise<unknown>>(), 
      findMany: jest.fn<(...args: unknown[]) => Promise<unknown>>() }
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [TasksService, { provide: PrismaService, useValue: prismaMock }]
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  it('findOne melempar NotFoundException jika task tidak ditemukan', async () => {
    prismaMock.task.findUnique.mockResolvedValue(null);
    await expect(service.findOne('X')).rejects.toThrow(NotFoundException);
  });

  it('mengembalikan task saat ditemukan', async () => {
    const task = {id: '1', title: 'belajar'};
    prismaMock.task.findUnique.mockResolvedValue(task);
    await expect(service.findOne('1')).resolves.toEqual(task);    
  });

  it('menghapus task yang ada', async () => {
    prismaMock.task.findUnique.mockResolvedValue({id: '1'});
    prismaMock.task.delete.mockResolvedValue({id: '1'});
    await service.remove('1');
    expect(prismaMock.task.delete).toHaveBeenCalledWith({where: {id: '1'}});
  });
});
