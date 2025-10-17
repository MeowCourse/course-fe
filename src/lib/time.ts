export function timeAgo(input: Date | string | number): string {
  const now = new Date()
  const date = input instanceof Date ? input : new Date(input)
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (isNaN(diff)) return ''

  if (diff < 10) return 'vài giây trước'
  if (diff < 60) return `${diff} giây trước`
  const minutes = Math.floor(diff / 60)
  if (minutes < 60) return `${minutes} phút trước`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} giờ trước`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days} ngày trước`
  const weeks = Math.floor(days / 7)
  if (weeks < 5) return `${weeks} tuần trước`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months} tháng trước`
  const years = Math.floor(days / 365)
  return `${years} năm trước`
}

export const formatDuration = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return `${hours}h ${mins > 0 ? `${mins}m` : ""}`;
  }
  return `${mins}m`;
};

export default timeAgo
