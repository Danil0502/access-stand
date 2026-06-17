import { TemplateSelectedUsers } from '@/entities/general';

export type postUsbCreateParams = {
  users: TemplateSelectedUsers[];
  usb_id?: string;
  cd?: boolean;
  mtp?: boolean;
  comment?: string;
};
