import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Activiters } from "src/entity/Activiters.entity";

@Injectable()
export class ActivitersService {
    constructor(
        @InjectRepository(Activiters)
        private ActivitersRepository: Repository<Activiters>
    ){}

    findAll(): Promise<Activiters[]> {
        return this.ActivitersRepository.find();
    }

    async findBySlug(slug: string): Promise<Activiters | null> {
        return this.ActivitersRepository.findOne({ where: { slug } });
    }

    async add(name: string, slug: string, desc: string, photo: string): Promise<{message: string, data: Activiters}> {
        const activiterCreat = await this.ActivitersRepository.save({
            name,
            slug,
            desc,
            date_only : new Date().toLocaleDateString(),
            photo
        })

        return{
            message: 'les données sont bien envoyé',
            data: activiterCreat
        }
    }

    async remove(id: number): Promise<void> {
        await this.ActivitersRepository.delete(id);
    }
}