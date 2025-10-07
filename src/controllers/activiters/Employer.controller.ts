import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';
import { EmployersService } from 'src/services/Employer.service';

@Controller('activiters')
export class EmployerController {

    constructor(private ActivitersService: EmployersService){}

    @Get()
    async findAll(@Req() request: Request): Promise<any> {

        const datas = await this.ActivitersService.findAll();
        return {
            message: 'salut'
        }
    }
}