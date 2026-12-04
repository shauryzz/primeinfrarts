import Image from 'next/image';
import {clientMarks, type OrganisationCredit} from '@/data/visuals';

type PartnerWallProps = {
  compact?: boolean;
  organisations?: readonly OrganisationCredit[];
};

export default function PartnerWall({
  compact = false,
  organisations = clientMarks,
}: PartnerWallProps) {
  return (
    <div className={`partner-grid ${compact ? 'compact' : ''}`}>
      {organisations.map(({name, src}) => (
        <div className="partner-cell" key={name}>
          {src ? (
            <>
              <Image
                src={src}
                alt={compact ? '' : `${name} logo or wordmark`}
                width={320}
                height={180}
                sizes="(max-width:680px) 45vw, (max-width:1000px) 25vw, 22vw"
                unoptimized
              />
              <span className="partner-name">{name}</span>
            </>
          ) : (
            <strong style={{
              maxWidth: '16ch',
              fontSize: 'clamp(1rem, 1.65vw, 1.5rem)',
              fontWeight: 600,
              lineHeight: 1.15,
              letterSpacing: '-.03em',
              textAlign: 'center',
              textWrap: 'balance',
            }}>{name}</strong>
          )}
        </div>
      ))}
    </div>
  );
}
