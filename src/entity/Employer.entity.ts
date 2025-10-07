import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from 'typeorm';
import { Profession } from './Profession.entity';

@Entity()
export class Employer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
    nullable: false
  })
  slug?: string;

  @Column('varchar', {
    length: 50,
    nullable: true
  })
  name?: string;

  @Column({
    type: 'text',
    nullable: true
  })
  desc?: string;

  @Column({
    type: 'date',
    nullable: true
  })
  date_only?: string;

  @OneToOne(() => Profession)
  @JoinColumn()
  profession: Profession;

}