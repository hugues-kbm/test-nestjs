import { Controller, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ProfessionsService } from 'src/services/Profession.service';

@Controller('profession/add')
export class ProfessionAddController {

    constructor(private ProfessionsService: ProfessionsService){}

    @Post()
    async findAll(@Req() request: Request): Promise<any> {

        const {name, slug, desc} = request.body;

        const {data, message} = await this.ProfessionsService.add(name, slug, desc);
        return {
            data: data,
            message: message
        }
    }
}