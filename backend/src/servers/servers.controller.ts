import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ServersService } from './servers.service';

@Controller('servers')
export class ServersController {
  constructor(private readonly serversService: ServersService) {}

  @Get()
  async getAllServers(): Promise<any> {
    return this.serversService.getAllServers();
  }

  @Get(':id')
  async getServer(@Param('id') id: string): Promise<any> {
    return this.serversService.getServer(id);
  }

  @Post()
  async createServer(@Body() data: any): Promise<any> {
    return this.serversService.createServer(data);
  }

  @Put(':id')
  async updateServer(@Param('id') id: string, @Body() data: any): Promise<any> {
    return this.serversService.updateServer(id, data);
  }

  @Delete(':id')
  async deleteServer(@Param('id') id: string): Promise<any> {
    return this.serversService.deleteServer(id);
  }

  @Post(':id/start')
  async startServer(@Param('id') id: string): Promise<any> {
    return this.serversService.startServer(id);
  }

  @Post(':id/stop')
  async stopServer(@Param('id') id: string): Promise<any> {
    return this.serversService.stopServer(id);
  }

  @Post(':id/restart')
  async restartServer(@Param('id') id: string): Promise<any> {
    return this.serversService.restartServer(id);
  }

  @Get(':id/console')
  async getConsoleLogs(@Param('id') id: string): Promise<any> {
    return this.serversService.getConsoleLogs(id);
  }

  @Post(':id/console')
  async executeConsoleCommand(@Param('id') id: string, @Body() data: any): Promise<any> {
    return this.serversService.executeCommand(id, data.command);
  }

  @Get(':id/status')
  async getServerStatus(@Param('id') id: string): Promise<any> {
    return this.serversService.getServerStatus(id);
  }
}
