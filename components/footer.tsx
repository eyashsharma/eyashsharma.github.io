import type { ReactNode } from 'react';
import { contact } from '@/data';

export const whatsapp = 'https://wa.me/' + contact.phone.replace(/\D/g, '');

export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="night">
      <div className="frame">
        <span>Yash Sharma, @eyashsharma</span>
        {children ?? <><a href={whatsapp}>Message {contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a></>}
      </div>
    </footer>
  );
}
