import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Profession } from "src/entity/Profession.entity";

@Injectable()
export class ProfessionsService {
    constructor(
        @InjectRepository(Profession)
        private ProfessionsRepository: Repository<Profession>
    ){}

    findAll(): Promise<Profession[]> {
        return this.ProfessionsRepository.find();
    }

    async add(name: string, slug: string, desc: string): Promise<{message: string, data: Profession}> {
        const activiterCreat = await this.ProfessionsRepository.save({
            name,
            slug,
            desc,
        })

        return{
            message: 'les données sont bien envoyé',
            data: activiterCreat
        }
    }
}