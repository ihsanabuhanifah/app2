import { Controller, Get, Param, Put } from '@nestjs/common';
import { Ctx, KafkaContext, MessagePattern, Payload } from '@nestjs/microservices';
import { PaymentService } from './payment.service';
import { Payment } from './payment.entity';

@Controller('payment')
export class PaymentController {
  constructor(private paymentService: PaymentService) {}
  @MessagePattern('order')
  async simpan(@Payload() payload, @Ctx() context: any) {
    console.log('payload', payload);
    const key = context.getArgs()[0]?.key.toString();

    console.log("key", key)

    return this.paymentService.createPayment(payload);
  }
  @Get("list")
  async findAll(): Promise<Payment[]> {
    return await this.paymentService.findAll();
  }

  @Get('detail/:id')
  async findOne(@Param('id') id: string) {
    return await this.paymentService.findOne(id);
  }

  @Put("update/:id")

  async updatePayment(@Param("id") id:string , @Payload() payload:any) {
    return await this.paymentService.updatePayment(id, payload)
  }
}


