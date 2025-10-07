import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Activiters {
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

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true
  })
  photo?: string;

}