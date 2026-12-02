import {
  AbstractNotificationProviderService,
  MedusaError,
} from "@medusajs/framework/utils";
import {
  Logger,
  ProviderSendNotificationDTO,
  ProviderSendNotificationResultsDTO,
} from "@medusajs/framework/types";
import { CreateEmailOptions, Resend } from "resend";
import { inquiryCreatedEmailHtml } from "./emails/inquiry-created-html";
import { orderPlacedConfirmationEmailHtml } from "./emails/order-placed-confirmation-html";
import { orderShippedEmailHtml } from "./emails/order-shipped-html";
import { reviewRequestEmailHtml } from "./emails/review-request-html";

type ResendOptions = {
  api_key: string;
  from: string;
  html_templates?: Record<
    string,
    {
      subject?: string;
      content: string;
    }
  >;
};

type InjectedDependencies = {
  logger: Logger;
};

enum Templates {
  ORDER_PLACED = "order-placed",
  ORDER_SHIPPED = "order-shipped",
  REVIEW_REQUEST = "review-request",
  INQUIRY_CREATED = "inquiry-created",
}

const templates: { [key in Templates]?: (props: unknown) => string } = {
  [Templates.ORDER_PLACED]: orderPlacedConfirmationEmailHtml,
  [Templates.ORDER_SHIPPED]: orderShippedEmailHtml,
  [Templates.REVIEW_REQUEST]: reviewRequestEmailHtml,
  [Templates.INQUIRY_CREATED]: inquiryCreatedEmailHtml,
};

class ResendNotificationProviderService extends AbstractNotificationProviderService {
  static identifier = "notification-resend";
  private resendClient: Resend;
  private options: ResendOptions;
  private logger: Logger;

  constructor({ logger }: InjectedDependencies, options: ResendOptions) {
    super();
    this.resendClient = new Resend(options.api_key);
    this.options = options;
    this.logger = logger;
  }

  static validateOptions(options: Record<any, any>) {
    if (!options.api_key) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Option `api_key` is required in the provider's options.",
      );
    }
    if (!options.from) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        "Option `from` is required in the provider's options.",
      );
    }
  }

  getTemplate(template: Templates) {
    if (this.options.html_templates?.[template]) {
      return this.options.html_templates[template].content;
    }
    const allowedTemplates = Object.keys(templates);

    if (!allowedTemplates.includes(template)) {
      return null;
    }

    return templates[template];
  }

  getTemplateSubject(template: Templates) {
    if (this.options.html_templates?.[template]?.subject) {
      return this.options.html_templates[template].subject;
    }
    switch (template) {
      case Templates.ORDER_PLACED:
        return "Potwierdzenie zamówienia | gamerfix.pl | Serwis | Sklep";
      case Templates.ORDER_SHIPPED:
        return "Zamówienie wysłane | gamerfix.pl | Serwis | Sklep";
      case Templates.REVIEW_REQUEST:
        return "Wystaw nam opinię | gamerfix.pl | Serwis | Sklep";
      case Templates.INQUIRY_CREATED:
        return "Nowe zapytanie od klienta | gamerfix.pl | Serwis | Sklep";
      default:
        return "Nowy Email";
    }
  }

  async send(
    notification: ProviderSendNotificationDTO,
  ): Promise<ProviderSendNotificationResultsDTO> {
    const template = this.getTemplate(notification.template as Templates);

    if (!template) {
      this.logger.error(
        `Couldn't find an email template for ${notification.template}. The valid options are ${Object.values(Templates)}`,
      );
      return {};
    }

    const commonOptions = {
      from: this.options.from,
      to:
        notification.template === Templates.ORDER_PLACED
          ? "serwis.gamefix@gmail.com"
          : [notification.to],
      subject: this.getTemplateSubject(notification.template as Templates),
    };

    let emailOptions: CreateEmailOptions;
    if (typeof template === "string") {
      emailOptions = {
        ...commonOptions,
        html: template,
      };
    } else {
      emailOptions = {
        ...commonOptions,
        html: template(notification.data),
      };
    }

    const { data, error } = await this.resendClient.emails.send(emailOptions);

    if (error || !data) {
      if (error) {
        this.logger.error("Failed to send email", error);
      } else {
        this.logger.error("Failed to send email: unknown error");
      }
      return {};
    }

    return { id: data.id };
  }
}

export default ResendNotificationProviderService;
