import { Controller, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ActivitersService } from 'src/services/Activiters.service';

@Controller('activiters/add')
export class ActivitersAddController {

    constructor(private activitersService: ActivitersService){}

    @Post()
    async creat(@Req() request: Request): Promise<any> {

        const {name, slug, desc, photo} = request.body;

        const {data, message} = await this.activitersService.add(name, slug, desc, photo);
        return {
            data: data,
            message: message
        }
    }
}
