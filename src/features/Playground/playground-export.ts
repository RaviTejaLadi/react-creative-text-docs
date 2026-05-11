import type { PlaygroundTextProps, ShadowConfig } from './playground-types';

function escapeJsxString(s: string): string {
  return s
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, '\\n');
}

export function buildReactSnippet(props: PlaygroundTextProps): string {
  const lines: string[] = ["import { CreativeText } from 'react-creative-text';", '', '<CreativeText'];
  lines.push(`  fontFamily="${props.fontFamily}"`);
  lines.push(`  fontSize={${props.fontSize}}`);
  lines.push(`  color="${props.color}"`);
  if (props.gradient) {
    lines.push(
      `  gradient={{ colors: ${JSON.stringify(props.gradient.colors)}, direction: '${props.gradient.direction}' }}`
    );
  }
  lines.push(`  strokeWidth={${props.strokeWidth}}`);
  lines.push(`  strokeColor="${props.strokeColor}"`);
  if (props.shadow && typeof props.shadow === 'object') {
    const s = props.shadow as ShadowConfig;
    lines.push(
      `  shadow={{ offsetX: ${s.offsetX}, offsetY: ${s.offsetY}, blur: ${s.blur}, color: '${s.color}', opacity: ${s.opacity} }}`
    );
  } else {
    lines.push(`  shadow={false}`);
  }
  lines.push(`  textTransform="${props.textTransform}"`);
  lines.push(
    `  letterSpacing={${props.letterSpacing === 'normal' ? "'normal'" : `'${props.letterSpacing}'`}}`
  );
  lines.push(`  lineHeight={${props.lineHeight}}`);
  lines.push(`  opacity={${props.opacity}}`);
  lines.push(`  rotation={${props.rotation}}`);
  lines.push(`  skew={{ x: ${props.skew.x}, y: ${props.skew.y} }}`);
  lines.push(`  children="${escapeJsxString(props.children)}"`);
  lines.push('/>');
  return lines.join('\n');
}

export function buildApproximateCss(props: PlaygroundTextProps): string {
  const parts: string[] = [
    '/* Approximate styles — CreativeText may render as SVG for effects */',
    `.headline {`,
    `  font-family: '${props.fontFamily}', sans-serif;`,
    `  font-size: ${props.fontSize}px;`,
    `  line-height: ${props.lineHeight};`,
    `  letter-spacing: ${props.letterSpacing === 'normal' ? 'normal' : props.letterSpacing};`,
    `  text-transform: ${props.textTransform};`,
    `  opacity: ${props.opacity};`,
    `  transform: rotate(${props.rotation}deg) skew(${props.skew.x}deg, ${props.skew.y}deg);`,
  ];
  if (props.gradient && props.gradient.colors.length > 0) {
    const dir =
      props.gradient.direction === 'vertical'
        ? '180deg'
        : props.gradient.direction === 'diagonal'
          ? '135deg'
          : '90deg';
    parts.push(
      `  background: linear-gradient(${dir}, ${props.gradient.colors.join(', ')});`,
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
  if (props.shadow && typeof props.shadow === 'object') {
    const sh = props.shadow as ShadowConfig;
    parts.push(
      `  text-shadow: ${sh.offsetX}px ${sh.offsetY}px ${sh.blur}px ${sh.color};`
    );
  }
  parts.push('}');
  return parts.join('\n');
}
