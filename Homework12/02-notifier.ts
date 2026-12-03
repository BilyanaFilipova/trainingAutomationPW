interface Notifier {
  send(to: string, message: string): void;
}

class EmailNotifier implements Notifier {
  constructor(private readonly smtpHost: string) {}

  send(to: string, message: string): void {
  console.log(`SMTP Host: ${this.smtpHost}`);
  console.log(`Sending email to ${to}: ${message}`);
}
}
const notifier = new EmailNotifier('smtp.city.test');
notifier.send('clerk1@city.test', 'Request approved');

