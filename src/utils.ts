import type { Patient } from "./types";

export function formatFullName(
  p: Pick<
    Patient,
    'firstName' | 'secondName' | 'lastName' | 'secondLastName'
  >,
): string {
  const parts = [
    p.firstName,
    p.secondName,
    p.lastName,
    p.secondLastName,
  ];

  return parts
    .filter(
      (part) => typeof part === 'string' && part.trim().length > 0,
    )
    .map((part) => part.trim())
    .join(' ');
}