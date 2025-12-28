import { Injectable } from '@nestjs/common';

interface Server {
  id: string;
  name: string;
  port: number;
  status: 'online' | 'offline' | 'starting' | 'stopping';
  players: number;
  maxPlayers: number;
  uptime: number;
  cpu: number;
  memory: number;
  createdAt: Date;
}

interface ConsoleLog {
  id: string;
  message: string;
  timestamp: string;
  type: 'info' | 'warn' | 'error' | 'success';
}

@Injectable()
export class ServersService {
  private servers: Server[] = [
    {
      id: '1',
      name: 'Survival Server',
      port: 25565,
      status: 'online',
      players: 5,
      maxPlayers: 20,
      uptime: 24,
      cpu: 45,
      memory: 2048,
      createdAt: new Date('2025-12-24'),
    },
    {
      id: '2',
      name: 'Creative Server',
      port: 25566,
      status: 'offline',
      players: 0,
      maxPlayers: 30,
      uptime: 0,
      cpu: 0,
      memory: 1024,
      createdAt: new Date('2025-12-25'),
    },
  ];

  private consoleLogs: Map<string, ConsoleLog[]> = new Map([
    [
      '1',
      [
        { id: '1', message: 'Server started successfully', timestamp: '08:23:33', type: 'success' },
        { id: '2', message: 'Loading world...', timestamp: '08:23:35', type: 'info' },
        { id: '3', message: 'Players connected: 5', timestamp: '08:23:40', type: 'info' },
      ],
    ],
  ]);

  async getAllServers(): Promise<Server[]> {
    // Simulate real-time updates
    return this.servers.map(s => ({
      ...s,
      cpu: s.status === 'online' ? Math.max(10, Math.min(90, s.cpu + (Math.random() - 0.5) * 10)) : 0,
      memory: s.status === 'online' ? Math.max(1024, Math.min(4096, s.memory + (Math.random() - 0.5) * 50)) : s.memory,
      players: s.status === 'online' ? Math.max(0, Math.min(s.maxPlayers, s.players + Math.floor(Math.random() * 3) - 1)) : 0,
      uptime: s.status === 'online' ? s.uptime + Math.random() * 0.01 : s.uptime,
    }));
  }

  async getServer(id: string): Promise<Server | null> {
    return this.servers.find(s => s.id === id) || null;
  }

  async createServer(data: Partial<Server>): Promise<Server> {
    const newServer: Server = {
      id: Date.now().toString(),
      name: data.name || 'New Server',
      port: data.port || 25565 + this.servers.length,
      status: 'offline',
      players: 0,
      maxPlayers: data.maxPlayers || 20,
      uptime: 0,
      cpu: 0,
      memory: data.memory || 2048,
      createdAt: new Date(),
    };
    this.servers.push(newServer);
    this.consoleLogs.set(newServer.id, [
      { id: '1', message: `Server ${newServer.name} created`, timestamp: new Date().toLocaleTimeString(), type: 'success' },
    ]);
    return newServer;
  }

  async updateServer(id: string, data: Partial<Server>): Promise<Server | null> {
    const server = this.servers.find(s => s.id === id);
    if (!server) return null;
    Object.assign(server, data);
    return server;
  }

  async deleteServer(id: string): Promise<boolean> {
    const index = this.servers.findIndex(s => s.id === id);
    if (index === -1) return false;
    this.servers.splice(index, 1);
    this.consoleLogs.delete(id);
    return true;
  }

  async startServer(id: string): Promise<Server | null> {
    const server = this.servers.find(s => s.id === id);
    if (!server) return null;
    server.status = 'starting';
    setTimeout(() => {
      server.status = 'online';
      this.addConsoleLog(id, '✓ Server started successfully', 'success');
    }, 1500);
    this.addConsoleLog(id, 'START command sent...', 'info');
    return server;
  }

  async stopServer(id: string): Promise<Server | null> {
    const server = this.servers.find(s => s.id === id);
    if (!server) return null;
    server.status = 'stopping';
    setTimeout(() => {
      server.status = 'offline';
      server.players = 0;
      this.addConsoleLog(id, '⊗ Server stopped', 'warn');
    }, 1500);
    this.addConsoleLog(id, 'STOP command sent...', 'info');
    return server;
  }

  async restartServer(id: string): Promise<Server | null> {
    const server = this.servers.find(s => s.id === id);
    if (!server) return null;
    server.status = 'starting';
    setTimeout(() => {
      server.status = 'online';
      this.addConsoleLog(id, '✓ Server restarted successfully', 'success');
    }, 1500);
    this.addConsoleLog(id, 'RESTART command sent...', 'info');
    return server;
  }

  async getConsoleLogs(id: string): Promise<ConsoleLog[]> {
    return this.consoleLogs.get(id) || [];
  }

  async executeCommand(id: string, command: string): Promise<ConsoleLog[]> {
    this.addConsoleLog(id, `> ${command}`, 'info');

    const responses: { [key: string]: string } = {
      'list': '✓ Online players: Player1, Player2, Player3',
      'say': '✓ Message broadcasted',
      'save-all': '✓ World saved',
      'time': '✓ Time set to 6000',
      'weather': '✓ Weather changed to rain',
      'stop': '⊗ Server stopping...',
      'help': '✓ Available: list, say, save-all, time, weather',
    };

    const response = Object.keys(responses).find(k => command.toLowerCase().includes(k));
    setTimeout(() => {
      this.addConsoleLog(id, response ? responses[response] : '✗ Unknown command', response ? 'success' : 'error');
    }, 300);

    return this.consoleLogs.get(id) || [];
  }

  async getServerStatus(id: string): Promise<any> {
    const server = await this.getServer(id);
    if (!server) return null;
    return {
      id: server.id,
      name: server.name,
      status: server.status,
      uptime: server.uptime,
      players: server.players,
      maxPlayers: server.maxPlayers,
      cpu: server.cpu,
      memory: server.memory,
    };
  }

  private addConsoleLog(serverId: string, message: string, type: 'info' | 'warn' | 'error' | 'success') {
    const logs = this.consoleLogs.get(serverId) || [];
    const timestamp = new Date().toLocaleTimeString();
    logs.push({
      id: Date.now().toString(),
      message,
      timestamp,
      type,
    });
    this.consoleLogs.set(serverId, logs.slice(-50)); // Keep last 50 logs
  }
}
