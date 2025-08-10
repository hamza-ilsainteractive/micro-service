import { ClientProviderOptions, Transport } from '@nestjs/microservices';

// Service names as constants for better maintainability
export const SERVICE_NAMES = {
  ORDER_SERVICE: 'ORDER_SERVICE',
  PRODUCT_SERVICE: 'PRODUCT_SERVICE',
  USER_SERVICE: 'USER_SERVICE',
} as const;

export const MICROSERVICES_CONFIG: ClientProviderOptions[] = [
  {
    name: SERVICE_NAMES.ORDER_SERVICE,
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3001,
    },
  },
  {
    name: SERVICE_NAMES.PRODUCT_SERVICE,
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3002,
    },
  },
  {
    name: SERVICE_NAMES.USER_SERVICE,
    transport: Transport.TCP,
    options: {
      host: 'localhost',
      port: 3003,
    },
  },
];

