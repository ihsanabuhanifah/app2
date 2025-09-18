import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Payment } from './payment.entity';
import { KafkaService } from 'src/kafka/kafka.service';
import { Repository } from 'typeorm';
import { CreatePaymentDto } from './payment.dto';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>,
    private readonly kafkaService: KafkaService,
  ) {}

  async createPayment(createPaymetDto: any) {
    return await this.paymentRepository.save({
      ...createPaymetDto,
      orderId: createPaymetDto.id,
    });
  }

  async findAll(): Promise<Payment[]> {
    return await this.paymentRepository.find();
  }
  async findOne(id: string): Promise<any> {
    return await this.paymentRepository.findOne({ where: { id } });
  }

  async updatePayment(id: string, payload: any): Promise<any> {
    const update = await this.paymentRepository.update(
      {
        id: id,
      },
      {
        status: payload.status,
        failureReason: payload.failureReason,
        processedAt : new Date()
      },
    );

    if (update.affected) {
      await this.kafkaService.sendMessagewithEmit(
        'payment',
        payload.id,
        JSON.stringify({
            ...payload,
            paymentId :id
            
        }),
      );
      return {
        status: 'ok',
        data: update,
      };
    } else {
      throw new HttpException('Payment tidak ada ', HttpStatus.NOT_FOUND);
    }
  }
}
