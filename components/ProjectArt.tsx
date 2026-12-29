import type { ReactNode, SVGProps } from 'react';

const INK = '#eef1f6', DARK = '#10131a', CARD = '#1c2029', PANEL = '#20242c', MUTED = '#46505f';
const MINT = '#2fe0c2', BLUE = '#6f95ff', CORAL = '#ff8663';

const Picture = ({ label, children }: { label: string; children: ReactNode }) => (
  <svg viewBox="0 0 640 400" role="img" aria-label={label} style={{ fontFamily: 'var(--font-text), sans-serif' }}>{children}</svg>
);

const Box = ({ rx = 4, ...rest }: SVGProps<SVGRectElement>) => <rect rx={rx} {...rest} />;

const Label = ({ fontSize = 16, fill = INK, fontWeight = 600, ...rest }: SVGProps<SVGTextElement>) => (
  <text fontSize={fontSize} fill={fill} fontWeight={fontWeight} {...rest} />
);

/** Placeholder lines of text. */
const Lines = ({ x, y, widths, fill = MUTED }: { x: number; y: number; widths: number[]; fill?: string }) =>
  widths.map((width, i) => <Box key={i} x={x} y={y + i * 16} width={width} height={7} rx={3} fill={fill} />);

const Button = ({ x, y, width, fill, children }: { x: number; y: number; width: number; fill: string; children: string }) => (
  <>
    <Box x={x} y={y} width={width} height={34} fill={fill} />
    <Label x={x + width / 2} y={y + 22} fontSize={15} fill={DARK} textAnchor="middle">{children}</Label>
  </>
);

const WindowBar = () => (
  <>
    <Box width={640} height={34} rx={0} fill={PANEL} />
    {[CORAL, BLUE, MINT].map((color, i) => <circle key={color} cx={20 + i * 18} cy={17} r={5} fill={color} />)}
  </>
);

const Module = ({ stroke, ...rest }: SVGProps<SVGRectElement>) => <Box fill={CARD} stroke={stroke} strokeWidth={2} strokeDasharray="7 6" {...rest} />;

export function OnboardingArt() {
  return (
    <Picture label="Illustration of one host app made of separately built modules">
      <WindowBar />
      <Box x={20} y={54} width={130} height={326} fill={CARD} />
      <Label x={36} y={82}>Host app</Label>
      <Lines x={36} y={104} widths={[80, 64, 90, 58]} />

      <Box x={170} y={54} width={450} height={56} fill={CARD} />
      {['Company', 'Users', 'Approval', 'Live'].map((step, i) => (
        <g key={step}>
          <circle cx={196 + i * 108} cy={82} r={9} fill={i < 3 ? MINT : '#363c48'} />
          <Label x={212 + i * 108} y={87} fontSize={15} fontWeight={400}>{step}</Label>
        </g>
      ))}

      <Module x={170} y={126} width={265} height={254} stroke={BLUE} />
      <Label x={188} y={154} fill="#9db7ff">Onboarding module</Label>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={188} y={174 + i * 46} width={229} height={32} fill="#2b313c" />
          <Lines x={200} y={186 + i * 46} widths={[90 + i * 30]} fill="#6b7488" />
        </g>
      ))}
      <Button x={317} y={326} width={100} fill={BLUE}>Submit</Button>

      <Module x={451} y={126} width={169} height={119} stroke={CORAL} />
      <Label x={467} y={154} fill="#ffab92">Accounts module</Label>
      <Lines x={467} y={176} widths={[130, 100, 118]} />

      <Module x={451} y={261} width={169} height={119} stroke={MINT} />
      <Label x={467} y={289} fill={MINT}>Users module</Label>
      {[BLUE, CORAL, MINT, MUTED].map((color, i) => <circle key={color} cx={480 + i * 34} cy={336} r={13} fill={color} />)}
    </Picture>
  );
}

export function Customer360Art() {
  const trend = 'M234 206C280 196 300 160 340 168S410 190 440 150 520 128 602 104';
  return (
    <Picture label="Illustration of a customer dashboard with profile, holdings and activity">
      <WindowBar />
      <Box x={20} y={54} width={180} height={326} fill={CARD} />
      <circle cx={110} cy={116} r={36} fill="#2b313c" />
      <circle cx={110} cy={106} r={13} fill="#8a94a8" />
      <path d="M86 140a24 24 0 0 1 48 0" fill="#8a94a8" />
      <Label x={110} y={184} fontSize={18} textAnchor="middle">Customer</Label>
      <Lines x={44} y={206} widths={[132, 104, 120, 90, 126]} />
      <Button x={44} y={326} width={132} fill={MINT}>Contact</Button>

      <Box x={216} y={54} width={404} height={180} fill={CARD} />
      <Label x={234} y={82}>Relationship value</Label>
      <path d={`${trend}V216H234z`} fill={MINT} opacity={0.22} />
      <path d={trend} fill="none" stroke={MINT} strokeWidth={4} />

      <Box x={216} y={250} width={194} height={130} fill={CARD} />
      <Label x={234} y={278}>Holdings</Label>
      <g fill="none" strokeWidth={14}>
        <circle cx={276} cy={330} r={27} stroke={BLUE} />
        <path d="M276 303a27 27 0 0 1 23 41" stroke={CORAL} />
      </g>
      <Lines x={326} y={312} widths={[60, 44, 54]} />

      <Box x={426} y={250} width={194} height={130} fill={CARD} />
      <Label x={444} y={278}>Recent activity</Label>
      {[MINT, BLUE, CORAL].map((color, i) => (
        <g key={color}>
          <circle cx={452} cy={304 + i * 25} r={6} fill={color} />
          <Lines x={468} y={301 + i * 25} widths={[[120, 96, 110][i]]} />
        </g>
      ))}
    </Picture>
  );
}

export function NewsArt() {
  const categories = [['Sport', MINT], ['Business', BLUE], ['Science and tech', CORAL], ['United States', '#d6a4ff'], ['Entertainment', '#ffd166']];
  return (
    <Picture label="Illustration of news snippets being sorted into categories">
      {categories.map(([name, color], i) => {
        const y = 48 + i * 76;
        return (
          <g key={name}>
            <path d={`M196 ${y}C250 ${y} 250 200 292 200M360 200C404 200 404 ${y} 452 ${y}`} fill="none" stroke={color} strokeWidth={3} opacity={0.75} />
            <Box x={24} y={y - 27} width={172} height={54} fill={PANEL} />
            <Lines x={38} y={y - 12} widths={[140, 104]} fill="#8a94a8" />
            <Box x={452} y={y - 22} width={164} height={44} fill={color} />
            <Label x={534} y={y + 6} fill={DARK} textAnchor="middle">{name}</Label>
          </g>
        );
      })}
      <circle cx={326} cy={200} r={46} fill={INK} />
      <Label x={326} y={206} fontSize={18} fill={DARK} textAnchor="middle">Model</Label>
    </Picture>
  );
}
