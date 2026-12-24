import { isValidElement } from 'react';

const textOf = (node: React.ReactNode): string => {
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement<{ children?: React.ReactNode }>(node))
    return textOf(node.props.children);
  return typeof node === 'string' ? node : '';
};

/** The id of a heading: `What’s “urgent”?` → `whats-urgent` */
export const toAnchor = (heading: React.ReactNode) =>
  textOf(heading)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
