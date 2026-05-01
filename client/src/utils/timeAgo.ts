import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en";
TimeAgo.addDefaultLocale(en);

export function timeAgo(date: Date | string | undefined | null): string {
  const timeAgo = new TimeAgo("en-US");
  if (date) return timeAgo.format(new Date(date));
  return "";
}
