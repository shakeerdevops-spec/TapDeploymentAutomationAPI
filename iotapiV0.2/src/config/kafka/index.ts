const smsRequestSchema = {
  type: 'record',
  name: 'SmsRequest',
  namespace: 'com.example.zyxan.notification.dto',
  fields: [
    {
      name: 'smsNumber',
      type: [
        {
          type: 'array',
          items: 'string',
        },
      ],
    },
    {
      name: 'message',
      type: 'string',
    },
  ],
};

const emailRequestSchema = {
  type: 'record',
  name: 'EmailRequest',
  namespace: 'com.example.zyxan.notification.dto',
  fields: [
    {
      name: 'emailAddress',
      type: {
        type: 'array',
        items: 'string',
      },
    },
    {
      name: 'subject',
      type: 'string',
    },
    {
      name: 'body',
      type: 'string',
    },
    {
      name: 'bccRecipients',
      type: [
        'null',
        {
          type: 'array',
          items: 'string',
        },
      ],
      default: null,
    },
  ],
};

const whatsAppRequestSchema = {
  type: 'record',
  name: 'WhatsappRequest',
  namespace: 'com.example.zyxan.notification.dto',
  fields: [
    {
      name: 'whatsAppNumber',
      type: {
        type: 'array',
        items: 'string',
      },
    },
    {
      name: 'message',
      type: 'string',
    },
  ],
};

export { emailRequestSchema, smsRequestSchema, whatsAppRequestSchema };
