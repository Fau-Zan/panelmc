import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('players')
export class Player {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  username: string;

  @Column({ unique: true })
  uuid: string;

  @Column()
  serverId: string;

  @Column({ default: false })
  whitelisted: boolean;

  @Column({ default: false })
  banned: boolean;

  @CreateDateColumn()
  joinedAt: Date;
}
