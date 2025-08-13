import { CreateClientDto, GetClientsDto, UpdateClientDto } from '@src/validators';

import { Client } from '@src/models';
import { IClientDocument } from '@src/models/client.model';
import { PipelineStage } from 'mongoose';

class ClientRepository {
  public async createClient(data: CreateClientDto): Promise<IClientDocument> {
    return Client.create(data);
  }

  public async find(query: GetClientsDto): Promise<IClientDocument[]> {
    return Client.find(query).exec();
  }

  public async findById(id: string): Promise<IClientDocument | null> {
    return Client.findById(id).exec();
  }

  public async updateClient(id: string, data: UpdateClientDto): Promise<IClientDocument | null> {
    return Client.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  public async delete(id: string): Promise<IClientDocument | null> {
    return Client.findByIdAndDelete(id).exec();
  }

  public async aggregate(pipeline: PipelineStage[]): Promise<IClientDocument[]> {
    return Client.aggregate(pipeline).exec();
  }
}

export default ClientRepository;
