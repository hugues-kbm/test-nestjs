import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Employer } from "src/entity/Employer.entity";

@Injectable()
export class EmployersService {
    constructor(
        @InjectRepository(Employer)
        private EmployersRepository: Repository<Employer>
    ){}

    findAll(): Promise<Employer[]> {
        return this.EmployersRepository.find();
    }

    async add(name: string, slug: string, desc: string, professionId: number): Promise<{message: string, data: Employer}> {
        const activiterCreat = await this.EmployersRepository.save({
            name,
            slug,
            desc,
            date_only : new Date().toLocaleDateString(),
            profession: {id: professionId}
        })

        return{
            message: 'les données sont bien envoyé',
            data: activiterCreat
        }
    }
}