import { MapPin, Mail } from 'lucide-react'

// Contatti fittizi: il dominio .example è riservato e non recapita a nessuno
export const phone = { display: '800 920 400', tel: '800920400' };

export const emails = {
    engineering: 'ingegneria@tecnolab.example',
    newsletter: 'bollettino@tecnolab.example',
};

export const address = 'Via dell\'Elettrotecnica 42, 20138 Milano';

export const contactChannels = [
    { icon: MapPin, label: 'Sede centrale operativa', value: address },
    { icon: Mail, label: 'Ufficio tecnico & gare', value: emails.engineering, href: `mailto:${emails.engineering}` },
];
