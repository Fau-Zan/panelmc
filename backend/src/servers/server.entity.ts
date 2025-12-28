import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('servers')
export class Server {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ default: 25565 })
  port: number;

  @Column()
  path: string;

  @Column({ default: 'offline', enum: ['online', 'offline', 'starting', 'stopping'] })
  status: string;

  @Column({ default: 20 })
  maxPlayers: number;

  @Column({ default: 0 })
  onlinePlayers: number;

  @CreateDateColumn()
  createdAt: Date;
}
