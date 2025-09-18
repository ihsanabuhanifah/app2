import { IsNotEmpty, IsNumber, IsUUID, IsString, IsEnum, IsOptional } from 'class-validator';
import { PaymentStatus } from './payment.entity';

export class CreatePaymentDto {
  @IsNotEmpty()
  @IsUUID()
  orderId: string;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsString()
  userId: string;
  
  @IsEnum(PaymentStatus)
  status: PaymentStatus;

  @IsOptional()
  @IsString()
  failureReason?: string;
}