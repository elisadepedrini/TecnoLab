import { House, Cpu, SolarPanel, Factory } from 'lucide-react'

// Coefficienti indicativi per tipologia
export const types = [
    { id: 'residenziale', title: 'Residenziale', subtitle: 'Ville & Attici', icon: House, color: 'var(--volt)', eurM2: 85, kwM2: 0.058, savingM2: 20.75 },
    { id: 'knx', title: 'Smart KNX', subtitle: 'Full Automation', icon: Cpu, color: 'var(--rose)', eurM2: 110, kwM2: 0.05, savingM2: 24 },
    { id: 'fotovoltaico', title: 'Fotovoltaico', subtitle: '+ Accumulo BESS', icon: SolarPanel, color: 'var(--volt)', eurM2: 95, kwM2: 0.09, savingM2: 32 },
    { id: 'industriale', title: 'Industriale', subtitle: 'Cabine & Quadri', icon: Factory, color: 'var(--peach)', eurM2: 140, kwM2: 0.12, savingM2: 18 },
];

export const extras = [
    { id: 'bess', label: 'Accumulo BESS di emergenza', price: 2800 },
    { id: 'wallbox', label: 'Wallbox Ricarica 22 kW', price: 1200 },
    { id: 'monitoraggio', label: 'Monitoraggio H24 su Cloud', price: 600 },
    { id: 'asseverazione', label: 'Asseverazione DM 37/08 Full', price: 700 },
];

export const DETRAZIONE = 0.32;
