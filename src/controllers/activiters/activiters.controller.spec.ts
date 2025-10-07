import { Test, TestingModule } from '@nestjs/testing';
import { ActivitersController } from './activiters.controller';

describe('ActivitersController', () => {
  let controller: ActivitersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ActivitersController],
    }).compile();

    controller = module.get<ActivitersController>(ActivitersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
