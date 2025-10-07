import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ProfessionsService } from 'src/services/Profession.service';

@Controller('activiters')
export class ProfessionController {

    constructor(private ProfessionsService: ProfessionsService){}

    @Get()
    async findAll(@Req() request: Request): Promise<any> {

        const datas = await this.ProfessionsService.findAll();
        return {
            message: 'salut'
        }
    }
}