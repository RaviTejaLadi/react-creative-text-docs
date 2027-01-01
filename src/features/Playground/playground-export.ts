import type { PlaygroundTextProps } from './playground-types';

function escapeJsxText(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n');
}

export function buildReactSnippet(props: PlaygroundTextProps): string {
  const lines: string[] = [
    "import { CreativeText } from 'react-creative-text';",
    '',
    '<CreativeText',
    `  fontFamily="${props.fontFamily}"`,
    `  fontSize={${props.fontSize}}`,
  ];

  if (props.fontWeight !== 400)
    lines.push(`  fontWeight={${props.fontWeight}}`);
  if (props.fontStyle !== 'normal')
    lines.push(`  fontStyle="${props.fontStyle}"`);
  if (props.textAlign !== 'center')
    lines.push(`  textAlign="${props.textAlign}"`);
  if (props.textDecoration !== 'none') {
    lines.push(`  textDecoration="${props.textDecoration}"`);
  }

  if (props.gradient) {
    const parts = [`colors: ${JSON.stringify(props.gradient.colors)}`];
    if (props.gradient.type !== 'linear') {
      parts.push(`type: '${props.gradient.type}'`);
    } else if (props.gradient.angle !== undefined) {
      parts.push(`angle: ${props.gradient.angle}`);
    } else {
      parts.push(`direction: '${props.gradient.direction}'`);
    }
    if (props.gradient.animated) parts.push(`animated: true`);
    lines.push(`  gradient={{ ${parts.join(', ')} }}`);
  } else {
    lines.push(`  color="${props.color}"`);
  }

  lines.push(`  strokeWidth={${props.strokeWidth}}`);
  if (props.strokeWidth > 0) {
    lines.push(`  strokeColor="${props.strokeColor}"`);
  }

  if (props.shadow === false) {
    lines.push('  shadow={false}');
  } else if (Array.isArray(props.shadow)) {
    const formatted = props.shadow
      .map(
        (s) =>
          `    { offsetX: ${s.offsetX ?? 0}, offsetY: ${s.offsetY ?? 0}, blur: ${s.blur ?? 0}, color: '${s.color ?? '#000'}', opacity: ${s.opacity ?? 1} }`
      )
      .join(',\n');
    lines.push(`  shadow={[\n${formatted},\n  ]}`);
  } else {
    const s = props.shadow;
    lines.push(
      `  shadow={{ offsetX: ${s.offsetX}, offsetY: ${s.offsetY}, blur: ${s.blur}, color: '${s.color}', opacity: ${s.opacity} }}`
    );
  }

  if (props.animation !== 'none') {
    lines.push(`  animation="${props.animation}"`);
    if (props.animationDuration !== 1.2) {
      lines.push(`  animationDuration={${props.animationDuration}}`);
    }
    if (props.animationDelay > 0) {
      lines.push(`  animationDelay={${props.animationDelay}}`);
    }
  }

  if (props.textTransform !== 'none') {
    lines.push(`  textTransform="${props.textTransform}"`);
  }
  if (props.letterSpacing !== 'normal') {
    lines.push(`  letterSpacing="${props.letterSpacing}"`);
  }
  if (props.lineHeight !== 1.2) {
    lines.push(`  lineHeight={${props.lineHeight}}`);
  }
  if (props.opacity !== 1) lines.push(`  opacity={${props.opacity}}`);
  if (props.rotation !== 0)
    lines.push(`  rotation={${Math.round(props.rotation)}}`);
  if (props.skew.x !== 0 || props.skew.y !== 0) {
    lines.push(`  skew={{ x: ${props.skew.x}, y: ${props.skew.y} }}`);
  }
  if (props.padding > 0) lines.push(`  padding={${props.padding}}`);

  const hasNewline = /\r?\n/.test(props.children);
  lines.push('>');
  lines.push(
    hasNewline
      ? `  {'${escapeJsxText(props.children)}'}`
      : `  ${props.children}`
  );
  lines.push('</CreativeText>');
  return lines.join('\n');
}

export function buildApproximateCss(props: PlaygroundTextProps): string {
  const parts: string[] = [
    '/* Approximate CSS — CreativeText renders crisp SVG with filters & viewBox math */',
    '.headline {',
    `  font-family: '${props.fontFamily}', sans-serif;`,
    `  font-size: ${props.fontSize}px;`,
    `  font-weight: ${props.fontWeight};`,
    `  font-style: ${props.fontStyle};`,
    `  text-align: ${props.textAlign};`,
    `  line-height: ${props.lineHeight};`,
    `  letter-spacing: ${props.letterSpacing};`,
    `  text-transform: ${props.textTransform};`,
    `  text-decoration: ${props.textDecoration};`,
    `  opacity: ${props.opacity};`,
  ];

  if (props.rotation !== 0 || props.skew.x !== 0 || props.skew.y !== 0) {
    parts.push(
      `  transform: rotate(${Math.round(props.rotation)}deg) skew(${props.skew.x}deg, ${props.skew.y}deg);`
    );
  }

  if (props.gradient && props.gradient.colors.length > 0) {
    const grad =
      props.gradient.type === 'radial'
        ? `radial-gradient(circle, ${props.gradient.colors.join(', ')})`
        : `linear-gradient(${
            props.gradient.angle ??
            (props.gradient.direction === 'vertical'
              ? 180
              : props.gradient.direction === 'diagonal'
                ? 135
                : props.gradient.direction === 'diagonal-reverse'
                  ? 225
                  : 90)
          }deg, ${props.gradient.colors.join(', ')})`;
    parts.push(
      `  background: ${grad};`,
      `  -webkit-background-clip: text;`,
      `  background-clip: text;`,
      `  color: transparent;`
    );
  } else {
    parts.push(`  color: ${props.color};`);
  }

  if (props.strokeWidth > 0) {
    parts.push(
      `  -webkit-text-stroke: ${props.strokeWidth}px ${props.strokeColor};`
    );
  }

  if (props.shadow && !Array.isArray(props.shadow)) {
    const sh = props.shadow;
    parts.push(
      `  text-shadow: ${sh.offsetX}px ${sh.offsetY}px ${sh.blur}px ${sh.color};`
    );
  } else if (Array.isArray(props.shadow) && props.shadow.length) {
    const shadows = props.shadow
      .map(
        (sh) =>
          `${sh.offsetX ?? 0}px ${sh.offsetY ?? 0}px ${sh.blur ?? 0}px ${sh.color ?? '#000'}`
      )
      .join(', ');
    parts.push(`  text-shadow: ${shadows};`);
  }

  parts.push('}');
  return parts.join('\n');
}
