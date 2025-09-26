export const getTimeFullName = (timeZone: string): string => {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'long',
  });
  const parts = formatter.formatToParts(new Date());
  return parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
};

export const formatTimeRange = (start: Date, durationMinutes: number, timeZone?: string): string => {
  const end = new Date(start.getTime() + durationMinutes * 60000);

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const tzFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'short',
  });

  const startStr = formatter.format(start);
  const endStr = formatter.format(end);
  const tz = tzFormatter.formatToParts(start).find((p) => p.type === 'timeZoneName')?.value;

  return `${startStr} - ${endStr} (${tz})`;
};
