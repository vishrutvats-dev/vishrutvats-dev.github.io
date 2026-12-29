/** Builds the link that opens the visitor's email app with the message filled in. */
export function buildMailto(to: string, who: string, message: string) {
  const name = who.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message.trim()}\n\n${name}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
