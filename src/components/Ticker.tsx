import { tickerItems } from '../data/portfolio';
import { Icon } from './Icon';

function TickerGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={duplicate || undefined}>
      {tickerItems.map((item) => (
        <span className="ticker__item" key={item}>
          {item}
          <Icon name="asterisk" size={13} />
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="ticker" role="group" aria-label="Tools and platforms">
      <div className="ticker__track">
        <TickerGroup />
        <TickerGroup duplicate />
      </div>
    </div>
  );
}
