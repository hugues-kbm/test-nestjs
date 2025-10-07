import { Controller, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { EmployersService } from 'src/services/Employer.service';

@Controller('employer/add')
export class EmployersAddController {

    constructor(private EmployersService: EmployersService){}

    @Post()
    async creat(@Req() request: Request): Promise<any> {

        const {name, slug, desc , professionId} = request.body;

        const {data, message} = await this.EmployersService.add(name, slug, desc, professionId);
        return {
            data: data,
            message: message
        }
    }
}