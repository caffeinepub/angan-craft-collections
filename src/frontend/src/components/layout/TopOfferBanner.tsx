import { BRAND_COPY } from '../../lib/copy';

export default function TopOfferBanner() {
  return (
    <div className="bg-accent text-accent-foreground py-2 text-center">
      <p className="text-sm font-light tracking-wide">
        {BRAND_COPY.offerBanner.text}
      </p>
    </div>
  );
}
