import { Controller, Get, Req, Param } from '@nestjs/common';
import type { Request } from 'express';
import { ActivitersService } from 'src/services/Activiters.service';

@Controller('activiters')
export class ActivitersController {

    constructor(private ActivitersService: ActivitersService){}

    @Get()
    async findAll(@Req() request: Request): Promise<any> {

        const datas = await this.ActivitersService.findAll();
        return {
            data: datas,
            message: 'salut'
        }
    }

    @Get(':slug')
    async findByslug(@Param('slug') slug: string): Promise<any> {

        const datas = await this.ActivitersService.findBySlug(slug);
        return {
            data: datas,
            message: 'salut'
        }
    }
}
