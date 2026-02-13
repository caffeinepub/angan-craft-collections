import { BRAND_COPY } from '../../lib/copy';

interface TrustValueBlocksProps {
  showCOD?: boolean;
}

export default function TrustValueBlocks({ showCOD = true }: TrustValueBlocksProps) {
  const items = showCOD ? BRAND_COPY.trustBar : BRAND_COPY.trustBar.slice(0, 4);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
      {items.map((item, index) => (
        <div key={index} className="flex flex-col items-center text-center">
          <img src={item.icon} alt="" className="w-12 h-12 mb-3 opacity-70" />
          <p className="text-sm font-medium mb-1">{item.text}</p>
          <p className="text-xs text-muted-foreground">{item.subtitle}</p>
        </div>
      ))}
    </div>
  );
}
