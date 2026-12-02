import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

const PHONE_DISPLAY = '800 920 400';
const PHONE_TEL = '800920400';

export default function EmergencyCard() {
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!copied) return;
        const timer = setTimeout(() => setCopied(false), 2000);
        return () => clearTimeout(timer);
    }, [copied]);

    const copyNumber = async () => {
        try {
            await navigator.clipboard.writeText(PHONE_DISPLAY);
            setCopied(true);
        } catch {
            setCopied(false);
        }
    };

    return (
        <article
            id="emergenze"
            className="h-100 d-flex flex-column p-4"
            style={{
                borderRadius: 'var(--radius-card)',
                background: 'linear-gradient(135deg, #421115 0%, #2B2220 50%, #593B29 100%)',
            }}
        >
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <Badge bg="rose" color="var(--violet)" dot>CENTRALE EMERGENZE H24/7</Badge>
                <span className="label label-sm" style={{ color: 'var(--rose)' }}>Attivazione prioritaria</span>
            </div>

            <h3 className="headline-md c-text mb-2">Cortocircuito, Guasto MT o Blocco Impianto?</h3>
            <p className="body-sm c-text-p">
                Le nostre officine mobili con strumentazione di isolamento dielettrico e ricambi originali
                certificati intervengono entro 30 minuti per scongiurare danni strutturali e fermi linea.
            </p>

            <div className="d-flex align-items-center gap-2 mt-auto pt-4">
                <Button variant="rose" href={`tel:${PHONE_TEL}`} className="flex-grow-1">
                    <Phone size={16} style={{ marginRight: '0.75rem' }} />
                    CHIAMA ORA: {PHONE_DISPLAY}
                </Button>
                <Button variant="dark" size="sm" onClick={copyNumber}>
                    <span aria-live="polite">{copied ? 'Copiato' : 'Copia numero'}</span>
                </Button>
            </div>
        </article>
    )
}
