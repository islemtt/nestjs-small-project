import { Body, Controller, Post } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {
    constructor(private readonly paymentService: PaymentService) {}

    
    @Post('create-intent')
  async createPaymentIntent(@Body() body: { amount: number }) {
    const { amount } = body;
    const paymentIntent = await this.paymentService.createPaymentIntent(amount);
    return {
      clientSecret: paymentIntent.client_secret,
    };
    }
}
