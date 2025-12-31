
type ElfDateTime =
  `${number}*${number}*${number}@${number}|${number}|${number} NP`

function timeUntilTakeOff(
  fromTime: ElfDateTime,
  takeOffTime: ElfDateTime
): number {

  const fromElfDateTime = (elfDateTime: ElfDateTime) => {
    const [datePart, timePart] = elfDateTime.replace(' NP', '').split('@')
    const [year, month, day] = datePart.split('*').map(Number)
    const [hours, minutes, seconds] = timePart.split('|').map(Number)
    const converted = Date.UTC(year, month - 1, day, hours, minutes, seconds)
    if (Number.isNaN(converted)) {
      throw new Error('Invalid ElfDateTime format')
    }
    return converted;
  }
  const fromTimestamp = fromElfDateTime(fromTime);
  const takeOffTimestamp = fromElfDateTime(takeOffTime);
  const diffInSeconds = Math.floor((takeOffTimestamp - fromTimestamp) / 1000);
  return diffInSeconds;
}

const takeoff = '2025*12*25@00|00|00 NP'

console.log(timeUntilTakeOff('2025*12*24@23|59|30 NP', takeoff))
console.log(timeUntilTakeOff('2025*12*25@00|00|00 NP', takeoff))
console.log(timeUntilTakeOff('2025*12*25@00|00|12 NP', takeoff))