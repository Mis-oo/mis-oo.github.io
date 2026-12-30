import type { SVGProps } from 'react';

export type IconName =
  | 'arrow-up-right'
  | 'arrow-right'
  | 'arrow-down'
  | 'arrow-up'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'copy'
  | 'check'
  | 'mail'
  | 'plus'
  | 'send'
  | 'asterisk'
  | 'folder'
  | 'code'
  | 'phone'
  | 'globe'
  | 'download'
  | 'file-text';

type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 20, ...props }: IconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  };

  return (
    <svg {...shared} {...props}>
      {name === 'arrow-up-right' && <path d="M7 17 17 7M8 7h9v9" />}
      {name === 'arrow-right' && <path d="M4 12h16m-6-6 6 6-6 6" />}
      {name === 'arrow-down' && <path d="M12 4v16m-6-6 6 6 6-6" />}
      {name === 'arrow-up' && <path d="M12 20V4m-6 6 6-6 6 6" />}
      {name === 'sun' && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
        </>
      )}
      {name === 'moon' && (
        <path d="M20.5 14.4A8.6 8.6 0 0 1 9.6 3.5a.6.6 0 0 0-.8-.7A9.4 9.4 0 1 0 21.2 15.2a.6.6 0 0 0-.7-.8Z" />
      )}
      {name === 'menu' && <path d="M4 8h16M4 16h16" />}
      {name === 'close' && <path d="M6 6l12 12M18 6 6 18" />}
      {name === 'copy' && (
        <>
          <rect x="9" y="9" width="11" height="11" rx="2" />
          <path d="M5 15V6a2 2 0 0 1 2-2h9" />
        </>
      )}
      {name === 'check' && <path d="m5 12 4.5 4.5L19 7" />}
      {name === 'mail' && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m3.8 7.2 8.2 5.8 8.2-5.8" />
        </>
      )}
      {name === 'plus' && <path d="M12 5v14M5 12h14" />}
      {name === 'send' && <path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7Z" />}
      {name === 'asterisk' && <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />}
      {name === 'folder' && (
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" />
      )}
      {name === 'code' && <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />}
      {name === 'phone' && (
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z" />
      )}
      {name === 'download' && <path d="M12 4v11m-4-4 4 4 4-4M5 19h14" />}
      {name === 'file-text' && (
        <>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
          <path d="M14 3v5h5M9 13h6M9 17h6" />
        </>
      )}
      {name === 'globe' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" />
        </>
      )}
    </svg>
  );
}
